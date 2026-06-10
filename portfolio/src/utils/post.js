/**
 * Estimates reading time based on average 200 wpm technical reading speed.
 * @param {string} content - raw markdown content
 * @returns {string} e.g. "4 min read"
 */
export function readingTime(content) {
  if (!content) return '1 min read'
  const words = content.trim().split(/\s+/).length
  const minutes = Math.max(1, Math.round(words / 200))
  return `${minutes} min read`
}

/**
 * Convert a title string into a URL-safe slug.
 * @param {string} title
 * @returns {string}
 */
export function slugify(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * Format a date string for display.
 * @param {string|Date} date
 * @param {'short'|'long'} style
 */
export function formatDate(date, style = 'long') {
  if (!date) return ''
  const d = new Date(date)
  if (style === 'short') {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
