import { useState, useEffect } from 'react'
import { Github, Linkedin, Twitter, Mail, ArrowUpRight, ChevronUp } from 'lucide-react'
import { profile } from '../../data/profile'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import SectionLabel from '../atoms/SectionLabel'

const platforms = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@Gyiz',
    cta: 'Follow',
    description: 'See my code, projects, and contributions.',
    href: profile.github,
    icon: Github,
    color: 'green',
    accent: 'hover:border-terminal-green/40 hover:shadow-[0_0_20px_rgba(0,255,157,0.08)]',
    badge: 'border-terminal-green/30 text-terminal-green bg-terminal-green/5',
    ctaClass: 'border-terminal-green text-terminal-green hover:bg-terminal-green hover:text-terminal-bg',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Mark Gyizorewie',
    cta: 'Connect',
    description: 'Connect professionally and follow my journey.',
    href: profile.linkedin,
    icon: Linkedin,
    color: 'cyan',
    accent: 'hover:border-terminal-cyan/40 hover:shadow-[0_0_20px_rgba(0,212,255,0.08)]',
    badge: 'border-terminal-cyan/30 text-terminal-cyan bg-terminal-cyan/5',
    ctaClass: 'border-terminal-cyan text-terminal-cyan hover:bg-terminal-cyan hover:text-terminal-bg',
  },
  {
    id: 'twitter',
    name: 'Twitter / X',
    handle: '@markgyiz',
    cta: 'Follow',
    description: 'Thoughts on web dev, learning in public.',
    href: profile.twitter,
    icon: Twitter,
    color: 'amber',
    accent: 'hover:border-terminal-amber/40 hover:shadow-[0_0_20px_rgba(255,184,0,0.08)]',
    badge: 'border-terminal-amber/30 text-terminal-amber bg-terminal-amber/5',
    ctaClass: 'border-terminal-amber text-terminal-amber hover:bg-terminal-amber hover:text-terminal-bg',
  },
  {
    id: 'email',
    name: 'Email',
    handle: profile.email,
    cta: 'Say hello',
    description: 'For opportunities, collaborations, or a chat.',
    href: `mailto:${profile.email}`,
    icon: Mail,
    color: 'green',
    accent: 'hover:border-terminal-green/40 hover:shadow-[0_0_20px_rgba(0,255,157,0.08)]',
    badge: 'border-terminal-green/30 text-terminal-green bg-terminal-green/5',
    ctaClass: 'border-terminal-green text-terminal-green hover:bg-terminal-green hover:text-terminal-bg',
  },
]

/* ── Floating connect button — appears after scrolling past hero ── */
export function FloatingConnectButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <a
        href="#connect"
        className="flex items-center gap-2 font-mono text-xs px-4 py-2.5 bg-terminal-surface border border-terminal-green/50 text-terminal-green rounded-full shadow-green-glow hover:bg-terminal-green hover:text-terminal-bg transition-all duration-200"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terminal-green opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-terminal-green" />
        </span>
        Let's connect
      </a>
    </div>
  )
}

/* ── Individual platform card ── */
function PlatformCard({ platform, index }) {
  const [ref, isVisible] = useIntersectionObserver()
  const Icon = platform.icon

  return (
    <div
      ref={ref}
      className={`group relative bg-terminal-card border border-terminal-border rounded-lg p-6 transition-all duration-500 ${platform.accent} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Corner arrow */}
      <ArrowUpRight
        size={14}
        className="absolute top-4 right-4 text-terminal-border group-hover:text-terminal-muted transition-colors duration-200"
      />

      <div className="flex items-start gap-4">
        <div className={`p-2.5 rounded border ${platform.badge}`}>
          <Icon size={16} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-display text-sm font-semibold text-terminal-text">
              {platform.name}
            </span>
          </div>
          <div className={`font-mono text-xs mb-2 ${platform.badge.includes('green') ? 'text-terminal-green' : platform.badge.includes('cyan') ? 'text-terminal-cyan' : 'text-terminal-amber'}`}>
            {platform.handle}
          </div>
          <p className="font-mono text-xs text-terminal-muted leading-relaxed mb-4">
            {platform.description}
          </p>

          <a
            href={platform.href}
            target={platform.id !== 'email' ? '_blank' : undefined}
            rel="noreferrer"
            className={`inline-flex items-center gap-1.5 font-mono text-xs px-4 py-2 border rounded transition-all duration-200 ${platform.ctaClass}`}
          >
            {platform.cta}
            <ArrowUpRight size={11} />
          </a>
        </div>
      </div>
    </div>
  )
}

/* ── Section ── */
export default function ConnectSection() {
  const [ref, isVisible] = useIntersectionObserver()

  return (
    <section id="connect" className="py-24 bg-terminal-surface">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Connect</SectionLabel>

        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-terminal-text">
                Find me{' '}
                <span className="text-terminal-green glow-text">online.</span>
              </h2>
              <p className="text-terminal-text-dim text-sm mt-2 max-w-md">
                I'm active on GitHub and LinkedIn. Follow along, connect, or just say hi.
              </p>
            </div>

            {/* Quick social row for desktop */}
            <div className="flex items-center gap-3">
              {platforms.map(({ id, icon: Icon, href, name, badge }) => (
                <a
                  key={id}
                  href={href}
                  target={id !== 'email' ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={name}
                  className={`p-2 rounded border transition-all duration-150 ${badge} hover:scale-110`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {platforms.map((platform, i) => (
              <PlatformCard key={platform.id} platform={platform} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
