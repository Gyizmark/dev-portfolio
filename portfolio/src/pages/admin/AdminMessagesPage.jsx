import { useEffect, useState, useCallback, useRef } from 'react'
import { Search, RefreshCw, Inbox } from 'lucide-react'
import { useApi } from '../../hooks/useApi'
import MessageRow from '../../components/admin/MessageRow'
import SectionLabel from '../../components/atoms/SectionLabel'

const FILTERS = ['all', 'unread', 'read']
const LIMIT = 20

export default function AdminMessagesPage() {
  const { apiFetch } = useApi()

  const [messages, setMessages] = useState([])
  const [pagination, setPagination] = useState(null)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  // Debounce search
  const searchTimer = useRef(null)
  const [debouncedSearch, setDebouncedSearch] = useState('')
  useEffect(() => {
    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 350)
    return () => clearTimeout(searchTimer.current)
  }, [search])

  const fetchMessages = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({
        page,
        limit: LIMIT,
        filter,
        search: debouncedSearch,
      })
      const data = await apiFetch(`/api/admin/messages?${params}`)
      setMessages(data.messages)
      setPagination(data.pagination)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [apiFetch, page, filter, debouncedSearch])

  useEffect(() => { fetchMessages() }, [fetchMessages])

  // Reset to page 1 when filter changes
  useEffect(() => { setPage(1) }, [filter])

  async function handleToggleRead(id, isRead) {
    setActionLoading(true)
    try {
      const data = await apiFetch(`/api/admin/messages/${id}/read`, {
        method: 'PATCH',
        body: JSON.stringify({ isRead }),
      })
      setMessages((prev) => prev.map((m) => (m._id === id ? data.message : m)))
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Permanently delete this message?')) return
    setActionLoading(true)
    try {
      await apiFetch(`/api/admin/messages/${id}`, { method: 'DELETE' })
      setMessages((prev) => prev.filter((m) => m._id !== id))
      setPagination((prev) => prev ? { ...prev, total: prev.total - 1 } : prev)
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading(false)
    }
  }

  const unreadCount = messages.filter((m) => !m.isRead).length

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <SectionLabel>Inbox</SectionLabel>
          <h1 className="font-display text-2xl font-bold text-terminal-text">
            Messages
            {pagination && (
              <span className="ml-3 font-mono text-sm text-terminal-muted font-normal">
                ({pagination.total})
              </span>
            )}
          </h1>
          {unreadCount > 0 && (
            <p className="font-mono text-xs text-terminal-amber mt-1">
              {unreadCount} unread in current view
            </p>
          )}
        </div>
        <button
          onClick={fetchMessages}
          disabled={loading}
          className="flex items-center gap-1.5 font-mono text-xs text-terminal-muted border border-terminal-border px-3 py-1.5 rounded hover:border-terminal-green/40 hover:text-terminal-green transition-all duration-150 disabled:opacity-50"
        >
          <RefreshCw size={11} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal-muted pointer-events-none" />
          <input
            type="text"
            placeholder="Search name, email, subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-terminal-card border border-terminal-border rounded pl-8 pr-4 py-2 font-mono text-xs text-terminal-text placeholder:text-terminal-muted/60 focus:outline-none focus:border-terminal-green/50 transition-colors duration-200"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`font-mono text-[0.68rem] px-3 py-1.5 rounded border tracking-wide transition-all duration-150 ${
                filter === f
                  ? 'border-terminal-green/40 text-terminal-green bg-terminal-green/5'
                  : 'border-terminal-border text-terminal-muted hover:border-terminal-green/20 hover:text-terminal-text'
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-terminal-card border border-terminal-border rounded-lg overflow-hidden">
        {loading ? (
          <div className="py-16 text-center">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-terminal-muted">
              <span className="w-3 h-3 border border-terminal-green border-t-transparent rounded-full animate-spin" />
              Loading messages...
            </div>
          </div>
        ) : error ? (
          <div className="py-16 text-center font-mono text-xs text-terminal-red">{error}</div>
        ) : messages.length === 0 ? (
          <div className="py-16 text-center space-y-2">
            <Inbox size={24} className="mx-auto text-terminal-border" />
            <div className="font-mono text-xs text-terminal-muted">No messages found</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-terminal-border">
                  <th className="w-8 pl-4 py-3" />
                  <th className="text-left py-3 pr-4 font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest">
                    Sender
                  </th>
                  <th className="text-left py-3 pr-4 font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest">
                    Subject
                  </th>
                  <th className="text-left py-3 pr-4 font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest hidden md:table-cell">
                    Preview
                  </th>
                  <th className="text-left py-3 pr-4 font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest hidden sm:table-cell">
                    Time
                  </th>
                  <th className="py-3 pr-4" />
                </tr>
              </thead>
              <tbody>
                {messages.map((msg) => (
                  <MessageRow
                    key={msg._id}
                    message={msg}
                    onToggleRead={handleToggleRead}
                    onDelete={handleDelete}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-terminal-muted">
            Page {pagination.page} of {pagination.totalPages} — {pagination.total} total
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={!pagination.hasPrevPage || loading}
              className="font-mono text-xs px-3 py-1.5 border border-terminal-border text-terminal-muted rounded hover:border-terminal-green/40 hover:text-terminal-green disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
            >
              ← Prev
            </button>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={!pagination.hasNextPage || loading}
              className="font-mono text-xs px-3 py-1.5 border border-terminal-border text-terminal-muted rounded hover:border-terminal-green/40 hover:text-terminal-green disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
