// Simple JWT implementation for demo purposes
// In production, use a proper JWT library like jsonwebtoken

export function createToken(payload: any): string {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }))
  const body = btoa(
    JSON.stringify({
      ...payload,
      exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    }),
  )
  const signature = btoa("demo-signature") // In production, use proper signing
  return `${header}.${body}.${signature}`
}

export function verifyToken(token: string): any {
  try {
    const parts = token.split(".")
    if (parts.length !== 3) return null

    const payload = JSON.parse(atob(parts[1]))

    // Check expiration
    if (payload.exp && Date.now() > payload.exp) {
      return null
    }

    return payload
  } catch {
    return null
  }
}

// Add the missing verifyJWT export (alias for verifyToken)
export const verifyJWT = verifyToken

export function verifyAdminToken(token: string): any {
  const payload = verifyToken(token)
  if (!payload || !payload.isAdmin) {
    return null
  }
  return payload
}
