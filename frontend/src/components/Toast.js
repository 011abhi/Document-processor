import React from 'react'

export function Toast({ toasts, removeToast }) {
  if (!toasts || toasts.length === 0) return null

  return (
    <div style={styles.container}>
      {toasts.map(toast => (
        <div 
          key={toast.id} 
          style={{
            ...styles.toast,
            ...styles[toast.type || 'info']
          }}
          className="animate-fade-in"
        >
          <div style={styles.icon}>
            {toast.type === 'success' && '✓'}
            {toast.type === 'error' && '✕'}
            {toast.type === 'warning' && '⚠'}
            {(!toast.type || toast.type === 'info') && 'ℹ'}
          </div>
          <div style={styles.message}>{toast.message}</div>
          <button style={styles.closeBtn} onClick={() => removeToast(toast.id)}>✕</button>
        </div>
      ))}
    </div>
  )
}

const styles = {
  container: {
    position: 'fixed',
    bottom: 24,
    right: 24,
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    maxWidth: 380,
    width: '100%',
    pointerEvents: 'none'
  },
  toast: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 500,
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
    backdropFilter: 'blur(8px)',
    pointerEvents: 'auto',
    border: '1px solid transparent'
  },
  success: {
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    borderColor: 'var(--success-border)',
    borderLeft: '4px solid #22c55e'
  },
  error: {
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    borderColor: 'var(--danger-border)',
    borderLeft: '4px solid #ef4444'
  },
  info: {
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    borderColor: 'var(--border-color)',
    borderLeft: '4px solid var(--accent-primary)'
  },
  warning: {
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    borderColor: 'var(--warning-border)',
    borderLeft: '4px solid #eab308'
  },
  icon: {
    marginRight: 10,
    fontWeight: 'bold',
    fontSize: 14
  },
  message: {
    flex: 1
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    padding: 4,
    fontSize: 12,
    marginLeft: 8
  }
}
