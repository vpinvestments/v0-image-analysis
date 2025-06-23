"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  email: string
  name: string
  firstName?: string
  lastName?: string
  investmentExperience?: string
  riskTolerance?: string
  kycStatus?: string
  createdAt?: Date
  isAdmin?: boolean
}

interface AuthContextType {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<boolean>
  register: (
    email: string,
    password: string,
    name: string,
    investmentExperience?: string,
    riskTolerance?: string,
  ) => Promise<boolean>
  logout: () => void
  loading: boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Only run in browser
        if (typeof window === "undefined") {
          setLoading(false)
          return
        }

        console.log("Auth init - starting...")

        const storedToken = localStorage.getItem("auth_token")
        const storedUser = localStorage.getItem("auth_user")

        console.log("Auth init - stored data:", {
          hasToken: !!storedToken,
          hasUser: !!storedUser,
        })

        if (storedToken && storedUser) {
          try {
            const userData = JSON.parse(storedUser)
            console.log("Auth init - parsed user data:", userData.email)

            // Verify token with GET request
            const response = await fetch("/api/auth/verify", {
              method: "GET",
              headers: {
                Authorization: `Bearer ${storedToken}`,
              },
            })

            console.log("Auth init - verification response:", response.status)

            if (response.ok) {
              const verificationData = await response.json()
              console.log("Auth init - verification success:", verificationData.success)

              if (verificationData.success && verificationData.user) {
                setToken(storedToken)
                setUser(verificationData.user)
                console.log("Auth init - restored session for:", verificationData.user.email)
              } else {
                throw new Error("Invalid verification response")
              }
            } else {
              throw new Error(`Verification failed: ${response.status}`)
            }
          } catch (error) {
            console.log("Auth init - verification failed:", error)
            // Clear invalid session
            localStorage.removeItem("auth_token")
            localStorage.removeItem("auth_user")
            setToken(null)
            setUser(null)
          }
        } else {
          console.log("Auth init - no stored session")
        }
      } catch (error) {
        console.error("Auth init - error:", error)
        // Clear any corrupted data
        if (typeof window !== "undefined") {
          localStorage.removeItem("auth_token")
          localStorage.removeItem("auth_user")
        }
        setToken(null)
        setUser(null)
      } finally {
        setLoading(false)
        console.log("Auth init - completed")
      }
    }

    initAuth()
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log("Login attempt for:", email)

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()
      console.log("Login response:", {
        status: response.status,
        hasToken: !!data.token,
        hasUser: !!data.user,
      })

      if (response.ok && data.token && data.user) {
        setToken(data.token)
        setUser(data.user)

        localStorage.setItem("auth_token", data.token)
        localStorage.setItem("auth_user", JSON.stringify(data.user))

        console.log("Login successful for:", data.user.email)
        return true
      } else {
        console.log("Login failed:", data.error)
        return false
      }
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  const register = async (
    email: string,
    password: string,
    name: string,
    investmentExperience?: string,
    riskTolerance?: string,
  ): Promise<boolean> => {
    try {
      console.log("Registration attempt for:", email)

      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          name,
          investmentExperience,
          riskTolerance,
        }),
      })

      const data = await response.json()
      console.log("Registration response:", {
        status: response.status,
        hasToken: !!data.token,
        hasUser: !!data.user,
      })

      if (response.ok && data.token && data.user) {
        setToken(data.token)
        setUser(data.user)

        localStorage.setItem("auth_token", data.token)
        localStorage.setItem("auth_user", JSON.stringify(data.user))

        console.log("Registration successful for:", data.user.email)
        return true
      } else {
        console.log("Registration failed:", data.error)
        return false
      }
    } catch (error) {
      console.error("Registration error:", error)
      return false
    }
  }

  const logout = () => {
    console.log("Logout for user:", user?.email)

    setUser(null)
    setToken(null)

    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token")
      localStorage.removeItem("auth_user")
    }

    router.push("/")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        loading,
        isLoading: loading,
      }}
    >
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
