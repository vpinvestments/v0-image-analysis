import jwt from "jsonwebtoken"
import { randomUUID } from "crypto"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface JWTPayload {
  id: string
  email: string
  name?: string
  isAdmin?: boolean
  iat?: number
  exp?: number
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

export function createToken(payload: Omit<JWTPayload, "iat" | "exp">, expiresIn: string | number = "7d"): string {
  return jwt.sign({ jti: randomUUID(), ...payload }, JWT_SECRET, { expiresIn })
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch (error) {
    console.error("JWT verification failed:", error)
    return null
  }
}

export function verifyAdminToken(token: string): JWTPayload | null {
  const payload = verifyToken(token)
  if (!payload?.isAdmin) return null
  return payload
}

/* Convenience wrappers kept for backwards compatibility */
export const signToken = createToken
export const extractTokenFromRequest = (request: Request): string | null => {
  const auth = request.headers.get("authorization")
  return auth?.startsWith("Bearer ") ? auth.slice(7) : null
}

/* ------------------------------------------------------------------ */
/*  Request helper exported for convenience                            */
/* ------------------------------------------------------------------ */

export function getUserFromRequest(request: Request): JWTPayload | null {
  const token = extractTokenFromRequest(request)
  return token ? verifyToken(token) : null
}
