"use client"

import { createContext, useContext, useState } from "react"

type AuthState = {
  user: any
  token: string | null
  login: (cred: { email: string; password: string }) => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  const login = async (credentials) => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    })

    let data: any = {}
    try {
      if (response.headers.get("content-type")?.includes("application/json")) {
        data = await response.json()
      } else {
        data.error = await response.text()
      }
    } catch (e) {
      data.error = "Unable to parse error response"
    }

    console.log("🔐 LOGIN: Response:", {
      status: response.status,
      ok: response.ok,
      hasToken: !!data.token,
      hasUser: !!data.user,
      error: data.error,
    })

    if (response.ok && data.token && data.user) {
      setUser(data.user)
      setToken(data.token)
    } else {
      console.error(data.error || "Login failed")
    }
  }

  return <AuthContext.Provider value={{ user, token, login }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  return useContext(AuthContext)
}
