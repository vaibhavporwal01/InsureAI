'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface AuthUser {
  userId: string
  email: string
  role: 'USER' | 'ADMIN'
  firstName?: string
  lastName?: string
}

export interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  accessToken: string | null
}

export interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  role?: 'USER' | 'ADMIN'
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [accessToken, setAccessToken] = useState<string | null>(null)

  useEffect(() => {
    // Load from localStorage on mount
    const storedToken = localStorage.getItem('accessToken')
    const storedUser = localStorage.getItem('user')
    const refreshToken = localStorage.getItem('refreshToken')

    if (storedToken && storedUser) {
      try {
        setAccessToken(storedToken)
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error('Failed to parse stored auth data')
        localStorage.removeItem('accessToken')
        localStorage.removeItem('user')
        localStorage.removeItem('refreshToken')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      // Demo login - accept demo credentials
      if ((email === 'user@example.com' && password === 'password') ||
          (email === 'admin@example.com' && password === 'password')) {
        const isAdmin = email === 'admin@example.com'
        const userData: AuthUser = {
          userId: isAdmin ? 'admin-001' : 'user-001',
          email: email,
          role: isAdmin ? 'ADMIN' : 'USER',
          firstName: isAdmin ? 'Admin' : 'John',
          lastName: isAdmin ? 'User' : 'Doe',
        }

        const token = 'demo-token-' + Math.random().toString(36).substr(2, 9)
        setAccessToken(token)
        setUser(userData)
        localStorage.setItem('accessToken', token)
        localStorage.setItem('refreshToken', 'demo-refresh')
        localStorage.setItem('user', JSON.stringify(userData))
      } else {
        throw new Error('Invalid credentials. Try user@example.com / admin@example.com with password')
      }
    } catch (error) {
      console.error('[v0] Login error:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const register = async (data: RegisterData) => {
    setLoading(true)
    try {
      // Demo registration - create user with provided data
      const userData: AuthUser = {
        userId: 'user-' + Math.random().toString(36).substr(2, 9),
        email: data.email,
        role: data.role || 'USER',
        firstName: data.firstName,
        lastName: data.lastName,
      }

      const token = 'demo-token-' + Math.random().toString(36).substr(2, 9)
      setAccessToken(token)
      setUser(userData)
      localStorage.setItem('accessToken', token)
      localStorage.setItem('refreshToken', 'demo-refresh')
      localStorage.setItem('user', JSON.stringify(userData))
    } catch (error) {
      console.error('[v0] Registration error:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setAccessToken(null)
    setUser(null)
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        accessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
