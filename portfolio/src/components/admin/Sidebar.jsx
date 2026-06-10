import { NavLink, useNavigate } from 'react-router-dom'
import {
  Terminal,
  LayoutDashboard,
  MessageSquare,
  FolderKanban,
  FileText,
  Settings,
  LogOut,
  X,
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import GlowDot from '../atoms/GlowDot'
import { cn } from '../../utils/cn'

const navItems = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Messages', to: '/admin/messages', icon: MessageSquare },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Blog Posts', to: '/admin/blog', icon: FileText },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
]

export default function Sidebar({ mobileOpen, onClose }) {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/admin/login')
  }

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 z-30 h-screen w-64 flex flex-col bg-terminal-surface border-r border-terminal-border transition-transform duration-300',
          'lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-terminal-border shrink-0">
          <div className="flex items-center gap-2">
            <Terminal size={15} className="text-terminal-green" />
            <span className="font-mono text-sm text-terminal-text">
              <span className="text-terminal-green">~</span>/admin
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-terminal-muted hover:text-terminal-green transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Admin profile */}
        <div className="px-5 py-4 border-b border-terminal-border shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-terminal-green/10 border border-terminal-green/30 flex items-center justify-center">
              <span className="font-mono text-xs text-terminal-green">
                {admin?.name?.[0]?.toUpperCase() ?? 'A'}
              </span>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-xs text-terminal-text truncate">
                {admin?.name ?? 'Admin'}
              </div>
              <div className="font-mono text-[0.65rem] text-terminal-muted truncate">
                {admin?.email ?? ''}
              </div>
            </div>
            <GlowDot className="ml-auto shrink-0" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="font-mono text-[0.6rem] text-terminal-muted tracking-widest uppercase px-2 mb-3">
            // Navigation
          </div>
          <ul className="space-y-0.5">
            {navItems.map(({ label, to, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded text-sm font-mono transition-all duration-150 group',
                      isActive
                        ? 'bg-terminal-green/10 text-terminal-green border border-terminal-green/20'
                        : 'text-terminal-muted hover:text-terminal-text hover:bg-terminal-card border border-transparent'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={14}
                        className={isActive ? 'text-terminal-green' : 'text-terminal-muted group-hover:text-terminal-text'}
                      />
                      <span>{label}</span>
                      {isActive && (
                        <span className="ml-auto w-1 h-1 rounded-full bg-terminal-green" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-terminal-border shrink-0">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded font-mono text-sm text-terminal-muted hover:text-terminal-red hover:bg-terminal-red/5 border border-transparent hover:border-terminal-red/20 transition-all duration-150"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}
