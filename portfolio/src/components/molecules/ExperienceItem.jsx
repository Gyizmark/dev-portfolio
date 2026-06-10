export default function ExperienceItem({ company, role, period, description, isLast }) {
  return (
    <div className="relative pl-6">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[7px] top-6 bottom-0 w-px bg-terminal-border" />
      )}
      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border border-terminal-green/60 bg-terminal-bg" />

      <div className="mb-8">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
          <div>
            <span className="font-display font-semibold text-terminal-text">{role}</span>
            <span className="font-mono text-xs text-terminal-green ml-2">@ {company}</span>
          </div>
          <span className="font-mono text-xs text-terminal-muted whitespace-nowrap">{period}</span>
        </div>
        <p className="text-sm text-terminal-text-dim leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
