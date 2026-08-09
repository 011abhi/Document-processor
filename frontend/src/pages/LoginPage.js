import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export function LoginPage({ onSuccess }) {
  const { login } = useAuth()
  const [email, setEmail] = useState('analyst@documind.ai')
  const [password, setPassword] = useState('demo123')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Client side empty field validation
    if (!email.trim() || !password.trim()) {
      setError('Please fill in both email and password fields.')
      return
    }

    setLoading(true)
    try {
      await login(email, password, rememberMe)
      if (onSuccess) onSuccess()
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please check email/password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={s.page}>
      <div style={s.gradientBg} />
      <div style={s.cardContainer} className="glass-card animate-fade-in">
        {/* Company Logo */}
        <div style={s.logoHeader}>
          <div style={s.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
              <polyline points="14 2 14 8 20 8"/>
              <path d="M12 18v-6"/>
              <path d="M9 15h6"/>
            </svg>
          </div>
          <h2 style={s.brandTitle}>DocuMind AI</h2>
          <p style={s.brandSub}>Sign in to access your document pipeline</p>
        </div>

        {/* Error message */}
        {error && (
          <div style={s.errorBox} className="badge-danger">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.fieldGroup}>
            <label style={s.label}>Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              style={s.input}
              disabled={loading}
            />
          </div>

          <div style={s.fieldGroup}>
            <label style={s.label}>Password</label>
            <div style={s.passwordWrapper}>
              <input 
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={s.input}
                disabled={loading}
              />
              <button 
                type="button" 
                style={s.showToggle}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div style={s.optionsRow}>
            <label style={s.checkboxLabel}>
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={s.checkbox}
              />
              Remember Me
            </label>
            <span style={s.demoHint}>Demo Mode Active</span>
          </div>

          <button 
            type="submit" 
            style={{
              ...s.submitBtn,
              opacity: loading ? 0.7 : 1
            }}
            disabled={loading}
          >
            {loading ? (
              <span style={s.loadingFlex}>
                <span className="animate-spin" style={s.spinner}>⚙</span>
                Authenticating...
              </span>
            ) : (
              'Sign In →'
            )}
          </button>
        </form>

        <div style={s.cardFooter}>
          Need access? Demo credentials populated by default.
        </div>
      </div>
    </div>
  )
}

const s = {
  page: {
    minHeight: 'calc(100vh - 64px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    padding: '24px',
    overflow: 'hidden'
  },
  gradientBg: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(circle at 50% 30%, rgba(59, 130, 246, 0.15), transparent 70%)',
    zIndex: 0
  },
  cardContainer: {
    width: '100%',
    maxWidth: '420px',
    padding: '36px',
    position: 'relative',
    zIndex: 1,
    boxShadow: 'var(--shadow-lg)'
  },
  logoHeader: {
    textAlign: 'center',
    marginBottom: '28px'
  },
  logoIcon: {
    width: '52px',
    height: '52px',
    borderRadius: '14px',
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 14px auto',
    boxShadow: 'var(--shadow-glow)'
  },
  brandTitle: {
    fontSize: '22px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: '4px'
  },
  brandSub: {
    fontSize: '13px',
    color: 'var(--text-muted)'
  },
  errorBox: {
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '12px',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-secondary)'
  },
  input: {
    width: '100%',
    padding: '11px 14px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-main)',
    color: 'var(--text-primary)',
    fontSize: '14px',
    outline: 'none'
  },
  passwordWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  },
  showToggle: {
    position: 'absolute',
    right: '12px',
    background: 'none',
    border: 'none',
    color: 'var(--accent-primary)',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  optionsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '12px'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'var(--text-secondary)',
    cursor: 'pointer'
  },
  checkbox: {
    cursor: 'pointer',
    accentColor: 'var(--accent-primary)'
  },
  demoHint: {
    color: 'var(--text-muted)',
    fontSize: '11px'
  },
  submitBtn: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: 'none',
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '6px',
    boxShadow: 'var(--shadow-glow)'
  },
  loadingFlex: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  spinner: {
    display: 'inline-block',
    fontSize: '14px'
  },
  cardFooter: {
    marginTop: '24px',
    textAlign: 'center',
    fontSize: '11px',
    color: 'var(--text-muted)'
  }
}
