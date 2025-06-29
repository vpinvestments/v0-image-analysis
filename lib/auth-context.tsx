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
  kycData?: any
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
  refreshUser: () => Promise<void>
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
      console.log("🔐 AUTH INIT: Starting authentication initialization...")

      try {
        // Only run in browser
        if (typeof window === "undefined") {
          console.log("🔐 AUTH INIT: Server-side, skipping...")
          setLoading(false)
          return
        }

        console.log("🔐 AUTH INIT: Client-side, checking localStorage...")

        const storedToken = localStorage.getItem("auth_token")
        const storedUser = localStorage.getItem("auth_user")

        console.log("🔐 AUTH INIT: Storage check:", {
          hasToken: !!storedToken,
          tokenLength: storedToken?.length || 0,
          hasUser: !!storedUser,
          userLength: storedUser?.length || 0,
        })

        if (storedToken && storedUser) {
          try {
            console.log("🔐 AUTH INIT: Parsing stored user data...")
            const userData = JSON.parse(storedUser)
            console.log("🔐 AUTH INIT: Parsed user:", {
              email: userData.email,
              id: userData.id,
              name: userData.name,
              isAdmin: userData.isAdmin,
              kycStatus: userData.kycStatus,
            })

            console.log("🔐 AUTH INIT: Verifying token with server...")
            const response = await fetch("/api/auth/verify", {
              method: "GET",
              headers: {
                Authorization: `Bearer ${storedToken}`,
                "Content-Type": "application/json",
              },
            })

            console.log("🔐 AUTH INIT: Verification response:", {
              status: response.status,
              statusText: response.statusText,
              ok: response.ok,
            })

            if (response.ok) {
              const verificationData = await response.json()
              console.log("🔐 AUTH INIT: Verification data:", {
                success: verificationData.success,
                hasUser: !!verificationData.user,
                userEmail: verificationData.user?.email,
                userIsAdmin: verificationData.user?.isAdmin,
                userKycStatus: verificationData.user?.kycStatus,
                hasKycData: !!verificationData.user?.kycData,
              })

              if (verificationData.success && verificationData.user) {
                setToken(storedToken)
                setUser(verificationData.user)

                // Update localStorage with fresh user data
                localStorage.setItem("auth_user", JSON.stringify(verificationData.user))

                console.log("🔐 AUTH INIT: ✅ Session restored successfully for:", verificationData.user.email)
              } else {
                throw new Error("Invalid verification response structure")
              }
            } else {
              const errorData = await response.json().catch(() => ({ error: "Unknown error" }))
              console.log("🔐 AUTH INIT: ❌ Verification failed:", errorData)
              throw new Error(`Verification failed: ${response.status} - ${errorData.error}`)
            }
          } catch (error) {
            console.log("🔐 AUTH INIT: ❌ Session restoration failed:", error)
            console.log("🔐 AUTH INIT: Clearing invalid session data...")

            localStorage.removeItem("auth_token")
            localStorage.removeItem("auth_user")
            setToken(null)
            setUser(null)
          }
        } else {
          console.log("🔐 AUTH INIT: No stored session found")
        }
      } catch (error) {
        console.error("🔐 AUTH INIT: ❌ Critical error:", error)

        // Clear any corrupted data
        if (typeof window !== "undefined") {
          localStorage.removeItem("auth_token")
          localStorage.removeItem("auth_user")
        }
        setToken(null)
        setUser(null)
      } finally {
        setLoading(false)
        console.log("🔐 AUTH INIT: Completed. Final state:", {
          hasUser: !!user,
          hasToken: !!token,
          loading: false,
        })
      }
    }

    initAuth()
  }, [])

  const refreshUser = async () => {
    if (!token) {
      console.log("🔐 REFRESH USER: No token available")
      return
    }

    try {
      console.log("🔐 REFRESH USER: Refreshing user data...")

      const response = await fetch("/api/auth/verify", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })

      if (response.ok) {
        const verificationData = await response.json()
        console.log("🔐 REFRESH USER: Fresh user data:", {
          email: verificationData.user?.email,
          kycStatus: verificationData.user?.kycStatus,
          hasKycData: !!verificationData.user?.kycData,
        })

        if (verificationData.success && verificationData.user) {
          setUser(verificationData.user)
          localStorage.setItem("auth_user", JSON.stringify(verificationData.user))
          console.log("🔐 REFRESH USER: ✅ User data refreshed successfully")
        }
      } else {
        console.log("🔐 REFRESH USER: ❌ Failed to refresh user data")
      }
    } catch (error) {
      console.error("🔐 REFRESH USER: ❌ Error refreshing user:", error)
    }
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    console.log("🔐 LOGIN: Attempting login for:", email)

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      console.log("🔐 LOGIN: Response status:", response.status)

      let data: any = {}
      try {
        if (response.headers.get("content-type")?.includes("application/json")) {
          data = await response.json()
        } else {
          const textResponse = await response.text()
          console.log("🔐 LOGIN: Non-JSON response:", textResponse)
          data = { error: textResponse }
        }
      } catch (parseError) {
        console.log("🔐 LOGIN: Failed to parse response:", parseError)
        data = { error: "Failed to parse server response" }
      }

      console.log("🔐 LOGIN: Response data:", {
        success: data.success,
        hasToken: !!data.token,
        hasUser: !!data.user,
        tokenLength: data.token?.length || 0,
        userEmail: data.user?.email,
        userIsAdmin: data.user?.isAdmin,
        userKycStatus: data.user?.kycStatus,
        error: data.error,
      })

      if (response.ok && data.success && data.token && data.user) {
        console.log("🔐 LOGIN: Storing session data...")

        setToken(data.token)
        setUser(data.user)

        localStorage.setItem("auth_token", data.token)
        localStorage.setItem("auth_user", JSON.stringify(data.user))

        console.log(
          "🔐 LOGIN: ✅ Login successful for:",
          data.user.email,
          "Admin:",
          data.user.isAdmin,
          "KYC:",
          data.user.kycStatus,
        )
        return true
      } else {
        console.log("🔐 LOGIN: ❌ Login failed:", data.error || "Unknown error")
        return false
      }
    } catch (error) {
      console.error("🔐 LOGIN: ❌ Login error:", error)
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
    console.log("🔐 REGISTER: Attempting registration for:", email)

    try {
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
      console.log("🔐 REGISTER: Response:", {
        status: response.status,
        hasToken: !!data.token,
        hasUser: !!data.user,
      })

      if (response.ok && data.token && data.user) {
        setToken(data.token)
        setUser(data.user)

        localStorage.setItem("auth_token", data.token)
        localStorage.setItem("auth_user", JSON.stringify(data.user))

        console.log("🔐 REGISTER: ✅ Registration successful for:", data.user.email)
        return true
      } else {
        console.log("🔐 REGISTER: ❌ Registration failed:", data.error)
        return false
      }
    } catch (error) {
      console.error("🔐 REGISTER: ❌ Registration error:", error)
      return false
    }
  }

  const logout = () => {
    console.log("🔐 LOGOUT: Logging out user:", user?.email)

    setUser(null)
    setToken(null)

    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token")
      localStorage.removeItem("auth_user")
    }

    router.push("/")
    console.log("🔐 LOGOUT: ✅ Logout complete")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        refreshUser,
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
