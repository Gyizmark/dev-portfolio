import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Star,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  Terminal as TerminalIcon,
  ArrowRight,
} from 'lucide-react'
import { getProjectBySlug, projects } from '../data/projects'
import Badge from '../components/atoms/Badge'
import SectionLabel from '../components/atoms/SectionLabel'
import Divider from '../components/atoms/Divider'
import Button from '../components/atoms/Button'
import TerminalWindow from '../components/molecules/TerminalWindow'
import ScreenshotGallery from '../components/molecules/ScreenshotGallery'

const statusConfig = {
  production: { label: 'PRODUCTION', variant: 'green' },
  beta: { label: 'BETA', variant: 'amber' },
  stable: { label: 'STABLE', variant: 'cyan' },
  archived: { label: 'ARCHIVED', variant: 'default' },
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = getProjectBySlug(slug)

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!project) {
    return (
      <div className="min-h-screen bg-terminal-bg grid-bg flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="font-mono text-terminal-red text-sm">
            error: project <span className="text-terminal-amber">"{slug}"</span> not found
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-terminal-green hover:underline"
          >
            <ArrowLeft size={12} /> back to projects
          </Link>
        </div>
      </div>
    )
  }

  const { detail } = project
  const status = statusConfig[project.status] || statusConfig.stable

  // Adjacent projects for navigation
  const currentIndex = projects.findIndex((p) => p.id === project.id)
  const prevProject = projects[currentIndex - 1] ?? null
  const nextProject = projects[currentIndex + 1] ?? null

  return (
    <div className="min-h-screen bg-terminal-bg">

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-16 grid-bg overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-terminal-green/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-mono text-xs text-terminal-muted mb-8">
            <Link to="/" className="hover:text-terminal-green transition-colors duration-200">~</Link>
            <span>/</span>
            <Link to="/projects" className="hover:text-terminal-green transition-colors duration-200">projects</Link>
            <span>/</span>
            <span className="text-terminal-text">{project.id}</span>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge variant={status.variant}>{status.label}</Badge>
            <div className="flex items-center gap-1.5 text-terminal-muted">
              <Calendar size={11} />
              <span className="font-mono text-xs">{project.year}</span>
            </div>
            <div className="flex items-center gap-1.5 text-terminal-muted">
              <Star size={11} />
              <span className="font-mono text-xs">{project.stars.toLocaleString()} stars</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl md:text-6xl font-bold text-terminal-text mb-3 leading-tight">
            {project.title}
          </h1>
          <p className="font-mono text-terminal-green text-sm mb-6">{project.tagline}</p>

          {/* Metrics */}
          <div className="flex flex-wrap gap-3 mb-8">
            {project.metrics.map((m) => (
              <span
                key={m}
                className="font-mono text-xs text-terminal-cyan bg-terminal-cyan/5 border border-terminal-cyan/20 px-3 py-1.5 rounded-sm"
              >
                {m}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <Button href={project.links.github} target="_blank" variant="primary" size="md">
              <Github size={14} />
              View on GitHub
            </Button>
            {project.links.live && (
              <Button href={project.links.live} target="_blank" variant="ghost" size="md">
                <ExternalLink size={14} />
                Live Demo
              </Button>
            )}
            <Button onClick={() => navigate('/projects')} variant="ghost" size="md">
              <ArrowLeft size={14} />
              All Projects
            </Button>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── Body ── */}
      <div className="max-w-5xl mx-auto px-6 py-16 space-y-20">

        {/* Overview + Terminal window */}
        <section className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-3 space-y-5">
            <SectionLabel>Overview</SectionLabel>
            <p className="text-terminal-text leading-relaxed text-[0.95rem]">{detail.overview}</p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="default">{tag}</Badge>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <TerminalWindow title={`${project.id} — info`}>
              <div className="space-y-1 text-xs">
                <div>
                  <span className="text-terminal-green">$ </span>
                  <span className="text-terminal-muted">cat project.json</span>
                </div>
                <div className="mt-2 space-y-1">
                  <div><span className="text-terminal-cyan">title</span>: <span className="text-terminal-amber">"{project.title}"</span></div>
                  <div><span className="text-terminal-cyan">status</span>: <span className="text-terminal-green">"{project.status}"</span></div>
                  <div><span className="text-terminal-cyan">year</span>: <span className="text-terminal-amber">{project.year}</span></div>
                  <div><span className="text-terminal-cyan">stars</span>: <span className="text-terminal-amber">{project.stars}</span></div>
                  <div>
                    <span className="text-terminal-cyan">tags</span>:{' '}
                    <span className="text-terminal-text">[</span>
                    <div className="pl-4">
                      {project.tags.map((t, i) => (
                        <div key={t}>
                          <span className="text-terminal-amber">"{t}"</span>
                          {i < project.tags.length - 1 && ','}
                        </div>
                      ))}
                    </div>
                    <span className="text-terminal-text">]</span>
                  </div>
                  <div><span className="text-terminal-cyan">github</span>: <span className="text-terminal-green">"{project.links.github}"</span></div>
                </div>
              </div>
            </TerminalWindow>
          </div>
        </section>

        <Divider />

        {/* Problem */}
        <section>
          <SectionLabel prefix="01">Problem</SectionLabel>
          <div className="bg-terminal-card border border-terminal-border rounded-lg p-6 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-terminal-amber/60 rounded-l-lg" />
            <div className="flex gap-4">
              <AlertTriangle size={18} className="text-terminal-amber shrink-0 mt-0.5" />
              <p className="text-terminal-text leading-relaxed text-[0.95rem]">{detail.problem}</p>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section>
          <SectionLabel prefix="02">Key Features</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {detail.features.map((feature, i) => (
              <div
                key={i}
                className="flex gap-3 bg-terminal-card border border-terminal-border rounded-lg p-4 hover:border-terminal-green/25 transition-colors duration-200"
              >
                <CheckCircle2 size={15} className="text-terminal-green shrink-0 mt-0.5" />
                <span className="text-sm text-terminal-text leading-relaxed">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section>
          <SectionLabel prefix="03">Technology Stack</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {detail.techStack.map((cat) => (
              <div
                key={cat.category}
                className="bg-terminal-card border border-terminal-border rounded-lg p-5 hover:border-terminal-green/20 transition-colors duration-200"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Layers size={12} className="text-terminal-green" />
                  <span className="font-mono text-xs text-terminal-green tracking-widest uppercase">
                    {cat.category}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {cat.items.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="font-mono text-[0.65rem] text-terminal-green/50">›</span>
                      <span className="font-mono text-xs text-terminal-text">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Screenshots Gallery */}
        <section>
          <SectionLabel prefix="04">Screenshots</SectionLabel>
          <ScreenshotGallery screenshots={detail.screenshots} />
        </section>

        {/* Development Challenges */}
        <section>
          <SectionLabel prefix="05">Development Challenges</SectionLabel>
          <div className="space-y-4">
            {detail.challenges.map((challenge, i) => (
              <div
                key={i}
                className="bg-terminal-card border border-terminal-border rounded-lg p-6 hover:border-terminal-red/20 transition-colors duration-200"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="font-mono text-xs text-terminal-red shrink-0 mt-0.5">
                    [{String(i + 1).padStart(2, '0')}]
                  </span>
                  <h3 className="font-display font-semibold text-terminal-text">{challenge.title}</h3>
                </div>
                <p className="text-sm text-terminal-text-dim leading-relaxed pl-7">{challenge.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Lessons Learned */}
        <section>
          <SectionLabel prefix="06">Lessons Learned</SectionLabel>
          <TerminalWindow title="lessons.md">
            <div className="space-y-3">
              {detail.lessons.map((lesson, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-terminal-green shrink-0">
                    <Lightbulb size={13} className="mt-0.5" />
                  </span>
                  <p className="text-xs text-terminal-text leading-relaxed">{lesson}</p>
                </div>
              ))}
            </div>
          </TerminalWindow>
        </section>

        <Divider />

        {/* CTA strip */}
        <section className="bg-terminal-card border border-terminal-border rounded-lg p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TerminalIcon size={14} className="text-terminal-green" />
              <span className="font-mono text-xs text-terminal-green tracking-widest uppercase">
                Explore the code
              </span>
            </div>
            <p className="text-terminal-text-dim text-sm max-w-md">
              All source code, architecture docs, and contribution guidelines live on GitHub.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button href={project.links.github} target="_blank" variant="primary" size="md">
              <Github size={14} />
              GitHub Repository
            </Button>
            {project.links.live && (
              <Button href={project.links.live} target="_blank" variant="ghost" size="md">
                <ExternalLink size={14} />
                Live Demo
              </Button>
            )}
          </div>
        </section>

        {/* Project navigation */}
        <nav className="grid grid-cols-2 gap-4 pt-4">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}`}
              className="group flex flex-col gap-1 bg-terminal-card border border-terminal-border rounded-lg p-5 hover:border-terminal-green/30 transition-all duration-200"
            >
              <span className="font-mono text-xs text-terminal-muted group-hover:text-terminal-green transition-colors duration-200 flex items-center gap-1">
                <ArrowLeft size={11} /> Previous
              </span>
              <span className="font-display text-sm font-semibold text-terminal-text group-hover:text-terminal-green transition-colors duration-200">
                {prevProject.title}
              </span>
              <span className="font-mono text-xs text-terminal-muted">{prevProject.tagline}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.id}`}
              className="group flex flex-col gap-1 bg-terminal-card border border-terminal-border rounded-lg p-5 hover:border-terminal-green/30 transition-all duration-200 text-right"
            >
              <span className="font-mono text-xs text-terminal-muted group-hover:text-terminal-green transition-colors duration-200 flex items-center gap-1 justify-end">
                Next <ArrowRight size={11} />
              </span>
              <span className="font-display text-sm font-semibold text-terminal-text group-hover:text-terminal-green transition-colors duration-200">
                {nextProject.title}
              </span>
              <span className="font-mono text-xs text-terminal-muted">{nextProject.tagline}</span>
            </Link>
          ) : (
            <div />
          )}
        </nav>

        {/* Back link */}
        <div className="text-center pt-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200"
          >
            <ArrowLeft size={12} />
            Back to all projects
          </Link>
        </div>

      </div>
    </div>
  )
}
