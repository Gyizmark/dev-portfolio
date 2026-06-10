import { Mail, Clock, MailOpen, Trash2, ArrowLeft, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function formatDate(dateStr) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateStr))
}

export default function MessageDetail({ message, onToggleRead, onDelete, loading }) {
  const navigate = useNavigate()

  async function handleDelete() {
    if (!window.confirm('Permanently delete this message?')) return
    await onDelete(message._id)
    navigate('/admin/messages')
  }

  return (
    <div className="space-y-5">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/admin/messages')}
          className="flex items-center gap-2 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-150"
        >
          <ArrowLeft size={12} /> Back to messages
        </button>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleRead(message._id, !message.isRead)}
            disabled={loading}
            className="flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 border border-terminal-border text-terminal-muted rounded hover:border-terminal-cyan/40 hover:text-terminal-cyan transition-all duration-150 disabled:opacity-50"
          >
            {message.isRead
              ? <><Mail size={12} /> Mark unread</>
              : <><MailOpen size={12} /> Mark read</>}
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 border border-terminal-red/30 text-terminal-red rounded hover:bg-terminal-red/10 transition-all duration-150 disabled:opacity-50"
          >
            <Trash2 size={12} /> Delete
          </button>
        </div>
      </div>

      {/* Message card */}
      <div className="bg-terminal-card border border-terminal-border rounded-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-terminal-border">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h2 className="font-display text-xl font-semibold text-terminal-text leading-tight">
              {message.subject}
            </h2>
            {!message.isRead && (
              <span className="shrink-0 font-mono text-[0.65rem] px-2 py-0.5 bg-terminal-green/10 border border-terminal-green/30 text-terminal-green rounded-sm">
                UNREAD
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <User size={12} className="text-terminal-muted shrink-0" />
              <div>
                <div className="font-mono text-xs text-terminal-text">{message.name}</div>
                <div className="font-mono text-xs text-terminal-muted">{message.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={12} className="text-terminal-muted shrink-0" />
              <div className="font-mono text-xs text-terminal-muted">
                {formatDate(message.createdAt)}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          <div className="font-mono text-xs text-terminal-green mb-3">// message.body</div>
          <p className="text-terminal-text leading-relaxed whitespace-pre-wrap text-[0.9rem]">
            {message.message}
          </p>
        </div>

        {/* Reply shortcut */}
        <div className="px-6 py-4 border-t border-terminal-border bg-terminal-surface/50">
          <a
            href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(message.subject)}`}
            className="inline-flex items-center gap-2 font-mono text-xs text-terminal-green border border-terminal-green/30 px-4 py-2 rounded hover:bg-terminal-green/10 transition-colors duration-150"
          >
            <Mail size={12} /> Reply via email
          </a>
        </div>
      </div>
    </div>
  )
}
