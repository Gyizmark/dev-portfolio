import { useState } from 'react'
import { Send, CheckCircle, AlertCircle, Loader } from 'lucide-react'

const INITIAL = { name: '', email: '', subject: '', message: '' }

const FIELD_RULES = {
  name: (v) => (!v.trim() ? 'Name is required' : v.length > 100 ? 'Max 100 characters' : ''),
  email: (v) =>
    !v.trim()
      ? 'Email is required'
      : !/^\S+@\S+\.\S+$/.test(v)
      ? 'Enter a valid email address'
      : '',
  subject: (v) =>
    !v.trim() ? 'Subject is required' : v.length > 200 ? 'Max 200 characters' : '',
  message: (v) =>
    !v.trim()
      ? 'Message is required'
      : v.trim().length < 10
      ? 'Minimum 10 characters'
      : v.length > 5000
      ? 'Max 5000 characters'
      : '',
}

function validate(form) {
  const errors = {}
  for (const [key, rule] of Object.entries(FIELD_RULES)) {
    const msg = rule(form[key])
    if (msg) errors[key] = msg
  }
  return errors
}

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [serverError, setServerError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Live validation once a field has been touched
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: FIELD_RULES[name](value) }))
    }
  }

  function handleBlur(e) {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: FIELD_RULES[name](form[name]) }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    // Touch all fields and validate
    const allTouched = Object.fromEntries(Object.keys(INITIAL).map((k) => [k, true]))
    setTouched(allTouched)
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.values(validationErrors).some(Boolean)) return

    setStatus('loading')
    setServerError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        // Server-side validation errors
        if (data.errors?.length) {
          const fieldErrors = {}
          data.errors.forEach(({ field, message }) => {
            fieldErrors[field] = message
          })
          setErrors(fieldErrors)
          setStatus('idle')
          return
        }
        throw new Error(data.message ?? 'Submission failed')
      }

      setStatus('success')
      setForm(INITIAL)
      setTouched({})
      setErrors({})
    } catch (err) {
      setServerError(err.message)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-terminal-card border border-terminal-green/30 rounded-lg p-8 text-center space-y-4">
        <CheckCircle size={32} className="mx-auto text-terminal-green" />
        <div className="font-display text-xl font-semibold text-terminal-text">
          Message sent!
        </div>
        <p className="font-mono text-xs text-terminal-muted max-w-xs mx-auto">
          Your message has been received. I typically respond within 24–48 hours.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="font-mono text-xs text-terminal-green border border-terminal-green/40 px-4 py-2 rounded hover:bg-terminal-green/10 transition-colors duration-150 mt-2"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Server error */}
      {status === 'error' && serverError && (
        <div className="flex items-start gap-2 bg-terminal-red/10 border border-terminal-red/30 rounded px-4 py-3">
          <AlertCircle size={14} className="text-terminal-red shrink-0 mt-0.5" />
          <span className="font-mono text-xs text-terminal-red">{serverError}</span>
        </div>
      )}

      {/* Name + Email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field
          name="name"
          label="Name"
          placeholder="Your Name"
          value={form.name}
          error={touched.name ? errors.name : ''}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <Field
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          error={touched.email ? errors.email : ''}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </div>

      {/* Subject */}
      <Field
        name="subject"
        label="Subject"
        placeholder="Project inquiry / consulting / just saying hi"
        value={form.subject}
        error={touched.subject ? errors.subject : ''}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      {/* Message */}
      <div className="space-y-1.5">
        <label className="font-mono text-xs text-terminal-muted block">
          <span className="text-terminal-green/60 mr-1">›</span> message
          <span className="text-terminal-red ml-0.5">*</span>
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          onBlur={handleBlur}
          rows={6}
          placeholder="Tell me about your project, idea, or question..."
          className={`w-full bg-terminal-bg border rounded px-4 py-3 font-mono text-xs text-terminal-text placeholder:text-terminal-muted/50 focus:outline-none transition-colors duration-200 resize-none ${
            touched.message && errors.message
              ? 'border-terminal-red/60 focus:border-terminal-red'
              : 'border-terminal-border focus:border-terminal-green/60'
          }`}
        />
        <div className="flex items-center justify-between">
          {touched.message && errors.message ? (
            <span className="font-mono text-[0.65rem] text-terminal-red">{errors.message}</span>
          ) : (
            <span />
          )}
          <span className="font-mono text-[0.65rem] text-terminal-muted">
            {form.message.length}/5000
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="flex items-center gap-2 font-mono text-sm px-6 py-3 border border-terminal-green text-terminal-green rounded hover:bg-terminal-green hover:text-terminal-bg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <Loader size={14} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={14} />
            Send message
          </>
        )}
      </button>
    </form>
  )
}

/* ── Internal Field atom ── */
function Field({ name, label, type = 'text', placeholder, value, error, onChange, onBlur }) {
  return (
    <div className="space-y-1.5">
      <label className="font-mono text-xs text-terminal-muted block">
        <span className="text-terminal-green/60 mr-1">›</span> {label}
        <span className="text-terminal-red ml-0.5">*</span>
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`w-full bg-terminal-bg border rounded px-4 py-2.5 font-mono text-xs text-terminal-text placeholder:text-terminal-muted/50 focus:outline-none transition-colors duration-200 ${
          error
            ? 'border-terminal-red/60 focus:border-terminal-red'
            : 'border-terminal-border focus:border-terminal-green/60'
        }`}
      />
      {error && (
        <span className="font-mono text-[0.65rem] text-terminal-red block">{error}</span>
      )}
    </div>
  )
}
