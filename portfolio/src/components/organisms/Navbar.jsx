import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Terminal } from 'lucide-react'
import NavLink from '../molecules/NavLink'
import GlowDot from '../atoms/GlowDot'
import { profile } from '../../data/profile'
import { cn } from '../../utils/cn'

// Anchor links only apply on the homepage; /blog and /projects are router links
const homeItems = [
  { label: 'About', to: '#about' },
  { label: 'Skills', to: '#skills' },
  { label: 'Projects', to: '#projects' },
  { label: 'Connect', to: '#connect' },
  { label: 'Contact', to: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-terminal-bg/90 backdrop-blur-md border-b border-terminal-border'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <Terminal size={16} className="text-terminal-green" />
          <span className="font-mono text-sm text-terminal-text group-hover:text-terminal-green transition-colors duration-200">
            <span className="text-terminal-green">~</span>/{profile.name.toLowerCase().replace(/\s+/g, '')}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {isHome && homeItems.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}

          {/* Writing link — always visible, router-based */}
          <Link
            to="/blog"
            className={cn(
              'font-mono text-xs tracking-widest uppercase transition-colors duration-200 relative group',
              pathname.startsWith('/blog')
                ? 'text-terminal-green'
                : 'text-terminal-muted hover:text-terminal-text'
            )}
          >
            <span className="text-terminal-green/60 mr-1">{'>'}</span>
            Writing
            <span className={cn(
              'absolute -bottom-1 left-0 h-px bg-terminal-green transition-all duration-200',
              pathname.startsWith('/blog') ? 'w-full' : 'w-0 group-hover:w-full'
            )} />
          </Link>
        </div>

        {/* Available badge */}
        <div className="hidden md:flex items-center gap-2">
          <GlowDot active={profile.available} />
          <span className="font-mono text-xs text-terminal-muted">
            {profile.available ? 'Available for work' : 'Not available'}
          </span>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-terminal-muted hover:text-terminal-green transition-colors duration-200"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-terminal-surface/95 backdrop-blur-md border-b border-terminal-border">
          <div className="px-6 py-6 flex flex-col gap-6">
            {isHome && homeItems.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className={cn(
                'font-mono text-xs tracking-widest uppercase transition-colors duration-200',
                pathname.startsWith('/blog') ? 'text-terminal-green' : 'text-terminal-muted'
              )}
            >
              <span className="text-terminal-green/60 mr-1">{'>'}</span>
              Writing
            </Link>
            <div className="flex items-center gap-2 pt-2 border-t border-terminal-border">
              <GlowDot active={profile.available} />
              <span className="font-mono text-xs text-terminal-muted">
                {profile.available ? 'Available for work' : 'Not available'}
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
