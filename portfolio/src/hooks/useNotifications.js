import { useState, useEffect, useCallback, useRef } from 'react'
import { useAuth } from '../contexts/AuthContext'

const POLL_INTERVAL = 60_000 // 60 seconds

export function useNotifications() {
  const { token, isAuthenticated } = useAuth()
  const [unread, setUnread] = useState(0)
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(false)
  const timerRef = useRef(null)

  const fetch_ = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const res = await fetch('/api/admin/messages/notifications', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!res.ok) return
      const data = await res.json()
      setUnread(data.unread ?? 0)
      setRecent(data.recent ?? [])
    } catch {
      // silent — notifications are non-critical
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    if (!isAuthenticated) return
    fetch_() // immediate first fetch
    timerRef.current = setInterval(fetch_, POLL_INTERVAL)
    return () => clearInterval(timerRef.current)
  }, [isAuthenticated, fetch_])

  // Call this after marking messages read to refresh instantly
  const refresh = useCallback(() => fetch_(), [fetch_])

  return { unread, recent, loading, refresh }
}
