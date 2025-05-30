// Simple JWT implementation for demo purposes
// In production, use a proper JWT library

export function createToken(payload: any): string {
  // In a real app, you would sign this with a secret key
  return btoa(JSON.stringify(payload))
}

export function verifyToken(token: string): any {
  try {
    // In a real app, you would verify the signature
    return JSON.parse(atob(token))
  } catch (error) {
    return null
  }
}
