import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MessageSquare, MailOpen, Mail, CalendarDays,
  FileText, ArrowRight, Plus, BookOpen,
} from 'lucide-react'
import { useApi } from '../../hooks/useApi'
import { useAuth } from '../../contexts/AuthContext'
import StatsCard from '../../components/admin/StatsCard'
import SectionLabel from '../../components/atoms/SectionLabel'

export default function AdminOverviewPage() {
  const { admin } = useAuth()
  const { apiFetch } = useApi()

  const [msgStats, setMsgStats] = useState(null)
  const [postStats, setPostStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      apiFetch('/api/admin/messages/stats').catch(() => null),
      apiFetch('/api/admin/posts/stats').catch(() => null),
    ]).then(([msg, post]) => {
      if (msg) setMsgStats(msg.stats)
      if (post) setPostStats(post.stats)
    }).finally(() => setLoading(false))
  }, [apiFetch])

  const spin = loading ? '…' : undefined

  return (
    <div className="space-y-10 max-w-5xl">
      {/* Greeting */}
      <div>
        <SectionLabel>Dashboard</SectionLabel>
        <h1 className="font-display text-3xl font-bold text-terminal-text">
          Welcome back,{' '}
          <span className="text-terminal-green">{admin?.name ?? 'Admin'}</span>
        </h1>
        <p className="text-terminal-text-dim text-sm mt-1">
          Here's what's happening with your portfolio.
        </p>
      </div>

      {/* Message stats */}
      <div>
        <h2 className="font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest mb-3">
          // Messages
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="Total" value={spin ?? msgStats?.total ?? 0} icon={MessageSquare} color="green" description="All time" />
          <StatsCard label="Unread" value={spin ?? msgStats?.unread ?? 0} icon={Mail} color="amber" description="Need attention" />
          <StatsCard label="Read" value={spin ?? msgStats?.read ?? 0} icon={MailOpen} color="cyan" description="Processed" />
          <StatsCard label="Today" value={spin ?? msgStats?.today ?? 0} icon={CalendarDays} color="green" description="Received today" />
        </div>
      </div>

      {/* Blog stats */}
      <div>
        <h2 className="font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest mb-3">
          // Blog
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="Total Posts" value={spin ?? postStats?.total ?? 0} icon={FileText} color="green" description="All time" />
          <StatsCard label="Published" value={spin ?? postStats?.published ?? 0} icon={BookOpen} color="cyan" description="Live on site" />
          <StatsCard label="Drafts" value={spin ?? postStats?.draft ?? 0} icon={FileText} color="amber" description="In progress" />
          <StatsCard label="Featured" value={spin ?? postStats?.featured ?? 0} icon={FileText} color="green" description="Pinned posts" />
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="font-mono text-[0.65rem] text-terminal-muted uppercase tracking-widest mb-3">
          // Quick actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Messages */}
          <Link
            to="/admin/messages"
            className="group bg-terminal-card border border-terminal-border rounded-lg p-5 hover:border-terminal-green/30 hover:shadow-green-glow transition-all duration-200"
          >
            <div className="flex items-center gap-3 mb-2">
              <MessageSquare size={15} className="text-terminal-green" />
              <span className="font-mono text-sm text-terminal-text group-hover:text-terminal-green transition-colors duration-200">
                Messages
              </span>
              <ArrowRight size={12} className="ml-auto text-terminal-muted group-hover:text-terminal-green transition-colors duration-200" />
            </div>
            <p className="font-mono text-xs text-terminal-muted">View and manage contact submissions</p>
            {msgStats?.unread > 0 && (
              <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-terminal-amber">
                <span className="w-1.5 h-1.5 rounded-full bg-terminal-amber" />
                {msgStats.unread} unread
              </div>
            )}
          </Link>

          {/* Blog list */}
          <Link
            to="/admin/blog"
            className="group bg-terminal-card border border-terminal-border rounded-lg p-5 hover:border-terminal-green/30 hover:shadow-green-glow transition-all duration-200"
          >
            <div className="flex items-center gap-3 mb-2">
              <FileText size={15} className="text-terminal-green" />
              <span className="font-mono text-sm text-terminal-text group-hover:text-terminal-green transition-colors duration-200">
                Blog Posts
              </span>
              <ArrowRight size={12} className="ml-auto text-terminal-muted group-hover:text-terminal-green transition-colors duration-200" />
            </div>
            <p className="font-mono text-xs text-terminal-muted">Manage articles and drafts</p>
            {postStats?.draft > 0 && (
              <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-terminal-amber">
                <span className="w-1.5 h-1.5 rounded-full bg-terminal-amber" />
                {postStats.draft} draft{postStats.draft !== 1 ? 's' : ''}
              </div>
            )}
          </Link>

          {/* New post shortcut */}
          <Link
            to="/admin/blog/new"
            className="group bg-terminal-card border border-terminal-border border-dashed rounded-lg p-5 hover:border-terminal-green/40 transition-all duration-200"
          >
            <div className="flex items-center gap-3 mb-2">
              <Plus size={15} className="text-terminal-muted group-hover:text-terminal-green transition-colors duration-200" />
              <span className="font-mono text-sm text-terminal-muted group-hover:text-terminal-green transition-colors duration-200">
                New article
              </span>
            </div>
            <p className="font-mono text-xs text-terminal-muted">Start writing a new post</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
