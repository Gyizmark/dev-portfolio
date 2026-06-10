import { useCallback } from 'react'
import { useAuth } from '../contexts/AuthContext'

/**
 * Returns an `apiFetch` function pre-configured with the admin JWT.
 * Throws on non-2xx responses with the server's error message.
 */
export function useApi() {
  const { token, logout } = useAuth()

  const apiFetch = useCallback(
    async (path, options = {}) => {
      const headers = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers ?? {}),
      }

      const res = await fetch(path, { ...options, headers })

      // Auto-logout on 401 (expired / invalid token)
      if (res.status === 401) {
        logout()
        throw new Error('Session expired. Please log in again.')
      }

      const data = await res.json()

      if (!res.ok) {
        const message = data.message ?? `Request failed with status ${res.status}`
        const err = new Error(message)
        err.errors = data.errors ?? []
        err.status = res.status
        throw err
      }

      return data
    },
    [token, logout]
  )

  return { apiFetch }
}
