import { Github, Linkedin, Twitter, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import Divider from '../atoms/Divider'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Writing', to: '/blog' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const handle = profile.name.toLowerCase().replace(/\s+/g, '')

  const socialLinks = [
    { icon: Github, href: profile.github, label: 'GitHub' },
    { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
    { icon: Twitter, href: profile.twitter, label: 'Twitter' },
  ]

  return (
    <footer className="border-t border-terminal-border bg-terminal-surface">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-terminal-green" />
            <span className="font-mono text-xs text-terminal-muted">
              <span className="text-terminal-green">~</span>/{handle}
            </span>
          </div>

          {/* Nav */}
          <div className="flex items-center gap-6">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="font-mono text-xs text-terminal-muted hover:text-terminal-green transition-colors duration-200"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-terminal-muted hover:text-terminal-green transition-colors duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <Divider className="my-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="font-mono text-xs text-terminal-muted/60">
            <span className="text-terminal-green/40">// </span>
            © {year} {profile.name} — Built with React, Vite &amp; Tailwind CSS
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-xs text-terminal-muted/60 hover:text-terminal-green transition-colors duration-200"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
