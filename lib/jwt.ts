import jwt from "jsonwebtoken"
import type { NextRequest } from "next/server"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export interface JWTPayload {
  userId: string
  email: string
  name?: string
  isAdmin?: boolean
  iat?: number
  exp?: number
}

export const createToken = (payload: Omit<JWTPayload, "iat" | "exp">) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" })
}

export const verifyToken = (token: string): JWTPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch (error) {
    console.error("JWT verification error:", error)
    return null
  }
}

export const verifyAdminToken = (token: string): JWTPayload | null => {
  const payload = verifyToken(token)
  if (!payload || !payload.isAdmin) {
    return null
  }
  return payload
}

export const getUserFromRequest = async (request: NextRequest): Promise<JWTPayload | null> => {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return null
    }

    const token = authHeader.substring(7)
    return verifyToken(token)
  } catch (error) {
    console.error("Error getting user from request:", error)
    return null
  }
}

export const getAdminFromRequest = async (request: NextRequest): Promise<JWTPayload | null> => {
  const user = await getUserFromRequest(request)
  if (!user || !user.isAdmin) {
    return null
  }
  return user
}
