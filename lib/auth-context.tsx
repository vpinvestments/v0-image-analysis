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
        // Check if we're in the browser
        if (typeof window === "undefined") {
          setLoading(false)
          return
        }

        const storedToken = localStorage.getItem("auth_token")
        const storedUser = localStorage.getItem("auth_user")

        console.log("Auth init - stored token:", storedToken ? "Present" : "Missing")
        console.log("Auth init - stored user:", storedUser ? "Present" : "Missing")

        if (storedToken && storedUser) {
          try {
            const userData = JSON.parse(storedUser)

            // Verify token is still valid
            const response = await fetch("/api/auth/verify", {
              headers: {
                Authorization: `Bearer ${storedToken}`,
              },
            })

            console.log("Token verification response:", response.status)

            if (response.ok) {
              const verificationData = await response.json()
              console.log("Token verification data:", verificationData)

              setToken(storedToken)
              setUser(userData)
              console.log("Auth restored for user:", userData.email)
            } else {
              // Token invalid, clear storage
              console.log("Token invalid, clearing storage")
              localStorage.removeItem("auth_token")
              localStorage.removeItem("auth_user")
              setToken(null)
              setUser(null)
            }
          } catch (parseError) {
            console.error("Error parsing stored user data:", parseError)
            localStorage.removeItem("auth_token")
            localStorage.removeItem("auth_user")
            setToken(null)
            setUser(null)
          }
        }
      } catch (error) {
        console.error("Auth initialization error:", error)
        localStorage.removeItem("auth_token")
        localStorage.removeItem("auth_user")
        setToken(null)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log("Attempting login for:", email)

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()
      console.log("Login response:", { status: response.status, hasToken: !!data.token, hasUser: !!data.user })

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
      console.log("Attempting registration for:", email)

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
      console.log("Registration response:", { status: response.status, hasToken: !!data.token, hasUser: !!data.user })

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
    console.log("Logging out user:", user?.email)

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
