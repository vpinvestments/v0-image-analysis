export const JWT_SECRET =
  process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET || "fallback-dev-secret-change-in-production"

export function validateEnvironment() {
  const required = ["POSTGRES_URL"]
  const missing = required.filter((key) => !process.env[key])

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`)
  }
}
