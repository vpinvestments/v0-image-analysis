/**
 * Tiny, demo-only JWT helpers.
 * In production use a real library (e.g. jose or jsonwebtoken)
 * and keep the secret on the server.
 */
import { randomUUID } from "crypto"

const SECRET = "demo-secret"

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
