import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, SlidersHorizontal, ArrowLeft } from 'lucide-react'
import ProjectCard from '../components/molecules/ProjectCard'
import SectionLabel from '../components/atoms/SectionLabel'
import Divider from '../components/atoms/Divider'
import { projects } from '../data/projects'

const ALL_STATUSES = ['all', 'production', 'stable', 'beta', 'archived']

export default function ProjectsPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [tag, setTag] = useState('all')

  // Collect all unique tags across projects
  const allTags = useMemo(() => {
    const set = new Set()
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)))
    return ['all', ...Array.from(set).sort()]
  }, [])

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesQuery =
        query === '' ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.tagline.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      const matchesStatus = status === 'all' || p.status === status
      const matchesTag = tag === 'all' || p.tags.includes(tag)
      return matchesQuery && matchesStatus && matchesTag
    })
  }, [query, status, tag])

  return (
    <div className="min-h-screen bg-terminal-bg grid-bg pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Back nav */}
        <div className="mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200"
          >
            <ArrowLeft size={13} />
            cd ~/home
          </Link>
        </div>

        {/* Page header */}
        <div className="mb-12">
          <SectionLabel>All Projects</SectionLabel>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-terminal-text mb-4">
            Things I've{' '}
            <span className="text-terminal-green glow-text">built.</span>
          </h1>
          <p className="text-terminal-text-dim max-w-xl leading-relaxed">
            A complete catalogue of open-source tools, infrastructure projects, and developer-facing
            applications — from idea to production.
          </p>
          <div className="mt-4 font-mono text-xs text-terminal-muted">
            <span className="text-terminal-green">{filtered.length}</span>
            {' '}/ {projects.length} projects
          </div>
        </div>

        <Divider className="mb-8" />

        {/* Filters bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal-muted pointer-events-none" />
            <input
              type="text"
              placeholder="Search projects..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-terminal-card border border-terminal-border rounded pl-8 pr-4 py-2.5 font-mono text-xs text-terminal-text placeholder:text-terminal-muted/60 focus:outline-none focus:border-terminal-green/50 transition-colors duration-200"
            />
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1 flex-wrap">
            <SlidersHorizontal size={12} className="text-terminal-muted mr-1" />
            {ALL_STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`font-mono text-[0.68rem] px-3 py-1.5 border rounded-sm tracking-wide transition-all duration-150 ${
                  status === s
                    ? 'border-terminal-green/50 text-terminal-green bg-terminal-green/5'
                    : 'border-terminal-border text-terminal-muted hover:border-terminal-green/30 hover:text-terminal-text'
                }`}
              >
                {s.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Tag cloud */}
        <div className="flex flex-wrap gap-2 mb-10">
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`font-mono text-[0.65rem] px-2.5 py-1 border rounded-sm tracking-wide transition-all duration-150 ${
                tag === t
                  ? 'border-terminal-cyan/50 text-terminal-cyan bg-terminal-cyan/5'
                  : 'border-terminal-border text-terminal-muted hover:border-terminal-cyan/30 hover:text-terminal-text'
              }`}
            >
              {t === 'all' ? '# all' : `# ${t}`}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <div className="font-mono text-terminal-muted text-sm mb-2">
              <span className="text-terminal-red">error:</span> no results matched your query
            </div>
            <button
              onClick={() => { setQuery(''); setStatus('all'); setTag('all') }}
              className="font-mono text-xs text-terminal-green hover:underline mt-2"
            >
              reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
