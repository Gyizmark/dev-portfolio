export default function Divider({ className = '' }) {
  return (
    <div className={`w-full h-px bg-gradient-to-r from-transparent via-terminal-border to-transparent ${className}`} />
  )
}
