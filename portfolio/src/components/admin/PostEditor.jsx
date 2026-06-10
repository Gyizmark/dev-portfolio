import { useState, useEffect, useRef } from 'react'
import { Eye, Star, Save, Send, X, Plus, AlertCircle } from 'lucide-react'
import { cn } from '../../utils/cn'
import { slugify } from '../../utils/post'
import { renderMarkdown } from '../../utils/markdown'

const EMPTY = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  featuredImage: '',
  tags: [],
  status: 'draft',
  featured: false,
}

export default function PostEditor({ initial = null, onSave, saving, saveError }) {
  // Key the entire form off `initial._id` so when the fetched post arrives
  // the component remounts cleanly instead of keeping stale EMPTY state.
  const [form, setForm] = useState(() => (initial ? { ...EMPTY, ...initial } : EMPTY))
  const [previewMode, setPreviewMode] = useState(false)
  const [tagInput, setTagInput] = useState('')
  // Track whether the slug was manually edited so auto-gen from title still works on new posts
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(
    !!(initial?.slug)
  )
  const [fieldErrors, setFieldErrors] = useState({})
  const contentRef = useRef(null)

  // When `initial` arrives after the async fetch, sync it into form state.
  // Only runs when `initial` transitions from null → object (edit flow).
  useEffect(() => {
    if (initial) {
      setForm({ ...EMPTY, ...initial })
      setSlugManuallyEdited(true) // existing slug — don't auto-overwrite
    }
  }, [initial?._id]) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-generate slug from title for new posts only
  useEffect(() => {
    if (!slugManuallyEdited && form.title) {
      setForm((f) => ({ ...f, slug: slugify(form.title) }))
    }
  }, [form.title, slugManuallyEdited])

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
    if (fieldErrors[key]) setFieldErrors((e) => ({ ...e, [key]: '' }))
  }

  function validate() {
    const errors = {}
    if (!form.title.trim()) errors.title = 'Required'
    if (!form.slug.trim()) {
      errors.slug = 'Required'
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug)) {
      errors.slug = 'Lowercase letters, numbers and hyphens only'
    }
    if (!form.excerpt.trim()) errors.excerpt = 'Required'
    if (!form.content.trim()) errors.content = 'Required'
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  function addTag(e) {
    e.preventDefault()
    const tag = tagInput.trim().toLowerCase()
    if (tag && !form.tags.includes(tag)) {
      set('tags', [...form.tags, tag])
    }
    setTagInput('')
  }

  function removeTag(tag) {
    set('tags', form.tags.filter((t) => t !== tag))
  }

  function handleSubmit(targetStatus) {
    if (!validate()) return
    onSave({ ...form, status: targetStatus })
  }

  // Tab key inserts 2 spaces inside the content textarea
  function handleContentKeyDown(e) {
    if (e.key === 'Tab') {
      e.preventDefault()
      const { selectionStart, selectionEnd } = e.target
      const next =
        form.content.slice(0, selectionStart) + '  ' + form.content.slice(selectionEnd)
      set('content', next)
      requestAnimationFrame(() => {
        if (contentRef.current) {
          contentRef.current.selectionStart = selectionStart + 2
          contentRef.current.selectionEnd = selectionStart + 2
        }
      })
    }
  }

  const wordCount = form.content.trim().split(/\s+/).filter(Boolean).length
  const readMins = Math.max(1, Math.round(wordCount / 200))

  return (
    <div className="flex flex-col gap-5">
      {/* ── Toolbar ── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPreviewMode(false)}
            className={cn(
              'font-mono text-xs px-3 py-1.5 rounded border transition-all duration-150',
              !previewMode
                ? 'border-terminal-green/40 text-terminal-green bg-terminal-green/5'
                : 'border-terminal-border text-terminal-muted hover:text-terminal-text'
            )}
          >
            Edit
          </button>
          <button
            onClick={() => setPreviewMode(true)}
            className={cn(
              'font-mono text-xs px-3 py-1.5 rounded border transition-all duration-150 flex items-center gap-1.5',
              previewMode
                ? 'border-terminal-green/40 text-terminal-green bg-terminal-green/5'
                : 'border-terminal-border text-terminal-muted hover:text-terminal-text'
            )}
          >
            <Eye size={11} /> Preview
          </button>
          <span className="font-mono text-[0.65rem] text-terminal-muted pl-2 border-l border-terminal-border">
            {wordCount} words · {readMins} min read
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {saveError && (
            <span className="flex items-center gap-1 font-mono text-[0.65rem] text-terminal-red">
              <AlertCircle size={11} /> {saveError}
            </span>
          )}
          <button
            onClick={() => handleSubmit('draft')}
            disabled={saving}
            className="flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 border border-terminal-border text-terminal-muted rounded hover:border-terminal-green/30 hover:text-terminal-green disabled:opacity-50 transition-all duration-150"
          >
            <Save size={11} />
            {saving ? 'Saving…' : 'Save draft'}
          </button>
          <button
            onClick={() => handleSubmit('published')}
            disabled={saving}
            className="flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 border border-terminal-green text-terminal-green rounded hover:bg-terminal-green hover:text-terminal-bg disabled:opacity-50 transition-all duration-200"
          >
            <Send size={11} />
            Publish
          </button>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="flex gap-5 flex-col xl:flex-row">

        {/* Content column */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Title */}
          <div>
            <input
              type="text"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="Article title…"
              className={cn(
                'w-full bg-transparent font-display text-2xl font-bold text-terminal-text placeholder:text-terminal-border focus:outline-none border-b pb-2 transition-colors duration-200',
                fieldErrors.title
                  ? 'border-terminal-red'
                  : 'border-terminal-border focus:border-terminal-green/40'
              )}
            />
            {fieldErrors.title && (
              <span className="font-mono text-[0.65rem] text-terminal-red mt-1 block">
                {fieldErrors.title}
              </span>
            )}
          </div>

          {/* Editor / Preview */}
          {previewMode ? (
            <div className="min-h-[420px] bg-terminal-card border border-terminal-border rounded-lg p-6 overflow-y-auto">
              {form.content.trim() ? (
                <div
                  className="prose-terminal"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(form.content) }}
                />
              ) : (
                <p className="font-mono text-xs text-terminal-muted">Nothing to preview yet.</p>
              )}
            </div>
          ) : (
            <div
              className={cn(
                'relative border rounded-lg overflow-hidden transition-colors duration-200',
                fieldErrors.content
                  ? 'border-terminal-red'
                  : 'border-terminal-border focus-within:border-terminal-green/30'
              )}
            >
              <div className="absolute top-3 right-3 font-mono text-[0.6rem] text-terminal-muted/50 pointer-events-none select-none">
                Markdown
              </div>
              <textarea
                ref={contentRef}
                value={form.content}
                onChange={(e) => set('content', e.target.value)}
                onKeyDown={handleContentKeyDown}
                placeholder={'# My Article\n\nStart writing in Markdown…\n\n```js\nconst hello = "world"\n```'}
                spellCheck={false}
                rows={22}
                className="w-full bg-terminal-card font-mono text-xs text-terminal-text placeholder:text-terminal-muted/40 p-4 focus:outline-none resize-y leading-relaxed"
              />
            </div>
          )}
          {fieldErrors.content && (
            <span className="font-mono text-[0.65rem] text-terminal-red">
              {fieldErrors.content}
            </span>
          )}
        </div>

        {/* Sidebar */}
        <aside className="xl:w-64 flex flex-col gap-4 shrink-0">

          {/* Status + featured */}
          <div className="bg-terminal-card border border-terminal-border rounded-lg p-4 space-y-3">
            <div className="font-mono text-[0.6rem] text-terminal-muted uppercase tracking-widest">
              // Status
            </div>
            <div className="flex gap-2">
              {['draft', 'published'].map((s) => (
                <button
                  key={s}
                  onClick={() => set('status', s)}
                  className={cn(
                    'flex-1 font-mono text-[0.68rem] py-1.5 rounded border transition-all duration-150',
                    form.status === s
                      ? s === 'published'
                        ? 'border-terminal-green/40 text-terminal-green bg-terminal-green/5'
                        : 'border-terminal-border text-terminal-text bg-terminal-bg'
                      : 'border-terminal-border text-terminal-muted hover:text-terminal-text'
                  )}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
            <button
              onClick={() => set('featured', !form.featured)}
              className={cn(
                'w-full flex items-center gap-2 font-mono text-xs py-1.5 px-2 rounded border transition-all duration-150',
                form.featured
                  ? 'border-terminal-amber/40 text-terminal-amber bg-terminal-amber/5'
                  : 'border-terminal-border text-terminal-muted hover:text-terminal-text'
              )}
            >
              <Star size={12} fill={form.featured ? 'currentColor' : 'none'} />
              {form.featured ? 'Featured' : 'Mark as featured'}
            </button>
          </div>

          {/* Slug */}
          <div className="bg-terminal-card border border-terminal-border rounded-lg p-4 space-y-2">
            <label className="font-mono text-[0.6rem] text-terminal-muted uppercase tracking-widest block">
              // Slug
            </label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => {
                setSlugManuallyEdited(true)
                set('slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))
              }}
              placeholder="url-friendly-slug"
              className={cn(
                'w-full bg-terminal-bg border rounded px-2.5 py-1.5 font-mono text-xs text-terminal-green focus:outline-none transition-colors duration-200',
                fieldErrors.slug
                  ? 'border-terminal-red'
                  : 'border-terminal-border focus:border-terminal-green/40'
              )}
            />
            {fieldErrors.slug && (
              <span className="font-mono text-[0.6rem] text-terminal-red block">
                {fieldErrors.slug}
              </span>
            )}
            <p className="font-mono text-[0.6rem] text-terminal-muted/60">
              /blog/<span className="text-terminal-green">{form.slug || '…'}</span>
            </p>
          </div>

          {/* Excerpt */}
          <div className="bg-terminal-card border border-terminal-border rounded-lg p-4 space-y-2">
            <label className="font-mono text-[0.6rem] text-terminal-muted uppercase tracking-widest block">
              // Excerpt
            </label>
            <textarea
              value={form.excerpt}
              onChange={(e) => set('excerpt', e.target.value)}
              placeholder="A one-paragraph summary…"
              rows={3}
              className={cn(
                'w-full bg-terminal-bg border rounded px-2.5 py-1.5 font-mono text-xs text-terminal-text focus:outline-none resize-none transition-colors duration-200',
                fieldErrors.excerpt
                  ? 'border-terminal-red'
                  : 'border-terminal-border focus:border-terminal-green/40'
              )}
            />
            <div className="flex items-center justify-between">
              {fieldErrors.excerpt ? (
                <span className="font-mono text-[0.6rem] text-terminal-red">
                  {fieldErrors.excerpt}
                </span>
              ) : (
                <span />
              )}
              <span className="font-mono text-[0.6rem] text-terminal-muted ml-auto">
                {form.excerpt.length}/500
              </span>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-terminal-card border border-terminal-border rounded-lg p-4 space-y-2">
            <label className="font-mono text-[0.6rem] text-terminal-muted uppercase tracking-widest block">
              // Tags
            </label>
            <form onSubmit={addTag} className="flex gap-1.5">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="add tag…"
                className="flex-1 min-w-0 bg-terminal-bg border border-terminal-border rounded px-2 py-1 font-mono text-xs text-terminal-text focus:outline-none focus:border-terminal-green/40 transition-colors duration-200"
              />
              <button
                type="submit"
                className="p-1.5 border border-terminal-border rounded text-terminal-muted hover:text-terminal-green hover:border-terminal-green/40 transition-colors duration-150"
              >
                <Plus size={11} />
              </button>
            </form>
            {form.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-1">
                {form.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 font-mono text-[0.65rem] px-2 py-0.5 bg-terminal-bg border border-terminal-border text-terminal-muted rounded-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="text-terminal-muted hover:text-terminal-red transition-colors duration-150"
                    >
                      <X size={9} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Featured image */}
          <div className="bg-terminal-card border border-terminal-border rounded-lg p-4 space-y-2">
            <label className="font-mono text-[0.6rem] text-terminal-muted uppercase tracking-widest block">
              // Featured image URL
            </label>
            <input
              type="url"
              value={form.featuredImage}
              onChange={(e) => set('featuredImage', e.target.value)}
              placeholder="https://…"
              className="w-full bg-terminal-bg border border-terminal-border rounded px-2.5 py-1.5 font-mono text-xs text-terminal-text focus:outline-none focus:border-terminal-green/40 transition-colors duration-200"
            />
            {form.featuredImage && (
              <div className="mt-2 rounded overflow-hidden border border-terminal-border h-24 bg-terminal-bg">
                <img
                  src={form.featuredImage}
                  alt="preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
