import { Link } from 'react-router-dom'
import {
  ArrowRight, Github, Linkedin, Twitter, Mail,
  ChevronDown,
} from 'lucide-react'
import { profile } from '../data/profile'
import { featuredProjects } from '../data/projects'
import { skillCategories } from '../data/skills'
import { useTypewriter } from '../hooks/useTypewriter'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import SectionLabel from '../components/atoms/SectionLabel'
import Badge from '../components/atoms/Badge'
import Button from '../components/atoms/Button'
import GlowDot from '../components/atoms/GlowDot'
import Divider from '../components/atoms/Divider'
import ProjectCard from '../components/molecules/ProjectCard'
import SkillBar from '../components/molecules/SkillBar'
import StatCard from '../components/molecules/StatCard'
import ExperienceItem from '../components/molecules/ExperienceItem'
import TerminalWindow from '../components/molecules/TerminalWindow'
import ContactForm from '../components/molecules/ContactForm'
import ConnectSection, { FloatingConnectButton } from '../components/organisms/ConnectSection'

/* ── Hero ──────────────────────────────────────── */
function HeroSection() {
  const typed = useTypewriter(
    ['Full-Stack Developer.', 'React Enthusiast.', 'CS Student.', 'Lifelong Learner.'],
    75,
    2200
  )

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-terminal-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <GlowDot />
              <span className="font-mono text-xs text-terminal-muted tracking-widest uppercase">
                Available for new projects
              </span>
            </div>

            <div className="font-mono text-sm text-terminal-green mb-4">
              Hello, World! — I'm
            </div>

            <h1 className="font-display text-5xl md:text-6xl xl:text-7xl font-bold text-terminal-text leading-tight mb-4">
              {profile.name}
            </h1>

            <div className="h-10 flex items-center mb-6">
              <span className="font-display text-2xl md:text-3xl text-terminal-green font-medium">
                {typed}
                <span className="cursor" />
              </span>
            </div>

            <p className="text-terminal-text-dim leading-relaxed max-w-lg mb-8 text-[0.95rem]">
              {profile.tagline}
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Button href="#projects">
                View Projects <ArrowRight size={14} />
              </Button>
              <Button variant="ghost" href={`mailto:${profile.email}`}>
                <Mail size={14} /> Get in touch
              </Button>
            </div>

            <div className="flex items-center gap-5">
              {[
                { icon: Github, href: profile.github, label: 'GitHub' },
                { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
                { icon: Twitter, href: profile.twitter, label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-terminal-muted hover:text-terminal-green transition-colors duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
              <span className="text-terminal-border ml-1">|</span>
              <span className="font-mono text-xs text-terminal-muted">{profile.location}</span>
            </div>
          </div>

          {/* Right — terminal card */}
          <div className="hidden lg:block">
            <TerminalWindow title={`${profile.name.split(" ")[0].toLowerCase()}@portfolio — ~/portfolio`}>
              <div className="space-y-1 text-xs">
                <Line prompt="whoami" />
                <Out text={`${profile.name} — ${profile.title}`} color="text-terminal-green" />
                <Line prompt="cat ./skills.txt" />
                <Out text="HTML · CSS · JavaScript · React · Tailwind · Node.js" />
                <Line prompt="ls ./projects/" />
                <Out text="taskflow/  weathernow/  devblog/" />
                <Line prompt="git log --oneline -3" />
                {['feat: add mobile responsive layout', 'fix: localStorage sync bug', 'style: improve dark mode contrast'].map((msg, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-terminal-amber">{['3f2a1b4', 'c8d9e0f', 'a1b2c3d'][i]}</span>
                    <span className="text-terminal-text">{msg}</span>
                  </div>
                ))}
                <Line prompt="echo $STATUS" />
                <Out text="✓ open to internships & junior roles" color="text-terminal-green" />
                <div className="flex items-center gap-1 pt-1">
                  <span className="text-terminal-green">❯</span>
                  <span className="cursor" />
                </div>
              </div>
            </TerminalWindow>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-mono text-xs text-terminal-muted/50">scroll</span>
          <ChevronDown size={14} className="text-terminal-muted/50" />
        </div>
      </div>
    </section>
  )
}

function Line({ prompt }) {
  return (
    <div className="flex gap-1">
      <span className="text-terminal-green">❯</span>
      <span className="text-terminal-cyan">{prompt}</span>
    </div>
  )
}
function Out({ text, color = 'text-terminal-text' }) {
  return <div className={`pl-4 ${color}`}>{text}</div>
}

/* ── About ─────────────────────────────────────── */
function AboutSection() {
  const [ref, isVisible] = useIntersectionObserver()

  return (
    <section id="about" className="py-24 bg-terminal-surface">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>About Me</SectionLabel>
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-14 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Bio */}
          <div className="space-y-5">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-terminal-text">
              Building things that{' '}
              <span className="text-terminal-green">actually matter.</span>
            </h2>
            {profile.bio.map((p, i) => (
              <p key={i} className="text-terminal-text-dim leading-relaxed">
                {p}
              </p>
            ))}
            <div className="pt-2">
              <Button href={`mailto:${profile.email}`} variant="ghost" size="sm">
                <Mail size={13} /> {profile.email}
              </Button>
            </div>
          </div>

          {/* Experience + stats */}
          <div className="space-y-8">
            <div>
              <h3 className="font-mono text-xs text-terminal-green tracking-widest uppercase mb-5">
                // Experience
              </h3>
              {profile.experience.map((exp, i) => (
                <ExperienceItem
                  key={exp.company}
                  {...exp}
                  isLast={i === profile.experience.length - 1}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-terminal-border">
              {profile.stats.map((s) => (
                <StatCard key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Skills ────────────────────────────────────── */
function SkillsSection() {
  const [ref, isVisible] = useIntersectionObserver()

  return (
    <section id="skills" className="py-24 bg-terminal-bg">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Skills</SectionLabel>
        <div className="mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-terminal-text">
            The <span className="text-terminal-green">stack</span> I reach for.
          </h2>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-terminal-card border border-terminal-border rounded-lg p-6 hover:border-terminal-green/20 transition-colors duration-300"
            >
              <div className="flex items-center gap-2 mb-5">
                <span
                  className={`font-mono text-xs tracking-widest uppercase ${
                    cat.color === 'green'
                      ? 'text-terminal-green'
                      : cat.color === 'cyan'
                      ? 'text-terminal-cyan'
                      : 'text-terminal-amber'
                  }`}
                >
                  // {cat.label}
                </span>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} color={cat.color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Projects ──────────────────────────────────── */
function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-terminal-surface">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Featured Projects</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-terminal-text">
            Things I've <span className="text-terminal-green">shipped.</span>
          </h2>
          <Link
            to="/projects"
            className="flex items-center gap-2 font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200"
          >
            View all projects <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Button href="/projects" variant="ghost">
            View all {6} projects <ArrowRight size={13} />
          </Button>
        </div>
      </div>
    </section>
  )
}

/* ── Contact ───────────────────────────────────── */
function ContactSection() {
  const [ref, isVisible] = useIntersectionObserver()

  return (
    <section id="contact" className="py-24 bg-terminal-bg">
      <div className="max-w-4xl mx-auto px-6">
        <SectionLabel>Contact</SectionLabel>
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Left — heading */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-terminal-text">
                Let's <span className="text-terminal-green glow-text">work together.</span>
              </h2>
              <p className="text-terminal-text-dim leading-relaxed text-sm">
                I'm a university student looking for internship and junior developer opportunities.
                If you have a project I can contribute to or just want to connect, drop me a message.
              </p>
              <div className="pt-2 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-terminal-muted">
                  <span className="text-terminal-green">✓</span> Typically respond within 24–48h
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-terminal-muted">
                  <span className="text-terminal-green">✓</span> Open to remote &amp; in-person
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-terminal-muted">
                  <span className="text-terminal-green">✓</span> Looking for internships &amp; junior roles
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Page ──────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ConnectSection />
      <ContactSection />
      <FloatingConnectButton />
    </>
  )
}
