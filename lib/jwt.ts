import jwt from "jsonwebtoken"
import { randomUUID } from "crypto"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export interface JWTPayload {
  userId: string
  email: string
  isAdmin?: boolean
  iat?: number
  exp?: number
}

export function createToken(payload: { userId: string; email: string; isAdmin?: boolean }): string {
  try {
    const tokenPayload = {
      userId: payload.userId,
      email: payload.email,
      isAdmin: payload.isAdmin || false,
      jti: randomUUID(),
    }

    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: "7d" })
    console.log("🔐 JWT: Token created for user:", payload.email)
    return token
  } catch (error) {
    console.error("🔐 JWT: Error creating token:", error)
    throw error
  }
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload
    console.log("🔐 JWT: Token verified for user:", decoded.email)
    return decoded
  } catch (error) {
    console.error("🔐 JWT: Token verification failed:", error)
    return null
  }
}

export function verifyAdminToken(token: string): JWTPayload | null {
  const payload = verifyToken(token)
  if (!payload || !payload.isAdmin) {
    console.log("🔐 JWT: Admin verification failed")
    return null
  }
  console.log("🔐 JWT: Admin token verified for:", payload.email)
  return payload
}

export function getUserFromRequest(request: Request): JWTPayload | null {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("🔐 JWT: No valid authorization header")
      return null
    }

    const token = authHeader.substring(7)
    return verifyToken(token)
  } catch (error) {
    console.error("🔐 JWT: Error getting user from request:", error)
    return null
  }
}

// Backwards compatibility
export const signToken = createToken
