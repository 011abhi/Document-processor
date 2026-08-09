import React, { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Toast } from './components/Toast'

import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { UploadPage } from './pages/UploadPage'
import { ReviewQueuePage } from './pages/ReviewQueuePage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { WorkflowPage } from './pages/WorkflowPage'

import './App.css'
import Library from './Library'

function MainContent() {
  const { isLoggedIn } = useAuth()
  const [currentPage, setCurrentPage] = useState('landing')
  const [pendingCount, setPendingCount] = useState(3)
  const [toasts, setToasts] = useState([])

  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])

    setTimeout(() => {
      removeToast(id)
    }, 3500)
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  // Route protection gate
  const renderPage = () => {
    // If not logged in and requesting protected app pages, redirect to login
    if (!isLoggedIn && ['dashboard', 'upload', 'review', 'analytics'].includes(currentPage)) {
      return <LoginPage onSuccess={() => {
        setCurrentPage('dashboard')
        addToast('Welcome back! Signed in successfully.', 'success')
      }} />
    }

    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage 
            onGetStarted={() => setCurrentPage(isLoggedIn ? 'dashboard' : 'login')}
            onNavigate={(page) => setCurrentPage(page)}
          />
        )
      case 'login':
        return (
          <LoginPage 
            onSuccess={() => {
              setCurrentPage('dashboard')
              addToast('Signed in successfully!', 'success')
            }}
          />
        )
      case 'dashboard':
        return (
          <DashboardPage 
            onNavigate={(page) => setCurrentPage(page)}
            addToast={addToast}
          />
        )
      case 'upload':
        return <UploadPage addToast={addToast} />
      case 'review':
        return (
          <ReviewQueuePage 
            addToast={addToast}
            setPendingCountExternal={setPendingCount}
          />
        )
      case 'analytics':
        return <AnalyticsPage addToast={addToast} />
      case 'library':
        return <Library />
      case 'workflow':
        return <WorkflowPage />
      default:
        return (
          <LandingPage 
            onGetStarted={() => setCurrentPage(isLoggedIn ? 'dashboard' : 'login')}
            onNavigate={(page) => setCurrentPage(page)}
          />
        )
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-main)' }}>
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        pendingCount={pendingCount}
      />

      <main style={{ flex: 1 }}>
        {renderPage()}
      </main>

      <Footer setCurrentPage={setCurrentPage} />
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MainContent />
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
