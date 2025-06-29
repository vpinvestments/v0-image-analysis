import jwt from "jsonwebtoken"
import { cookies } from "next/headers"
import { db } from "./database"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export interface AuthUser {
  id: string
  email: string
  name: string
  isAdmin?: boolean
  kycStatus?: string
}

export async function getUserFromSession(): Promise<AuthUser | null> {
  try {
    console.log("🔐 Auth: Getting user from session...")
    const cookieStore = cookies()
    const token = cookieStore.get("token")?.value

    if (!token) {
      console.log("🔐 Auth: No token found in cookies")
      // Check for token in Authorization header as fallback
      return null
    }

    console.log("🔐 Auth: Token found, verifying...")

    const decoded = jwt.verify(token, JWT_SECRET) as any
    console.log("🔐 Auth: Token decoded:", { id: decoded.id, email: decoded.email })

    // Get fresh user data from database
    const user = await db.getUserById(decoded.id)
    if (!user) {
      console.log("🔐 Auth: User not found in database")
      return null
    }

    console.log("🔐 Auth: ✅ User authenticated:", user.email)

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      isAdmin: user.isAdmin,
      kycStatus: user.kycStatus,
    }
  } catch (error) {
    console.error("🔐 Auth: Error getting user from session:", error)
    return null
  }
}

export function generateToken(user: AuthUser): string {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      isAdmin: user.isAdmin,
    },
    JWT_SECRET,
    { expiresIn: "7d" },
  )
}

export async function verifyToken(token: string): Promise<AuthUser | null> {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any
    const user = await db.getUserById(decoded.id)

    if (!user) {
      return null
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      isAdmin: user.isAdmin,
      kycStatus: user.kycStatus,
    }
  } catch (error) {
    console.error("Error verifying token:", error)
    return null
  }
}

export async function verifyAuth(): Promise<AuthUser | null> {
  return getUserFromSession()
}

export function destroySession() {
  const cookieStore = cookies()
  cookieStore.set({
    name: "token",
    value: "",
    path: "/",
    maxAge: 0,
  })
}
