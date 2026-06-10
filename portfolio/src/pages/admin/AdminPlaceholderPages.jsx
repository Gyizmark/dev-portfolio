import { Construction } from 'lucide-react'
import SectionLabel from '../../components/atoms/SectionLabel'

export function AdminPlaceholderPage({ title, description }) {
  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <SectionLabel>{title}</SectionLabel>
        <h1 className="font-display text-2xl font-bold text-terminal-text">{title}</h1>
        <p className="text-terminal-text-dim text-sm mt-1">{description}</p>
      </div>
      <div className="bg-terminal-card border border-terminal-border rounded-lg p-12 text-center space-y-3">
        <Construction size={28} className="mx-auto text-terminal-amber" />
        <div className="font-mono text-sm text-terminal-amber">Under Construction</div>
        <p className="font-mono text-xs text-terminal-muted max-w-xs mx-auto">
          This module is scaffolded and ready for implementation in the next phase.
        </p>
      </div>
    </div>
  )
}

export function AdminProjectsPage() {
  return <AdminPlaceholderPage title="Projects" description="Manage your portfolio projects dynamically." />
}
