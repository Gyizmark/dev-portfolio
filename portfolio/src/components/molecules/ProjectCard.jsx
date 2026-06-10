import { ExternalLink, Github, Star, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../atoms/Badge'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

const statusConfig = {
  production: { label: 'PRODUCTION', variant: 'green' },
  beta: { label: 'BETA', variant: 'amber' },
  stable: { label: 'STABLE', variant: 'cyan' },
  archived: { label: 'ARCHIVED', variant: 'default' },
}

export default function ProjectCard({ project, index = 0 }) {
  const [ref, isVisible] = useIntersectionObserver()
  const status = statusConfig[project.status] || statusConfig.stable

  return (
    <div
      ref={ref}
      className={`group relative bg-terminal-card border border-terminal-border rounded-lg transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Clickable detail link wraps the main content */}
      <Link
        to={`/projects/${project.id}`}
        className="block p-6 hover:cursor-pointer"
        aria-label={`View ${project.title} details`}
      >
        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-8 h-8 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-px h-8 bg-terminal-green/0 group-hover:bg-terminal-green/40 transition-colors duration-300" />
          <div className="absolute top-0 right-0 h-px w-8 bg-terminal-green/0 group-hover:bg-terminal-green/40 transition-colors duration-300" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Badge variant={status.variant}>{status.label}</Badge>
            <span className="font-mono text-xs text-terminal-muted">{project.year}</span>
          </div>
          <div className="flex items-center gap-1 text-terminal-muted">
            <Star size={11} />
            <span className="font-mono text-xs">{project.stars.toLocaleString()}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-semibold text-terminal-text mb-1 group-hover:text-terminal-green transition-colors duration-200">
          {project.title}
        </h3>
        <p className="font-mono text-xs text-terminal-green/70 mb-3">{project.tagline}</p>

        {/* Description */}
        <p className="text-sm text-terminal-text-dim leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Metrics */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.metrics.map((m) => (
            <span key={m} className="font-mono text-[0.65rem] text-terminal-cyan bg-terminal-cyan/5 border border-terminal-cyan/20 px-2 py-0.5 rounded-sm">
              {m}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </Link>

      {/* Links footer — outside the Link to allow independent click targets */}
      <div className="flex items-center gap-3 px-6 py-3 border-t border-terminal-border">
        <a
          href={project.links.github}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200"
        >
          <Github size={13} />
          Source
        </a>
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 font-mono text-xs text-terminal-muted hover:text-terminal-cyan transition-colors duration-200"
          >
            <ExternalLink size={13} />
            Live
          </a>
        )}
        <Link
          to={`/projects/${project.id}`}
          className="ml-auto flex items-center gap-1 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200"
        >
          View details
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </div>
  )
}
