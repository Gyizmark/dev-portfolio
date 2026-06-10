import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../utils/cn'

export default function NavLink({ to, children, onClick }) {
  const { pathname, hash } = useLocation()

  // Handle anchor links for single-page scroll
  const isAnchor = to.startsWith('#')
  const isActive = isAnchor
    ? hash === to
    : pathname === to

  if (isAnchor) {
    return (
      <a
        href={to}
        onClick={onClick}
        className={cn(
          'font-mono text-xs tracking-widest uppercase transition-colors duration-200 relative group',
          isActive ? 'text-terminal-green' : 'text-terminal-muted hover:text-terminal-text'
        )}
      >
        <span className="text-terminal-green/60 mr-1">{'>'}</span>
        {children}
        <span
          className={cn(
            'absolute -bottom-1 left-0 h-px bg-terminal-green transition-all duration-200',
            isActive ? 'w-full' : 'w-0 group-hover:w-full'
          )}
        />
      </a>
    )
  }

  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        'font-mono text-xs tracking-widest uppercase transition-colors duration-200 relative group',
        isActive ? 'text-terminal-green' : 'text-terminal-muted hover:text-terminal-text'
      )}
    >
      <span className="text-terminal-green/60 mr-1">{'>'}</span>
      {children}
      <span
        className={cn(
          'absolute -bottom-1 left-0 h-px bg-terminal-green transition-all duration-200',
          isActive ? 'w-full' : 'w-0 group-hover:w-full'
        )}
      />
    </Link>
  )
}
