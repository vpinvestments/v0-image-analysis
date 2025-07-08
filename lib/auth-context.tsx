"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

// Add this at the top of the file after the imports
const MOCK_USER_DATA = {
  id: "demo-user-123",
  email: "demo@vpinvestments.com",
  firstName: "Demo",
  lastName: "User",
  phone: "+1 555 123 4567",
  company: "VP Investments",
  avatar: "/placeholder.svg?height=80&width=80",
  timezone: "America/New_York",
  emailVerified: true,
  lastLogin: new Date().toISOString(),
  joinDate: "March 2024",
  plan: "Professional",
  subscriptionStatus: "active",
  subscriptionEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  apiCalls: 4521,
  apiLimit: 10000,
  unreadNotifications: 3,
}

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  company?: string
  avatar?: string
  timezone?: string
  emailVerified: boolean
  lastLogin: string
  joinDate: string
  plan: string
  subscriptionStatus: string
  subscriptionEnd: string
  apiCalls: number
  apiLimit: number
  unreadNotifications: number
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

interface RegisterData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  company?: string
  password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Update the checkAuth function to check for mock user first:
  const checkAuth = async () => {
    try {
      // Check for mock user first (for demo purposes)
      const mockUser = localStorage.getItem("mockUser")
      if (mockUser) {
        setUser(JSON.parse(mockUser))
        setLoading(false)
        return
      }

      const response = await fetch("/api/auth/me")
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error("Auth check failed:", error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (response.ok) {
        await checkAuth() // Refresh user data
        return { success: true }
      } else {
        return { success: false, error: data.error }
      }
    } catch (error) {
      return { success: false, error: "Network error. Please try again." }
    }
  }

  const register = async (registerData: RegisterData) => {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registerData),
      })

      const data = await response.json()

      if (response.ok) {
        await checkAuth() // Refresh user data
        return { success: true }
      } else {
        return { success: false, error: data.error }
      }
    } catch (error) {
      return { success: false, error: "Network error. Please try again." }
    }
  }

  // Update the logout function to clear mock user:
  const logout = async () => {
    try {
      // Clear mock user
      localStorage.removeItem("mockUser")

      await fetch("/api/auth/logout", { method: "POST" })
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      setUser(null)
    }
  }

  const refreshUser = async () => {
    await checkAuth()
  }

  useEffect(() => {
    checkAuth()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
