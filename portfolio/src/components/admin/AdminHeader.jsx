import { useEffect, useRef, useState } from 'react'
import { Menu, Bell, MessageSquare, X, ArrowRight } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useNotifications } from '../../hooks/useNotifications'
import { useApi } from '../../hooks/useApi'
import { cn } from '../../utils/cn'

const crumbMap = {
  '/admin': 'Overview',
  '/admin/messages': 'Messages',
  '/admin/projects': 'Projects',
  '/admin/blog': 'Blog Posts',
  '/admin/settings': 'Settings',
}

function buildCrumbs(pathname) {
  const clean = pathname.replace(/\/$/, '')
  const crumbs = [{ label: 'Admin', to: '/admin' }]
  if (clean === '/admin') return crumbs
  const segments = clean.split('/').filter(Boolean)
  let accumulated = ''
  for (const seg of segments) {
    accumulated += `/${seg}`
    const label = crumbMap[accumulated]
    if (label && accumulated !== '/admin') {
      crumbs.push({ label, to: accumulated })
    } else if (!label && seg !== 'admin') {
      crumbs.push({ label: 'Detail', to: accumulated })
    }
  }
  return crumbs
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

/* ── Notification dropdown ── */
function NotificationDropdown({ unread, recent, onClose, onMarkAllRead }) {
  return (
    <div className="absolute top-full right-0 mt-2 w-80 bg-terminal-surface border border-terminal-border rounded-lg shadow-card overflow-hidden z-50">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-terminal-border">
        <div className="flex items-center gap-2">
          <MessageSquare size={13} className="text-terminal-green" />
          <span className="font-mono text-xs text-terminal-text">Notifications</span>
          {unread > 0 && (
            <span className="font-mono text-[0.6rem] px-1.5 py-0.5 bg-terminal-green/10 border border-terminal-green/30 text-terminal-green rounded-sm">
              {unread} unread
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="text-terminal-muted hover:text-terminal-green transition-colors duration-150"
        >
          <X size={13} />
        </button>
      </div>

      {/* Message list */}
      <div className="max-h-64 overflow-y-auto">
        {recent.length === 0 ? (
          <div className="px-4 py-8 text-center font-mono text-xs text-terminal-muted">
            No unread messages
          </div>
        ) : (
          recent.map((msg) => (
            <Link
              key={msg._id}
              to={`/admin/messages/${msg._id}`}
              onClick={onClose}
              className="flex items-start gap-3 px-4 py-3 border-b border-terminal-border/50 hover:bg-terminal-card transition-colors duration-150 last:border-0"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-terminal-green shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="font-mono text-xs text-terminal-text truncate">{msg.name}</div>
                <div className="font-mono text-[0.65rem] text-terminal-muted truncate">{msg.subject}</div>
                <div className="font-mono text-[0.6rem] text-terminal-muted/60 mt-0.5">{timeAgo(msg.createdAt)}</div>
              </div>
            </Link>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-terminal-border flex items-center justify-between">
        {unread > 0 && (
          <button
            onClick={onMarkAllRead}
            className="font-mono text-[0.65rem] text-terminal-muted hover:text-terminal-green transition-colors duration-150"
          >
            Mark all read
          </button>
        )}
        <Link
          to="/admin/messages"
          onClick={onClose}
          className="ml-auto flex items-center gap-1 font-mono text-[0.65rem] text-terminal-green hover:underline"
        >
          View all <ArrowRight size={10} />
        </Link>
      </div>
    </div>
  )
}

/* ── Main header ── */
export default function AdminHeader({ onMenuClick }) {
  const { pathname } = useLocation()
  const { apiFetch } = useApi()
  const crumbs = buildCrumbs(pathname)
  const pageTitle = crumbs[crumbs.length - 1]?.label ?? 'Admin'
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)
  const { unread, recent, refresh } = useNotifications()

  // Close on outside click
  useEffect(() => {
    function handler(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    if (open) document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  // Close dropdown when navigating
  useEffect(() => { setOpen(false) }, [pathname])

  async function handleMarkAllRead() {
    // Patch each unread message — fire and forget, then refresh
    try {
      await Promise.all(
        recent.map((msg) =>
          apiFetch(`/api/admin/messages/${msg._id}/read`, {
            method: 'PATCH',
            body: JSON.stringify({ isRead: true }),
          })
        )
      )
      refresh()
    } catch {
      // non-critical
    }
    setOpen(false)
  }

  return (
    <header className="h-16 bg-terminal-surface border-b border-terminal-border flex items-center justify-between px-5 shrink-0">
      {/* Left: mobile menu + breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-terminal-muted hover:text-terminal-green transition-colors"
        >
          <Menu size={18} />
        </button>

        <div className="flex items-center gap-1.5 font-mono text-xs">
          {crumbs.map((crumb, i) => (
            <span key={crumb.to} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-terminal-border">/</span>}
              {i < crumbs.length - 1 ? (
                <Link to={crumb.to} className="text-terminal-muted hover:text-terminal-green transition-colors duration-150">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-terminal-green">{crumb.label}</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <span className="lg:hidden font-display text-sm font-semibold text-terminal-text">
          {pageTitle}
        </span>

        {/* Notification bell */}
        <div ref={dropdownRef} className="relative">
          <button
            onClick={() => setOpen((v) => !v)}
            className={cn(
              'relative p-1.5 rounded transition-colors duration-150',
              open
                ? 'text-terminal-green bg-terminal-green/10'
                : 'text-terminal-muted hover:text-terminal-green hover:bg-terminal-card'
            )}
          >
            <Bell size={16} />
            {/* Live unread badge */}
            {unread > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-0.5 flex items-center justify-center bg-terminal-green text-terminal-bg font-mono text-[0.55rem] font-bold rounded-full leading-none">
                {unread > 99 ? '99+' : unread}
              </span>
            )}
          </button>

          {open && (
            <NotificationDropdown
              unread={unread}
              recent={recent}
              onClose={() => setOpen(false)}
              onMarkAllRead={handleMarkAllRead}
            />
          )}
        </div>
      </div>
    </header>
  )
}
