import { useState } from 'react'
import { Lock, User, CheckCircle, AlertCircle, Eye, EyeOff, Server, Wifi } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useApi } from '../../hooks/useApi'
import SectionLabel from '../../components/atoms/SectionLabel'
import Divider from '../../components/atoms/Divider'

/* ── Password change form ── */
function PasswordSection() {
  const { apiFetch } = useApi()
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [show, setShow] = useState({ current: false, next: false, confirm: false })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [message, setMessage] = useState('')

  function set(key, val) {
    setForm((f) => ({ ...f, [key]: val }))
    if (status !== 'idle') { setStatus('idle'); setMessage('') }
  }

  function validate() {
    if (!form.currentPassword) return 'Current password is required'
    if (form.newPassword.length < 8) return 'New password must be at least 8 characters'
    if (form.newPassword !== form.confirmPassword) return 'Passwords do not match'
    return null
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const err = validate()
    if (err) { setStatus('error'); setMessage(err); return }
    setStatus('loading')
    try {
      await apiFetch('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      })
      setStatus('success')
      setMessage('Password updated successfully')
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      setStatus('error')
      setMessage(err.message)
    }
  }

  const fields = [
    { key: 'currentPassword', label: 'Current password', showKey: 'current' },
    { key: 'newPassword', label: 'New password', showKey: 'next' },
    { key: 'confirmPassword', label: 'Confirm new password', showKey: 'confirm' },
  ]

  return (
    <div className="bg-terminal-card border border-terminal-border rounded-lg p-6 space-y-5">
      <div className="flex items-center gap-2">
        <Lock size={14} className="text-terminal-green" />
        <h2 className="font-mono text-xs text-terminal-green tracking-widest uppercase">Change Password</h2>
      </div>

      {status === 'success' && (
        <div className="flex items-center gap-2 bg-terminal-green/10 border border-terminal-green/30 rounded px-3 py-2">
          <CheckCircle size={13} className="text-terminal-green shrink-0" />
          <span className="font-mono text-xs text-terminal-green">{message}</span>
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-2 bg-terminal-red/10 border border-terminal-red/30 rounded px-3 py-2">
          <AlertCircle size={13} className="text-terminal-red shrink-0" />
          <span className="font-mono text-xs text-terminal-red">{message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map(({ key, label, showKey }) => (
          <div key={key} className="space-y-1.5">
            <label className="font-mono text-[0.65rem] text-terminal-muted block">
              <span className="text-terminal-green/50 mr-1">›</span> {label}
            </label>
            <div className="relative">
              <input
                type={show[showKey] ? 'text' : 'password'}
                value={form[key]}
                onChange={(e) => set(key, e.target.value)}
                placeholder="••••••••"
                className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-2 pr-9 font-mono text-xs text-terminal-text placeholder:text-terminal-muted/40 focus:outline-none focus:border-terminal-green/50 transition-colors duration-200"
              />
              <button
                type="button"
                onClick={() => setShow((s) => ({ ...s, [showKey]: !s[showKey] }))}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-terminal-muted hover:text-terminal-green transition-colors duration-150"
              >
                {show[showKey] ? <EyeOff size={12} /> : <Eye size={12} />}
              </button>
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="font-mono text-xs px-4 py-2 border border-terminal-green text-terminal-green rounded hover:bg-terminal-green hover:text-terminal-bg disabled:opacity-50 transition-all duration-200 flex items-center gap-2"
        >
          {status === 'loading' ? (
            <><span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" /> Updating…</>
          ) : (
            '$ update-password'
          )}
        </button>
      </form>
    </div>
  )
}

/* ── Account info panel ── */
function AccountSection({ admin }) {
  return (
    <div className="bg-terminal-card border border-terminal-border rounded-lg p-6 space-y-4">
      <div className="flex items-center gap-2">
        <User size={14} className="text-terminal-green" />
        <h2 className="font-mono text-xs text-terminal-green tracking-widest uppercase">Account</h2>
      </div>

      <div className="space-y-3">
        {[
          { label: 'Name', value: admin?.name ?? '—' },
          { label: 'Email', value: admin?.email ?? '—' },
          { label: 'Role', value: 'Administrator' },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between py-2 border-b border-terminal-border/50 last:border-0">
            <span className="font-mono text-xs text-terminal-muted">{label}</span>
            <span className="font-mono text-xs text-terminal-text">{value}</span>
          </div>
        ))}
      </div>

      <p className="font-mono text-[0.65rem] text-terminal-muted/60">
        To update your name or email, edit the admin record directly in MongoDB or via the seed script.
      </p>
    </div>
  )
}

/* ── System info panel ── */
function SystemSection() {
  const { apiFetch } = useApi()
  const [health, setHealth] = useState(null)
  const [checking, setChecking] = useState(false)

  async function checkHealth() {
    setChecking(true)
    try {
      const data = await apiFetch('/api/health')
      setHealth({ ok: true, timestamp: data.timestamp })
    } catch {
      setHealth({ ok: false })
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="bg-terminal-card border border-terminal-border rounded-lg p-6 space-y-4">
      <div className="flex items-center gap-2">
        <Server size={14} className="text-terminal-green" />
        <h2 className="font-mono text-xs text-terminal-green tracking-widest uppercase">System</h2>
      </div>

      <div className="space-y-3">
        {[
          { label: 'Frontend', value: 'React 18 + Vite' },
          { label: 'Backend', value: 'Node.js + Express' },
          { label: 'Database', value: 'MongoDB + Mongoose' },
          { label: 'Auth', value: 'JWT (7d expiry)' },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between py-2 border-b border-terminal-border/50 last:border-0">
            <span className="font-mono text-xs text-terminal-muted">{label}</span>
            <span className="font-mono text-xs text-terminal-text">{value}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 pt-1">
        <button
          onClick={checkHealth}
          disabled={checking}
          className="flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 border border-terminal-border text-terminal-muted rounded hover:border-terminal-green/40 hover:text-terminal-green disabled:opacity-50 transition-all duration-150"
        >
          <Wifi size={11} className={checking ? 'animate-pulse' : ''} />
          {checking ? 'Checking…' : 'Ping API'}
        </button>

        {health && (
          <span className={`font-mono text-xs flex items-center gap-1.5 ${health.ok ? 'text-terminal-green' : 'text-terminal-red'}`}>
            {health.ok ? (
              <><CheckCircle size={12} /> API reachable</>
            ) : (
              <><AlertCircle size={12} /> API unreachable</>
            )}
          </span>
        )}
      </div>
    </div>
  )
}

/* ── Page ── */
export default function AdminSettingsPage() {
  const { admin } = useAuth()

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <SectionLabel>Configuration</SectionLabel>
        <h1 className="font-display text-2xl font-bold text-terminal-text">Settings</h1>
        <p className="text-terminal-text-dim text-sm mt-1">
          Account configuration and system information.
        </p>
      </div>

      <AccountSection admin={admin} />
      <Divider />
      <PasswordSection />
      <Divider />
      <SystemSection />
    </div>
  )
}
