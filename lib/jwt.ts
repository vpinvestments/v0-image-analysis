import jwt from "jsonwebtoken"
import type { NextRequest } from "next/server"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export interface JWTPayload {
  userId: string
  email: string
  isAdmin?: boolean
  iat?: number
  exp?: number
}

export function signToken(payload: Omit<JWTPayload, "iat" | "exp">): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" })
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload
    return decoded
  } catch (error) {
    console.error("JWT verification failed:", error)
    return null
  }
}

export function verifyAdminToken(token: string): JWTPayload | null {
  const payload = verifyToken(token)
  if (!payload || !payload.isAdmin) {
    return null
  }
  return payload
}

export function getUserFromRequest(request: NextRequest): JWTPayload | null {
  const authHeader = request.headers.get("authorization")
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null
  }

  const token = authHeader.substring(7)
  return verifyToken(token)
}

export function getAdminFromRequest(request: NextRequest): JWTPayload | null {
  const user = getUserFromRequest(request)
  if (!user || !user.isAdmin) {
    return null
  }
  return user
}

export default {
  signToken,
  verifyToken,
  verifyAdminToken,
  getUserFromRequest,
  getAdminFromRequest,
}
