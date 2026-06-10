import { cn } from '../../utils/cn'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  target,
  onClick,
  className,
  ...props
}) {
  const base =
    'inline-flex items-center gap-2 font-mono tracking-wide transition-all duration-200 cursor-pointer select-none'

  const variants = {
    primary:
      'border border-terminal-green text-terminal-green hover:bg-terminal-green hover:text-terminal-bg hover:shadow-green-glow',
    ghost:
      'border border-terminal-border text-terminal-text hover:border-terminal-green hover:text-terminal-green',
    danger:
      'border border-terminal-red/50 text-terminal-red hover:bg-terminal-red hover:text-white',
  }

  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-6 py-3',
    lg: 'text-base px-8 py-4',
  }

  const classes = cn(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <a href={href} target={target} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  )
}
