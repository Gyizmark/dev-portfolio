import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

export default function StatCard({ value, label }) {
  const [ref, isVisible] = useIntersectionObserver()

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      <div className="font-display text-3xl font-bold text-terminal-green glow-text mb-1">
        {value}
      </div>
      <div className="font-mono text-xs text-terminal-muted uppercase tracking-widest">
        {label}
      </div>
    </div>
  )
}
