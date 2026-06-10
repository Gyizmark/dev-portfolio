export default function SectionLabel({ children, prefix = '//' }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="font-mono text-xs text-terminal-muted">{prefix}</span>
      <span className="font-mono text-xs tracking-[0.2em] uppercase text-terminal-green">
        {children}
      </span>
      <div className="flex-1 h-px bg-terminal-border max-w-[80px]" />
    </div>
  )
}
