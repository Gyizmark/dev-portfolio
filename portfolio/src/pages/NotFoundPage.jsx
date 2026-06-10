import { Link } from 'react-router-dom'
import { ArrowLeft, Terminal } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-terminal-bg grid-bg flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        <div className="terminal-window">
          <div className="terminal-header">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
            <span className="font-mono text-xs text-terminal-muted ml-2">404 — not found</span>
          </div>
          <div className="p-6 font-mono text-sm space-y-3">
            <div className="flex gap-2">
              <span className="text-terminal-green">❯</span>
              <span className="text-terminal-cyan">cd /pages/this-one</span>
            </div>
            <div className="text-terminal-red pl-4">
              bash: /pages/this-one: No such file or directory
            </div>
            <div className="flex gap-2">
              <span className="text-terminal-green">❯</span>
              <span className="text-terminal-cyan">ls /</span>
            </div>
            <div className="pl-4 text-terminal-text">
              <span className="text-terminal-green">home/</span>{'  '}
              <span className="text-terminal-green">projects/</span>{'  '}
              <span className="text-terminal-muted line-through">this-one/</span>
            </div>
            <div className="flex gap-2 pt-2">
              <span className="text-terminal-green">❯</span>
              <span className="cursor" />
            </div>
          </div>
        </div>

        <div className="mt-8 text-center space-y-3">
          <p className="font-mono text-xs text-terminal-muted">
            <span className="text-terminal-red">error 404:</span> the page you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-terminal-green hover:underline"
          >
            <ArrowLeft size={12} />
            Return home
          </Link>
        </div>
      </div>
    </div>
  )
}
