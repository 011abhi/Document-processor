import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedLocal = localStorage.getItem('doc_user')
    const savedSession = sessionStorage.getItem('doc_user')
    if (savedLocal) return JSON.parse(savedLocal)
    if (savedSession) return JSON.parse(savedSession)
    return null
  })

  const login = (email, password, rememberMe = false) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!email || !password) {
          reject(new Error('Please provide both email and password'))
          return
        }
        
        // Mock authentication check
        const userData = {
          email,
          name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase()),
          role: 'Lead Document Analyst',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
        }

        setUser(userData)
        if (rememberMe) {
          localStorage.setItem('doc_user', JSON.stringify(userData))
        } else {
          sessionStorage.setItem('doc_user', JSON.stringify(userData))
        }

        resolve(userData)
      }, 800)
    })
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('doc_user')
    sessionStorage.removeItem('doc_user')
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
