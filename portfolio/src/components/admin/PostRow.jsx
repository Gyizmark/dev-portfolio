import { useNavigate } from 'react-router-dom'
import { Pencil, Trash2, Eye, EyeOff, Star } from 'lucide-react'
import { cn } from '../../utils/cn'
import { formatDate } from '../../utils/post'
import Badge from '../atoms/Badge'

const statusVariant = { published: 'green', draft: 'default' }

export default function PostRow({ post, onToggleStatus, onToggleFeatured, onDelete, index }) {
  const navigate = useNavigate()

  return (
    <tr
      className={cn(
        'border-b border-terminal-border/50 group transition-colors duration-150',
        post.status === 'draft' ? 'opacity-70 hover:opacity-100' : 'hover:bg-terminal-card/40'
      )}
    >
      {/* Featured pin */}
      <td className="w-8 pl-4 py-3.5">
        <button
          onClick={() => onToggleFeatured(post._id, !post.featured)}
          title={post.featured ? 'Unpin from featured' : 'Pin as featured'}
          className={cn(
            'transition-colors duration-150',
            post.featured ? 'text-terminal-amber' : 'text-terminal-border hover:text-terminal-amber'
          )}
        >
          <Star size={12} fill={post.featured ? 'currentColor' : 'none'} />
        </button>
      </td>

      {/* Title + excerpt */}
      <td className="py-3.5 pr-4">
        <div
          className="font-mono text-xs text-terminal-text group-hover:text-terminal-green transition-colors duration-150 cursor-pointer mb-0.5 leading-snug"
          onClick={() => navigate(`/admin/blog/${post._id}`)}
        >
          {post.title}
        </div>
        <div className="font-mono text-[0.65rem] text-terminal-muted line-clamp-1 max-w-xs">
          {post.excerpt}
        </div>
      </td>

      {/* Tags */}
      <td className="py-3.5 pr-4 hidden lg:table-cell">
        <div className="flex flex-wrap gap-1">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="font-mono text-[0.6rem] px-1.5 py-0.5 bg-terminal-bg border border-terminal-border text-terminal-muted rounded-sm"
            >
              {tag}
            </span>
          ))}
          {post.tags.length > 3 && (
            <span className="font-mono text-[0.6rem] text-terminal-muted">+{post.tags.length - 3}</span>
          )}
        </div>
      </td>

      {/* Status */}
      <td className="py-3.5 pr-4 hidden sm:table-cell">
        <Badge variant={statusVariant[post.status] ?? 'default'}>
          {post.status.toUpperCase()}
        </Badge>
      </td>

      {/* Date */}
      <td className="py-3.5 pr-4 hidden md:table-cell whitespace-nowrap">
        <span className="font-mono text-xs text-terminal-muted">
          {formatDate(post.publishedAt ?? post.createdAt, 'short')}
        </span>
      </td>

      {/* Actions */}
      <td className="py-3.5 pr-4">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <button
            onClick={() => navigate(`/admin/blog/${post._id}`)}
            title="Edit"
            className="p-1.5 text-terminal-muted hover:text-terminal-green hover:bg-terminal-green/10 rounded transition-colors duration-150"
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={() => onToggleStatus(post._id, post.status === 'published' ? 'draft' : 'published')}
            title={post.status === 'published' ? 'Unpublish' : 'Publish'}
            className="p-1.5 text-terminal-muted hover:text-terminal-cyan hover:bg-terminal-cyan/10 rounded transition-colors duration-150"
          >
            {post.status === 'published' ? <EyeOff size={12} /> : <Eye size={12} />}
          </button>
          <button
            onClick={() => onDelete(post._id, post.title)}
            title="Delete"
            className="p-1.5 text-terminal-muted hover:text-terminal-red hover:bg-terminal-red/10 rounded transition-colors duration-150"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </td>
    </tr>
  )
}
