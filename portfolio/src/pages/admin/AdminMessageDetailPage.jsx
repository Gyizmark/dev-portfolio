import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApi } from '../../hooks/useApi'
import MessageDetail from '../../components/admin/MessageDetail'

export default function AdminMessageDetailPage() {
  const { id } = useParams()
  const { apiFetch } = useApi()
  const navigate = useNavigate()

  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    apiFetch(`/api/admin/messages/${id}`)
      .then((data) => {
        setMessage(data.message)
        // Auto-mark as read when opened
        if (!data.message.isRead) {
          apiFetch(`/api/admin/messages/${id}/read`, {
            method: 'PATCH',
            body: JSON.stringify({ isRead: true }),
          })
            .then((updated) => setMessage(updated.message))
            .catch(() => {}) // non-critical
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id, apiFetch])

  async function handleToggleRead(msgId, isRead) {
    setActionLoading(true)
    try {
      const data = await apiFetch(`/api/admin/messages/${msgId}/read`, {
        method: 'PATCH',
        body: JSON.stringify({ isRead }),
      })
      setMessage(data.message)
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading(false)
    }
  }

  async function handleDelete(msgId) {
    setActionLoading(true)
    try {
      await apiFetch(`/api/admin/messages/${msgId}`, { method: 'DELETE' })
      navigate('/admin/messages')
    } catch (err) {
      alert(err.message)
      setActionLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="flex items-center gap-2 font-mono text-xs text-terminal-muted">
          <span className="w-3 h-3 border border-terminal-green border-t-transparent rounded-full animate-spin" />
          Loading message...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="font-mono text-xs text-terminal-red">
        <span className="text-terminal-red">error:</span> {error}
      </div>
    )
  }

  if (!message) return null

  return (
    <div className="max-w-3xl">
      <MessageDetail
        message={message}
        onToggleRead={handleToggleRead}
        onDelete={handleDelete}
        loading={actionLoading}
      />
    </div>
  )
}
