import { cn } from '../../utils/cn'

const variants = {
  default: 'border-terminal-border text-terminal-muted bg-terminal-card',
  green: 'border-terminal-green/30 text-terminal-green bg-terminal-green/5',
  cyan: 'border-terminal-cyan/30 text-terminal-cyan bg-terminal-cyan/5',
  amber: 'border-terminal-amber/30 text-terminal-amber bg-terminal-amber/5',
  red: 'border-terminal-red/30 text-terminal-red bg-terminal-red/5',
}

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-block font-mono text-[0.68rem] px-2.5 py-0.5 border rounded-sm tracking-wide',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
