import { useEffect, useState, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Plus, RefreshCw, FileText } from 'lucide-react'
import { useApi } from '../../hooks/useApi'
import PostRow from '../../components/admin/PostRow'
import SectionLabel from '../../components/atoms/SectionLabel'

const STATUS_FILTERS = ['all', 'published', 'draft']
const LIMIT = 20

export default function AdminBlogListPage() {
  const { apiFetch } = useApi()
  const navigate = useNavigate()

  const [posts, setPosts] = useState([])
  const [pagination, setPagination] = useState(null)
  const [status, setStatus] = useState('all')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const searchTimer = useRef(null)

  useEffect(() => {
    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 350)
    return () => clearTimeout(searchTimer.current)
  }, [search])

  useEffect(() => { setPage(1) }, [status])

  const fetchPosts = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({ page, limit: LIMIT, status, search: debouncedSearch })
      const data = await apiFetch(`/api/admin/posts?${params}`)
      setPosts(data.posts)
      setPagination(data.pagination)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [apiFetch, page, status, debouncedSearch])

  useEffect(() => { fetchPosts() }, [fetchPosts])

  async function handleToggleStatus(id, newStatus) {
    try {
      const data = await apiFetch(`/api/admin/posts/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      })
      setPosts((prev) => prev.map((p) => (p._id === id ? data.post : p)))
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleToggleFeatured(id, featured) {
    try {
      const data = await apiFetch(`/api/admin/posts/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ featured }),
      })
      setPosts((prev) => prev.map((p) => (p._id === id ? data.post : p)))
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return
    try {
      await apiFetch(`/api/admin/posts/${id}`, { method: 'DELETE' })
      setPosts((prev) => prev.filter((p) => p._id !== id))
      setPagination((prev) => prev ? { ...prev, total: prev.total - 1 } : prev)
    } catch (err) {
      alert(err.message)
    }
  }

  const publishedCount = posts.filter((p) => p.status === 'published').length
  const draftCount = posts.filter((p) => p.status === 'draft').length

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <SectionLabel>Content</SectionLabel>
          <h1 className="font-display text-2xl font-bold text-terminal-text">
            Blog Posts
            {pagination && (
              <span className="ml-3 font-mono text-sm text-terminal-muted font-normal">
                ({pagination.total})
              </span>
            )}
          </h1>
          {(publishedCount > 0 || draftCount > 0) && (
            <p className="font-mono text-xs text-terminal-muted mt-1">
              <span className="text-terminal-green">{publishedCount} published</span>
              {draftCount > 0 && <span className="text-terminal-amber"> · {draftCount} drafts in view</span>}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchPosts}
            disabled={loading}
            className="flex items-center gap-1.5 font-mono text-xs text-terminal-muted border border-terminal-border px-3 py-1.5 rounded hover:border-terminal-green/40 hover:text-terminal-green transition-all duration-150 disabled:opacity-50"
          >
            <RefreshCw size={11} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button
            onClick={() => navigate('/admin/blog/new')}
            className="flex items-center gap-1.5 font-mono text-xs border border-terminal-green text-terminal-green px-3 py-1.5 rounded hover:bg-terminal-green hover:text-terminal-bg transition-all duration-200"
          >
            <Plus size={11} />
            New post
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal-muted pointer-events-none" />
          <input
            type="text"
            placeholder="Search title, excerpt, tags…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-terminal-card border border-terminal-border rounded pl-8 pr-4 py-2 font-mono text-xs text-terminal-text placeholder:text-terminal-muted/60 focus:outline-none focus:border-terminal-green/50 transition-colors duration-200"
          />
        </div>
        <div className="flex gap-1">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setStatus(f)}
              className={`font-mono text-[0.68rem] px-3 py-1.5 rounded border tracking-wide transition-all duration-150 ${
                status === f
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
              Loading posts…
            </div>
          </div>
        ) : error ? (
          <div className="py-16 text-center font-mono text-xs text-terminal-red">{error}</div>
        ) : posts.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <FileText size={24} className="mx-auto text-terminal-border" />
            <div className="font-mono text-xs text-terminal-muted">No posts found</div>
            <button
              onClick={() => navigate('/admin/blog/new')}
              className="font-mono text-xs text-terminal-green hover:underline"
            >
              Write your first article →
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-terminal-border">
                  <th className="w-8 pl-4 py-3" title="Featured" />
                  <th className="text-left py-3 pr-4 font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest">
                    Title
                  </th>
                  <th className="text-left py-3 pr-4 font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest hidden lg:table-cell">
                    Tags
                  </th>
                  <th className="text-left py-3 pr-4 font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest hidden sm:table-cell">
                    Status
                  </th>
                  <th className="text-left py-3 pr-4 font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest hidden md:table-cell">
                    Date
                  </th>
                  <th className="py-3 pr-4" />
                </tr>
              </thead>
              <tbody>
                {posts.map((post, i) => (
                  <PostRow
                    key={post._id}
                    post={post}
                    index={i}
                    onToggleStatus={handleToggleStatus}
                    onToggleFeatured={handleToggleFeatured}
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
