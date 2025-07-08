import { neon } from "@neondatabase/serverless"

/**
 * Database connection using your Supabase PostgreSQL database.
 * Connected to: db.jrqsevuuadphwxcdbaeq.supabase.co
 */

// Use whichever variable you set (NEON_NEON_DATABASE_URL is what you provided):
const databaseUrl =
  process.env.DATABASE_URL || // ← your actual variable name
  process.env.NEON_DATABASE_URL || // ← fallback
  process.env.POSTGRES_URL // ← another fallback

if (!databaseUrl) {
  console.error("Available environment variables:", {
    DATABASE_URL: !!process.env.DATABASE_URL,
    NEON_DATABASE_URL: !!process.env.NEON_DATABASE_URL,
    POSTGRES_URL: !!process.env.POSTGRES_URL,
  })

  throw new Error(
    "DATABASE_URL is not set. Please add your Supabase PostgreSQL connection string to your environment variables.",
  )
}

// Validate the connection string format
const validPrefixes = ["postgresql://", "postgres://"]
const isValidUrl = validPrefixes.some((p) => databaseUrl.startsWith(p))

if (!isValidUrl) {
  console.error("Invalid database URL:", {
    urlSample: databaseUrl.slice(0, 25) + "...",
    expectedPrefixes: validPrefixes,
  })
  throw new Error("Invalid DATABASE_URL format. It must start with 'postgresql://' or 'postgres://'.")
}

console.log("✅ Supabase Database configuration:", {
  provider: "Supabase",
  databaseUrlUsed: process.env.DATABASE_URL
    ? "DATABASE_URL"
    : process.env.NEON_DATABASE_URL
      ? "NEON_DATABASE_URL"
      : "POSTGRES_URL",
  host: "db.jrqsevuuadphwxcdbaeq.supabase.co",
  isProduction: process.env.NODE_ENV === "production",
})

export const sql = neon(databaseUrl)
