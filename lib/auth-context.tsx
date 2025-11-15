'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'manager' | 'staff'
  avatar?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('stadium_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Failed to load user from storage')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate API call - replace with real auth
    if (!email || !password) throw new Error('Email and password required')
    
    const mockUser: User = {
      id: Math.random().toString(),
      email,
      name: email.split('@')[0],
      role: email === 'admin@stadium.com' ? 'admin' : 'manager',
      avatar: undefined
    }
    
    setUser(mockUser)
    localStorage.setItem('stadium_user', JSON.stringify(mockUser))
  }

  const register = async (email: string, password: string, name: string) => {
    if (!email || !password || !name) throw new Error('All fields required')
    
    const newUser: User = {
      id: Math.random().toString(),
      email,
      name,
      role: 'staff',
      avatar: undefined
    }
    
    setUser(newUser)
    localStorage.setItem('stadium_user', JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('stadium_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
