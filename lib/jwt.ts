/**
 * Tiny, demo-only JWT helpers.
 * In production use a real library (e.g. jose or jsonwebtoken)
 * and keep the secret on the server.
 */
import { randomUUID } from "crypto"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

/* ------------------------------------------------------------------ */
/*  Safer base64-URL helpers                                           */
/*  (no reliance on the “base64url” codec that isn’t present on all   */
/*   Node versions used by Vercel functions)                          */
/* ------------------------------------------------------------------ */

/**
 * Convert a UTF-8 string to base64-URL (RFC 4648 §5).
 *  - Replaces   + → -   and   / → _
 *  - Strips off any = padding
 */
function b64urlEncode(input: string): string {
  return Buffer.from(input, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
}

/**
 * Convert a base64-URL string back to UTF-8.
 *  - Restores   - → +   and   _ → /
 *  - Adds padding = as needed
 */
function b64urlDecode(input: string): string {
  let base64 = input.replace(/-/g, "+").replace(/_/g, "/")
  while (base64.length % 4) base64 += "=" // pad
  return Buffer.from(base64, "base64").toString("utf8")
}

export interface JWTPayload {
  id: string
  email: string
  name: string
  isAdmin?: boolean
}

/**
 * Create a signed token that expires in 7 days.
 */
export function createToken(payload: JWTPayload): string {
  const header = { alg: "HS256", typ: "JWT" }
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7 // 7 days

  const body = { ...payload, jti: randomUUID(), exp }

  const unsigned = `${b64urlEncode(JSON.stringify(header))}.${b64urlEncode(JSON.stringify(body))}`

  // 👇  DO NOT use this in real code – just for the demo
  const signature = b64urlEncode(`${unsigned}.${JWT_SECRET}`)

  return `${unsigned}.${signature}`
}

/**
 * Verify token and return payload or null.
 */
export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload
    return decoded
  } catch (error) {
    console.error("JWT verification failed:", error)
    return null
  }
}

/**
 * Convenience alias to stay compatible with old imports.
 */
export const verifyJWT = verifyToken

/**
 * Admin-only verification.
 */
export function verifyAdminToken(token: string): JWTPayload | null {
  const payload = verifyToken(token)
  if (!payload || !payload.isAdmin) return null
  return payload
}
