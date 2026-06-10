import { cn } from '../../utils/cn'

const colorMap = {
  green: {
    icon: 'text-terminal-green bg-terminal-green/10 border-terminal-green/20',
    value: 'text-terminal-green',
  },
  cyan: {
    icon: 'text-terminal-cyan bg-terminal-cyan/10 border-terminal-cyan/20',
    value: 'text-terminal-cyan',
  },
  amber: {
    icon: 'text-terminal-amber bg-terminal-amber/10 border-terminal-amber/20',
    value: 'text-terminal-amber',
  },
  red: {
    icon: 'text-terminal-red bg-terminal-red/10 border-terminal-red/20',
    value: 'text-terminal-red',
  },
}

export default function StatsCard({ label, value, icon: Icon, color = 'green', description }) {
  const colors = colorMap[color] ?? colorMap.green

  return (
    <div className="bg-terminal-card border border-terminal-border rounded-lg p-5 hover:border-terminal-green/20 transition-colors duration-200">
      <div className="flex items-start justify-between mb-3">
        <span className="font-mono text-xs text-terminal-muted uppercase tracking-widest">
          {label}
        </span>
        <div className={cn('p-1.5 rounded border', colors.icon)}>
          <Icon size={13} />
        </div>
      </div>
      <div className={cn('font-display text-3xl font-bold mb-1', colors.value)}>
        {value ?? '—'}
      </div>
      {description && (
        <p className="font-mono text-xs text-terminal-muted">{description}</p>
      )}
    </div>
  )
}
