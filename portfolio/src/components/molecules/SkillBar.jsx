import { useEffect, useState } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

export default function SkillBar({ name, level, color = 'green' }) {
  const [ref, isVisible] = useIntersectionObserver()
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (isVisible) {
      setTimeout(() => setAnimated(true), 100)
    }
  }, [isVisible])

  const colorMap = {
    green: 'bg-terminal-green shadow-[0_0_8px_rgba(0,255,157,0.6)]',
    cyan: 'bg-terminal-cyan shadow-[0_0_8px_rgba(0,212,255,0.6)]',
    amber: 'bg-terminal-amber shadow-[0_0_8px_rgba(255,184,0,0.6)]',
  }

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-xs text-terminal-text group-hover:text-terminal-green transition-colors duration-200">
          {name}
        </span>
        <span className="font-mono text-xs text-terminal-muted">{level}%</span>
      </div>
      <div className="h-1 bg-terminal-border rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${colorMap[color]}`}
          style={{ width: animated ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}
