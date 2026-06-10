import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { Terminal, Lock, Mail, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function AdminLoginPage() {
  const { login, isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  if (isAuthenticated) return <Navigate to="/admin" replace />

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const result = await login(form.email, form.password)
    if (result.success) {
      navigate('/admin')
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="min-h-screen bg-terminal-bg grid-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Terminal size={20} className="text-terminal-green" />
          <span className="font-mono text-base text-terminal-text">
            <span className="text-terminal-green">~</span>/admin
          </span>
        </div>

        {/* Card */}
        <div className="terminal-window">
          {/* Terminal header */}
          <div className="terminal-header">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
            <span className="font-mono text-xs text-terminal-muted ml-2">
              admin@portfolio — login
            </span>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <div className="font-mono text-xs text-terminal-green mb-1">
                $ sudo authenticate --user admin
              </div>
              <p className="font-mono text-xs text-terminal-muted">
                Enter your credentials to access the dashboard.
              </p>
            </div>

            {error && (
              <div className="flex items-start gap-2 bg-terminal-red/10 border border-terminal-red/30 rounded px-3 py-2.5">
                <AlertCircle size={13} className="text-terminal-red shrink-0 mt-0.5" />
                <span className="font-mono text-xs text-terminal-red">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-terminal-muted block">
                  // email
                </label>
                <div className="relative">
                  <Mail size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal-muted pointer-events-none" />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="admin@example.com"
                    required
                    autoComplete="email"
                    className="w-full bg-terminal-bg border border-terminal-border rounded pl-8 pr-4 py-2.5 font-mono text-xs text-terminal-text placeholder:text-terminal-muted/50 focus:outline-none focus:border-terminal-green/60 transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-terminal-muted block">
                  // password
                </label>
                <div className="relative">
                  <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal-muted pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                    className="w-full bg-terminal-bg border border-terminal-border rounded pl-8 pr-10 py-2.5 font-mono text-xs text-terminal-text placeholder:text-terminal-muted/50 focus:outline-none focus:border-terminal-green/60 transition-colors duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-terminal-muted hover:text-terminal-green transition-colors duration-150"
                  >
                    {showPassword ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full font-mono text-sm py-3 border border-terminal-green text-terminal-green rounded hover:bg-terminal-green hover:text-terminal-bg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="inline-block w-3 h-3 border border-terminal-green border-t-transparent rounded-full animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  '$ authenticate'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
