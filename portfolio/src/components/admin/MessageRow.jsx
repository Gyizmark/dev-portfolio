import { useNavigate } from 'react-router-dom'
import { Trash2, MailOpen, Mail, Eye } from 'lucide-react'
import { cn } from '../../utils/cn'

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 30) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString()
}

export default function MessageRow({ message, onToggleRead, onDelete }) {
  const navigate = useNavigate()

  return (
    <tr
      className={cn(
        'border-b border-terminal-border/50 group transition-colors duration-150 cursor-pointer',
        message.isRead
          ? 'hover:bg-terminal-card/40'
          : 'bg-terminal-green/[0.02] hover:bg-terminal-green/[0.04]'
      )}
      onClick={() => navigate(`/admin/messages/${message._id}`)}
    >
      {/* Unread indicator */}
      <td className="w-8 pl-4 py-3.5">
        {!message.isRead && (
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-terminal-green" />
        )}
      </td>

      {/* Sender */}
      <td className="py-3.5 pr-4 min-w-[160px]">
        <div className={cn('font-mono text-xs', message.isRead ? 'text-terminal-text-dim' : 'text-terminal-text font-medium')}>
          {message.name}
        </div>
        <div className="font-mono text-[0.65rem] text-terminal-muted truncate max-w-[160px]">
          {message.email}
        </div>
      </td>

      {/* Subject */}
      <td className="py-3.5 pr-4">
        <span className={cn('font-mono text-xs', message.isRead ? 'text-terminal-text-dim' : 'text-terminal-text')}>
          {message.subject}
        </span>
      </td>

      {/* Preview */}
      <td className="py-3.5 pr-4 hidden md:table-cell max-w-[280px]">
        <span className="font-mono text-xs text-terminal-muted truncate block">
          {message.message}
        </span>
      </td>

      {/* Time */}
      <td className="py-3.5 pr-4 whitespace-nowrap hidden sm:table-cell">
        <span className="font-mono text-xs text-terminal-muted">{timeAgo(message.createdAt)}</span>
      </td>

      {/* Actions */}
      <td className="py-3.5 pr-4">
        <div
          className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => navigate(`/admin/messages/${message._id}`)}
            title="View"
            className="p-1.5 text-terminal-muted hover:text-terminal-green hover:bg-terminal-green/10 rounded transition-colors duration-150"
          >
            <Eye size={13} />
          </button>
          <button
            onClick={() => onToggleRead(message._id, !message.isRead)}
            title={message.isRead ? 'Mark unread' : 'Mark read'}
            className="p-1.5 text-terminal-muted hover:text-terminal-cyan hover:bg-terminal-cyan/10 rounded transition-colors duration-150"
          >
            {message.isRead ? <Mail size={13} /> : <MailOpen size={13} />}
          </button>
          <button
            onClick={() => onDelete(message._id)}
            title="Delete"
            className="p-1.5 text-terminal-muted hover:text-terminal-red hover:bg-terminal-red/10 rounded transition-colors duration-150"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </td>
    </tr>
  )
}
