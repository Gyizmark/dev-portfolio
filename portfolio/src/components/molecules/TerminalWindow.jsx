export default function TerminalWindow({ title = 'terminal', children }) {
  return (
    <div className="terminal-window">
      <div className="terminal-header">
        <span className="dot dot-red" />
        <span className="dot dot-yellow" />
        <span className="dot dot-green" />
        <span className="font-mono text-xs text-terminal-muted ml-2">{title}</span>
      </div>
      <div className="p-4 font-mono text-sm text-terminal-text leading-relaxed">
        {children}
      </div>
    </div>
  )
}
