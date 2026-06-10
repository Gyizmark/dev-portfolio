import { cn } from '../../utils/cn'

export default function GlowDot({ active = true, className }) {
  return (
    <span className={cn('relative flex h-2.5 w-2.5', className)}>
      {active && (
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terminal-green opacity-60" />
      )}
      <span
        className={cn(
          'relative inline-flex rounded-full h-2.5 w-2.5',
          active ? 'bg-terminal-green' : 'bg-terminal-muted'
        )}
      />
    </span>
  )
}
