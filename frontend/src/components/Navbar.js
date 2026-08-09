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
                  <span style={s.badge}>{pendingCount}</span>
                )}
              </button>
              <button
                style={{...s.navItem, ...(currentPage === 'analytics' ? s.activeNavItem : {})}}
                onClick={() => handleNav('analytics')}
              >
                Analytics
              </button>
              <button
                style={{...s.navItem, ...(currentPage === 'library' ? s.activeNavItem : {})}}
                onClick={() => handleNav('library')}
              >
                📂 Library
              </button>
            </>
          )}
        </nav>

        {/* Right side — theme toggle + user */}
        <div style={s.rightSide}>
          <button style={s.themeBtn} onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          {isLoggedIn ? (
            <div style={s.userSection}>
              <div style={s.avatar}>
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div style={s.userInfo}>
                <div style={s.userName}>{user?.name || 'User'}</div>
                <div style={s.userRole}>{user?.role || 'Reviewer'}</div>
              </div>
              <button style={s.logoutBtn} onClick={logout}>
                Sign out
              </button>
            </div>
          ) : (
            <button style={s.loginBtn} onClick={() => handleNav('login')}>
              Sign in
            </button>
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
    background: 'var(--bg-card)',
    borderBottom: '1px solid var(--border)',
    backdropFilter: 'blur(12px)'
  },
  navContainer: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '0 24px',
    height: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    cursor: 'pointer',
    flexShrink: 0
  },
  logoIcon: {
    width: 36,
    height: 36,
    background: 'linear-gradient(135deg, #378ADD, #1D9E75)',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff'
  },
  brandTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: '-0.3px'
  },
  brandBadge: {
    background: 'linear-gradient(135deg, #378ADD, #1D9E75)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: 800
  },
  brandTag: {
    fontSize: 10,
    color: 'var(--text-muted)',
    letterSpacing: '0.02em'
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    flex: 1,
    justifyContent: 'center'
  },
  navItem: {
    padding: '6px 14px',
    borderRadius: 8,
    border: 'none',
    background: 'transparent',
    color: 'var(--text-secondary)',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.15s',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    whiteSpace: 'nowrap'
  },
  activeNavItem: {
    background: 'var(--bg-hover)',
    color: 'var(--text-primary)'
  },
  badge: {
    background: '#E24B4A',
    color: '#fff',
    fontSize: 10,
    fontWeight: 700,
    padding: '1px 6px',
    borderRadius: 10,
    minWidth: 16,
    textAlign: 'center'
  },
  rightSide: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexShrink: 0
  },
  themeBtn: {
    width: 34,
    height: 34,
    borderRadius: 8,
    border: '1px solid var(--border)',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 8
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #378ADD, #1D9E75)',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 13,
    fontWeight: 700
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column'
  },
  userName: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text-primary)'
  },
  userRole: {
    fontSize: 10,
    color: 'var(--text-muted)'
  },
  logoutBtn: {
    padding: '5px 12px',
    borderRadius: 6,
    border: '1px solid var(--border)',
    background: 'transparent',
    color: 'var(--text-secondary)',
    fontSize: 12,
    cursor: 'pointer'
  },
  loginBtn: {
    padding: '7px 16px',
    borderRadius: 8,
    border: 'none',
    background: 'linear-gradient(135deg, #378ADD, #1D9E75)',
    color: '#fff',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer'
  }
}
