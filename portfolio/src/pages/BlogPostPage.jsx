import { useEffect, useState, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock, Calendar, Tag } from 'lucide-react'
import { renderMarkdown } from '../utils/markdown'
import { readingTime, formatDate } from '../utils/post'
import SectionLabel from '../components/atoms/SectionLabel'
import Divider from '../components/atoms/Divider'

/* Reading progress bar */
function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function update() {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      const total = scrollHeight - clientHeight
      setProgress(total > 0 ? (scrollTop / total) * 100 : 0)
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-terminal-border">
      <div
        className="h-full bg-terminal-green transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

/* Related post card */
function RelatedCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block bg-terminal-card border border-terminal-border rounded-lg p-5 hover:border-terminal-green/30 transition-all duration-200"
    >
      <div className="font-mono text-xs text-terminal-muted mb-2">
        {formatDate(post.publishedAt ?? post.createdAt, 'short')}
      </div>
      <h3 className="font-display text-sm font-semibold text-terminal-text group-hover:text-terminal-green transition-colors duration-200 leading-snug mb-2">
        {post.title}
      </h3>
      <p className="font-mono text-xs text-terminal-muted line-clamp-2">{post.excerpt}</p>
    </Link>
  )
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const articleRef = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setLoading(true)
    setError('')
    fetch(`/api/posts/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.success) throw new Error(data.message)
        setPost(data.post)
        setRelated(data.related ?? [])
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-terminal-bg flex items-center justify-center">
        <div className="flex items-center gap-2 font-mono text-xs text-terminal-muted">
          <span className="w-3 h-3 border border-terminal-green border-t-transparent rounded-full animate-spin" />
          Loading…
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-terminal-bg grid-bg flex items-center justify-center px-6">
        <div className="text-center space-y-4">
          <div className="font-mono text-terminal-red text-sm">
            error: post <span className="text-terminal-amber">"{slug}"</span> not found
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 font-mono text-xs text-terminal-green hover:underline">
            <ArrowLeft size={12} /> Back to writing
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-terminal-bg">
      <ReadingProgress />

      {/* Hero */}
      <header className="grid-bg border-b border-terminal-border pt-24 pb-12">
        <div className="max-w-3xl mx-auto px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-mono text-xs text-terminal-muted mb-8">
            <Link to="/" className="hover:text-terminal-green transition-colors duration-200">~</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-terminal-green transition-colors duration-200">writing</Link>
            <span>/</span>
            <span className="text-terminal-text truncate">{post.slug}</span>
          </div>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/blog?tag=${tag}`}
                  className="font-mono text-[0.65rem] px-2 py-0.5 border border-terminal-border text-terminal-muted bg-terminal-card rounded-sm hover:border-terminal-green/30 hover:text-terminal-green transition-colors duration-150"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          <h1 className="font-display text-4xl md:text-5xl font-bold text-terminal-text leading-tight mb-5">
            {post.title}
          </h1>

          <p className="text-terminal-text-dim leading-relaxed mb-6 text-[0.95rem]">
            {post.excerpt}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5 font-mono text-xs text-terminal-muted">
              <Calendar size={12} />
              {formatDate(post.publishedAt ?? post.createdAt)}
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs text-terminal-muted">
              <Clock size={12} />
              {readingTime(post.content)}
            </div>
          </div>
        </div>
      </header>

      {/* Featured image */}
      {post.featuredImage && (
        <div className="max-w-3xl mx-auto px-6 mt-8">
          <div className="rounded-lg overflow-hidden border border-terminal-border">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
      )}

      {/* Article body */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <article ref={articleRef}>
          <div
            className="prose-terminal"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
          />
        </article>

        <Divider className="my-12" />

        {/* Tag list */}
        {post.tags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap mb-12">
            <Tag size={12} className="text-terminal-muted" />
            {post.tags.map((tag) => (
              <Link
                key={tag}
                to={`/blog?tag=${tag}`}
                className="font-mono text-xs px-3 py-1 border border-terminal-border text-terminal-muted rounded-sm hover:border-terminal-green/30 hover:text-terminal-green transition-colors duration-150"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div>
            <SectionLabel>Related</SectionLabel>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <RelatedCard key={r._id} post={r} />
              ))}
            </div>
          </div>
        )}

        {/* Back */}
        <div className="text-center mt-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200"
          >
            <ArrowLeft size={12} /> Back to all articles
          </Link>
        </div>
      </div>
    </div>
  )
}
