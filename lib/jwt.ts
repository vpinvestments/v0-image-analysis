/**
 * Tiny, demo-only JWT helpers.
 * In production use a real library (e.g. jose or jsonwebtoken)
 * and keep the secret on the server.
 */
import { randomUUID } from "crypto"

const SECRET = "demo-secret"

/**
 * Very naive base64url helpers (works in Edge / Vercel functions).
 */
function b64urlEncode(str: string): string {
  return Buffer.from(str, "utf8").toString("base64url")
}
function b64urlDecode(str: string): string {
  return Buffer.from(str, "base64url").toString("utf8")
}

/**
 * Create a signed token that expires in 24 h.
 */
export function createToken(payload: Record<string, unknown>): string {
  const header = { alg: "HS256", typ: "JWT" }
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 // 24 h

  const body = { ...payload, jti: randomUUID(), exp }

  const unsigned = `${b64urlEncode(JSON.stringify(header))}.${b64urlEncode(JSON.stringify(body))}`

  // 👇  DO NOT use this in real code – just for the demo
  const signature = b64urlEncode(`${unsigned}.${SECRET}`)

  return `${unsigned}.${signature}`
}

/**
 * Verify token and return payload or null.
 */
export function verifyToken(token: string): Record<string, unknown> | null {
  try {
    const [headerB64, bodyB64, sig] = token.split(".")
    if (!headerB64 || !bodyB64 || !sig) return null

    const unsigned = `${headerB64}.${bodyB64}`
    const expectedSig = b64urlEncode(`${unsigned}.${SECRET}`)
    if (sig !== expectedSig) return null

    const payload = JSON.parse(b64urlDecode(bodyB64))
    if (payload.exp && Date.now() / 1000 > payload.exp) return null

    return payload
  } catch {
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
export function verifyAdminToken(token: string): Record<string, unknown> | null {
  const payload = verifyToken(token)
  if (!payload || !payload.isAdmin) return null
  return payload
}
