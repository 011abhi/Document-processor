import React from 'react'

export function Footer({ setCurrentPage }) {
  return (
    <footer style={s.footer}>
      <div style={s.container}>
        <div style={s.topRow}>
          <div>
            <div style={s.brandTitle}>DocuMind AI</div>
            <div style={s.brandSub}>Enterprise-grade document extraction & auto-approval pipeline</div>
          </div>
          <div style={s.links}>
            <button style={s.linkBtn} onClick={() => setCurrentPage('landing')}>Home</button>
            <button style={s.linkBtn} onClick={() => setCurrentPage('workflow')}>AI Pipeline</button>
            <button style={s.linkBtn} onClick={() => setCurrentPage('analytics')}>Metrics</button>
            <a href="mailto:support@documind.ai" style={s.linkBtn}>Contact Support</a>
          </div>
        </div>
        <div style={s.divider} />
        <div style={s.bottomRow}>
          <div style={s.copyright}>
            © {new Date().getFullYear()} DocuMind AI, Inc. All rights reserved. Built with precision and intelligence.
          </div>
          <div style={s.securityNotice}>
            🔒 256-bit AES Encrypted • SOC2 Type II Certified Pipeline
          </div>
        </div>
      </div>
    </footer>
  )
}

const s = {
  footer: {
    background: 'var(--bg-card)',
    borderTop: '1px solid var(--border-color)',
    padding: '40px 0 24px 0',
    marginTop: 'auto'
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 24px'
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    marginBottom: '24px'
  },
  brandTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  brandSub: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    marginTop: '2px'
  },
  links: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center'
  },
  linkBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    textDecoration: 'none'
  },
  divider: {
    height: '1px',
    background: 'var(--border-color)',
    marginBottom: '20px'
  },
  bottomRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px'
  },
  copyright: {
    fontSize: '12px',
    color: 'var(--text-muted)'
  },
  securityNotice: {
    fontSize: '11px',
    fontWeight: '600',
    color: 'var(--text-secondary)'
  }
}
