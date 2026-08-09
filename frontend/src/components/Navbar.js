import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

export function Navbar({ currentPage, setCurrentPage, pendingCount = 0 }) {
  const { isLoggedIn, user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const handleNav = (page) => {
    setCurrentPage(page)
    if (page.startsWith('landing-')) {
      const sectionId = page.replace('landing-', '')
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header style={s.header}>
      <div style={s.navContainer}>
        {/* Brand / Logo */}
        <div style={s.brand} onClick={() => handleNav(isLoggedIn ? 'dashboard' : 'landing')}>
          <div style={s.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
              <polyline points="14 2 14 8 20 8"/>
              <path d="M12 18v-6"/>
              <path d="M9 15h6"/>
            </svg>
          </div>
          <div>
            <div style={s.brandTitle}>DocuMind <span style={s.brandBadge}>AI</span></div>
            <div style={s.brandTag}>Document Extraction Engine</div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav style={s.navLinks}>
          {!isLoggedIn ? (
            <>
              <button 
                style={{...s.navItem, ...(currentPage === 'landing' ? s.activeNavItem : {})}}
                onClick={() => handleNav('landing')}
              >
                Home
              </button>
              <button 
                style={s.navItem}
                onClick={() => handleNav('landing-features')}
              >
                Features
              </button>
              <button 
                style={s.navItem}
                onClick={() => handleNav('landing-how-it-works')}
              >
                How It Works
              </button>
              <button 
                style={{...s.navItem, ...(currentPage === 'workflow' ? s.activeNavItem : {})}}
                onClick={() => handleNav('workflow')}
              >
                AI Workflow
              </button>
            </>
          ) : (
            <>
              <button 
                style={{...s.navItem, ...(currentPage === 'dashboard' ? s.activeNavItem : {})}}
                onClick={() => handleNav('dashboard')}
              >
                Dashboard
              </button>
              <button 
                style={{...s.navItem, ...(currentPage === 'upload' ? s.activeNavItem : {})}}
                onClick={() => handleNav('upload')}
              >
                Upload Document
              </button>
              <button 
                style={{...s.navItem, ...(currentPage === 'review' ? s.activeNavItem : {})}}
                onClick={() => handleNav('review')}
              >
                Review Queue
                {pendingCount > 0 && (
                  <span style={s.pendingBadge}>{pendingCount}</span>
                )}
              </button>
              <button 
                style={{...s.navItem, ...(currentPage === 'analytics' ? s.activeNavItem : {})}}
                onClick={() => handleNav('analytics')}
              >
                Analytics
              </button>
              <button 
                style={{...s.navItem, ...(currentPage === 'workflow' ? s.activeNavItem : {})}}
                onClick={() => handleNav('workflow')}
              >
                AI Workflow
              </button>
            </>
          )}
        </nav>

        {/* Right Actions: Theme Toggle + Auth Button */}
        <div style={s.rightActions}>
          <button 
            style={s.themeToggle} 
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {!isLoggedIn ? (
            <div style={s.authButtons}>
              <button 
                style={s.loginBtn}
                onClick={() => handleNav('login')}
              >
                Login
              </button>
              <button 
                style={s.getStartedBtn}
                onClick={() => handleNav('login')}
              >
                Get Started
              </button>
            </div>
          ) : (
            <div style={s.userSection}>
              <div style={s.userMeta}>
                <span style={s.userName}>{user?.name || 'Analyst'}</span>
                <span style={s.userRole}>{user?.role || 'Admin'}</span>
              </div>
              <button 
                style={s.logoutBtn} 
                onClick={() => {
                  logout()
                  setCurrentPage('landing')
                }}
                title="Logout"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

const s = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'var(--bg-nav)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border-color)',
    height: '64px',
    display: 'flex',
    alignItems: 'center'
  },
  navContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 24px'
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    userSelect: 'none'
  },
  logoIcon: {
    width: '38px',
    height: '38px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-glow)'
  },
  brandTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    lineHeight: '1.2'
  },
  brandBadge: {
    fontSize: '11px',
    fontWeight: '800',
    background: 'var(--accent-primary)',
    color: '#ffffff',
    padding: '2px 6px',
    borderRadius: '4px',
    marginLeft: '4px'
  },
  brandTag: {
    fontSize: '10px',
    color: 'var(--text-muted)',
    fontWeight: '500'
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  navItem: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-secondary)',
    fontSize: '13px',
    fontWeight: '500',
    padding: '8px 14px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.2s ease'
  },
  activeNavItem: {
    background: 'var(--accent-light)',
    color: 'var(--accent-primary)',
    fontWeight: '600'
  },
  pendingBadge: {
    background: '#ef4444',
    color: '#ffffff',
    fontSize: '10px',
    fontWeight: '700',
    padding: '1px 6px',
    borderRadius: '10px'
  },
  rightActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  themeToggle: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '16px'
  },
  authButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  loginBtn: {
    background: 'transparent',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    fontSize: '13px',
    fontWeight: '600',
    padding: '8px 16px',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  getStartedBtn: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    border: 'none',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: '600',
    padding: '8px 18px',
    borderRadius: '8px',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-sm)'
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  userMeta: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end'
  },
  userName: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-primary)'
  },
  userRole: {
    fontSize: '10px',
    color: 'var(--text-muted)'
  },
  logoutBtn: {
    background: 'var(--danger-bg)',
    color: 'var(--danger-text)',
    border: '1px solid var(--danger-border)',
    fontSize: '12px',
    fontWeight: '600',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer'
  }
}
