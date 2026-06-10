import { useEffect, useState, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowLeft, ArrowRight, Rss } from 'lucide-react'
import SectionLabel from '../components/atoms/SectionLabel'
import Divider from '../components/atoms/Divider'
import { readingTime, formatDate } from '../utils/post'

function PostTeaser({ post }) {
  return (
    <article className="group py-8 border-b border-terminal-border last:border-0">
      <div className="flex flex-col md:flex-row md:items-start gap-6">
        {/* Date column */}
        <div className="md:w-32 shrink-0">
          <time className="font-mono text-xs text-terminal-muted block">
            {formatDate(post.publishedAt ?? post.createdAt, 'short')}
          </time>
          <span className="font-mono text-[0.65rem] text-terminal-muted/60">
            {readingTime(post.excerpt + ' ' + (post.content ?? ''))}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {post.featured && (
            <span className="inline-block font-mono text-[0.6rem] text-terminal-amber border border-terminal-amber/30 bg-terminal-amber/5 px-2 py-0.5 rounded-sm mb-2">
              FEATURED
            </span>
          )}

          <Link to={`/blog/${post.slug}`} className="block group/link">
            <h2 className="font-display text-xl font-semibold text-terminal-text group-hover/link:text-terminal-green transition-colors duration-200 mb-2 leading-snug">
              {post.title}
            </h2>
          </Link>

          <p className="text-terminal-text-dim text-sm leading-relaxed mb-3 line-clamp-2">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-3">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[0.65rem] px-2 py-0.5 border border-terminal-border text-terminal-muted bg-terminal-card rounded-sm hover:border-terminal-green/30 hover:text-terminal-green transition-colors duration-150 cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <Link
              to={`/blog/${post.slug}`}
              className="ml-auto flex items-center gap-1 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200 shrink-0"
            >
              Read <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function BlogPage() {
  const [posts, setPosts] = useState([])
  const [tags, setTags] = useState([])
  const [pagination, setPagination] = useState(null)
  const [activeTag, setActiveTag] = useState('')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const searchTimer = useRef(null)

  // Fetch tags once
  useEffect(() => {
    fetch('/api/posts/tags')
      .then((r) => r.json())
      .then((d) => setTags(d.tags ?? []))
      .catch(() => {})
  }, [])

  // Debounce search
  useEffect(() => {
    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 350)
    return () => clearTimeout(searchTimer.current)
  }, [search])

  useEffect(() => { setPage(1) }, [activeTag])

  const fetchPosts = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({ page, limit: 10, tag: activeTag, search: debouncedSearch })
      const res = await fetch(`/api/posts?${params}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.message)
      setPosts(data.posts)
      setPagination(data.pagination)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [page, activeTag, debouncedSearch])

  useEffect(() => { fetchPosts() }, [fetchPosts])

  function handleTagClick(tag) {
    setActiveTag((prev) => (prev === tag ? '' : tag))
  }

  return (
    <div className="min-h-screen bg-terminal-bg">
      {/* Header band */}
      <div className="grid-bg border-b border-terminal-border pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200"
            >
              <ArrowLeft size={12} /> cd ~/home
            </Link>
          </div>
          <SectionLabel>Writing</SectionLabel>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-terminal-text mb-3">
            Field <span className="text-terminal-green glow-text">notes.</span>
          </h1>
          <p className="text-terminal-text-dim max-w-lg leading-relaxed text-sm">
            Technical articles on distributed systems, performance engineering, and the craft of software.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Main feed */}
          <div className="flex-1 min-w-0">
            {/* Search */}
            <div className="relative mb-8">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal-muted pointer-events-none" />
              <input
                type="text"
                placeholder="Search articles…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-terminal-card border border-terminal-border rounded pl-8 pr-4 py-2.5 font-mono text-xs text-terminal-text placeholder:text-terminal-muted/60 focus:outline-none focus:border-terminal-green/50 transition-colors duration-200"
              />
            </div>

            {/* Active filter indicator */}
            {(activeTag || debouncedSearch) && (
              <div className="flex items-center gap-2 mb-6 font-mono text-xs text-terminal-muted">
                <span>Filtering by:</span>
                {activeTag && (
                  <button
                    onClick={() => setActiveTag('')}
                    className="flex items-center gap-1 px-2 py-0.5 bg-terminal-green/10 border border-terminal-green/30 text-terminal-green rounded-sm hover:bg-terminal-green/20 transition-colors duration-150"
                  >
                    #{activeTag} ×
                  </button>
                )}
                {debouncedSearch && (
                  <button
                    onClick={() => setSearch('')}
                    className="flex items-center gap-1 px-2 py-0.5 bg-terminal-card border border-terminal-border text-terminal-muted rounded-sm hover:border-terminal-green/30 transition-colors duration-150"
                  >
                    "{debouncedSearch}" ×
                  </button>
                )}
                {pagination && (
                  <span className="ml-auto text-terminal-muted/60">{pagination.total} result{pagination.total !== 1 ? 's' : ''}</span>
                )}
              </div>
            )}

            {/* Posts */}
            {loading ? (
              <div className="py-24 flex items-center justify-center">
                <div className="flex items-center gap-2 font-mono text-xs text-terminal-muted">
                  <span className="w-3 h-3 border border-terminal-green border-t-transparent rounded-full animate-spin" />
                  Loading…
                </div>
              </div>
            ) : error ? (
              <div className="py-16 text-center font-mono text-xs text-terminal-red">{error}</div>
            ) : posts.length === 0 ? (
              <div className="py-24 text-center space-y-2">
                <div className="font-mono text-xs text-terminal-muted">No articles found</div>
                {(activeTag || debouncedSearch) && (
                  <button
                    onClick={() => { setActiveTag(''); setSearch('') }}
                    className="font-mono text-xs text-terminal-green hover:underline"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <div>
                {posts.map((post) => (
                  <PostTeaser key={post._id} post={post} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-terminal-border">
                <button
                  onClick={() => setPage((p) => p - 1)}
                  disabled={!pagination.hasPrevPage || loading}
                  className="font-mono text-xs px-4 py-2 border border-terminal-border text-terminal-muted rounded hover:border-terminal-green/40 hover:text-terminal-green disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
                >
                  ← Newer
                </button>
                <span className="font-mono text-xs text-terminal-muted">
                  {pagination.page} / {pagination.totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={!pagination.hasNextPage || loading}
                  className="font-mono text-xs px-4 py-2 border border-terminal-border text-terminal-muted rounded hover:border-terminal-green/40 hover:text-terminal-green disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
                >
                  Older →
                </button>
              </div>
            )}
          </div>

          {/* Sidebar: tag cloud */}
          <aside className="lg:w-48 shrink-0">
            <div className="sticky top-24 space-y-6">
              <div>
                <div className="font-mono text-[0.6rem] text-terminal-muted uppercase tracking-widest mb-3">
                  // Topics
                </div>
                {tags.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick(tag)}
                        className={`font-mono text-[0.65rem] px-2.5 py-1 border rounded-sm transition-all duration-150 ${
                          activeTag === tag
                            ? 'border-terminal-green/40 text-terminal-green bg-terminal-green/5'
                            : 'border-terminal-border text-terminal-muted hover:border-terminal-green/20 hover:text-terminal-text'
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="font-mono text-xs text-terminal-muted">No tags yet</span>
                )}
              </div>

              <Divider />

              <div>
                <div className="font-mono text-[0.6rem] text-terminal-muted uppercase tracking-widest mb-3">
                  // Subscribe
                </div>
                <a
                  href="/api/posts/rss"
                  className="flex items-center gap-2 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200"
                >
                  <Rss size={12} /> RSS feed
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
