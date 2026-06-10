import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, CheckCircle } from 'lucide-react'
import { useApi } from '../../hooks/useApi'
import PostEditor from '../../components/admin/PostEditor'

export default function AdminBlogEditPage() {
  const { id } = useParams()
  const { apiFetch } = useApi()
  const navigate = useNavigate()
  const isNew = id === 'new'

  const [initial, setInitial] = useState(null)
  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [fetchError, setFetchError] = useState('')
  const [savedAt, setSavedAt] = useState(null)

  useEffect(() => {
    if (isNew) return
    setLoading(true)
    apiFetch(`/api/admin/posts/${id}`)
      .then((data) => setInitial(data.post))
      .catch((err) => setFetchError(err.message))
      .finally(() => setLoading(false))
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSave(formData) {
    setSaving(true)
    setSaveError('')
    try {
      if (isNew) {
        const data = await apiFetch('/api/admin/posts', {
          method: 'POST',
          body: JSON.stringify(formData),
        })
        // Replace URL so refreshing opens the edit page, not "new"
        navigate(`/admin/blog/${data.post._id}`, { replace: true })
        setInitial(data.post)
      } else {
        const data = await apiFetch(`/api/admin/posts/${id}`, {
          method: 'PATCH',
          body: JSON.stringify(formData),
        })
        setInitial(data.post)
        setSavedAt(new Date())
      }
    } catch (err) {
      if (err.errors?.length) {
        setSaveError(err.errors.map((e) => `${e.field}: ${e.message}`).join(', '))
      } else {
        setSaveError(err.message)
      }
    } finally {
      setSaving(false)
    }
  }

  // ── Loading state ──
  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="flex items-center gap-2 font-mono text-xs text-terminal-muted">
          <span className="w-3 h-3 border border-terminal-green border-t-transparent rounded-full animate-spin" />
          Loading post…
        </div>
      </div>
    )
  }

  // ── Fetch error ──
  if (fetchError) {
    return (
      <div className="space-y-4 max-w-sm">
        <div className="flex items-start gap-2 bg-terminal-red/10 border border-terminal-red/30 rounded px-4 py-3">
          <span className="font-mono text-xs text-terminal-red">{fetchError}</span>
        </div>
        <Link
          to="/admin/blog"
          className="inline-flex items-center gap-2 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-150"
        >
          <ArrowLeft size={12} /> Back to posts
        </Link>
      </div>
    )
  }

  // ── On new post, render immediately. On edit, wait until initial is loaded. ──
  const editorReady = isNew || initial !== null

  return (
    <div className="space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <Link
          to="/admin/blog"
          className="flex items-center gap-2 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-150"
        >
          <ArrowLeft size={12} />
          All posts
        </Link>

        <div className="flex items-center gap-3">
          {/* Last saved indicator */}
          {savedAt && (
            <span className="flex items-center gap-1.5 font-mono text-[0.65rem] text-terminal-green">
              <CheckCircle size={11} />
              Saved {savedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}

          {/* View live link — only when published */}
          {initial?.status === 'published' && initial?.slug && (
            <Link
              to={`/blog/${initial.slug}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-terminal-muted hover:text-terminal-cyan transition-colors duration-150"
            >
              <ExternalLink size={11} />
              View live
            </Link>
          )}
        </div>
      </div>

      {/* Editor — only rendered when data is ready */}
      {editorReady && (
        <PostEditor
          initial={initial}
          onSave={handleSave}
          saving={saving}
          saveError={saveError}
        />
      )}
    </div>
  )
}
