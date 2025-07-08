import { NextResponse } from "next/server"

export async function GET() {
  const envStatus = {
    NEON_DATABASE_URL: !!process.env.DATABASE_URL,
    NEON_DATABASE_URL: !!process.env.NEON_DATABASE_URL,
    POSTGRES_URL: !!process.env.POSTGRES_URL,

    // Authentication
    NEXTAUTH_SECRET: !!process.env.NEXTAUTH_SECRET,
    JWT_SECRET: !!process.env.JWT_SECRET,

    // Other
    NODE_ENV: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  }

  // Check for required variables
  const hasDatabase = envStatus.DATABASE_URL || envStatus.NEON_DATABASE_URL || envStatus.POSTGRES_URL
  const hasAuth = envStatus.NEXTAUTH_SECRET || envStatus.JWT_SECRET

  const issues = []
  const recommendations = []

  if (!hasDatabase) {
    issues.push("Missing Supabase database connection")
    recommendations.push("Add DATABASE_URL with your Supabase connection string")
  }

  if (!hasAuth) {
    issues.push("Missing authentication secret")
    recommendations.push("Add NEXTAUTH_SECRET or JWT_SECRET for authentication")
  }

  // Show connection info for your specific database
  const debugInfo = {
    databaseHost: "db.jrqsevuuadphwxcdbaeq.supabase.co",
    databaseName: "jrqsevuuadphwxcdbaeq",
    connectionStatus: hasDatabase ? "✅ Connected" : "❌ Not connected",
    usingVariable: process.env.DATABASE_URL
      ? "DATABASE_URL"
      : process.env.NEON_DATABASE_URL
        ? "NEON_DATABASE_URL"
        : process.env.POSTGRES_URL
          ? "POSTGRES_URL"
          : "NONE",
    databaseUrlPrefix: process.env.DATABASE_URL ? process.env.DATABASE_URL.slice(0, 30) + "..." : "NOT SET",
  }

  return NextResponse.json({
    status: issues.length === 0 ? "ready" : "missing_variables",
    environment: envStatus,
    debugInfo,
    issues,
    recommendations: issues.length > 0 ? recommendations : ["✅ All required environment variables are set"],
    yourSupabaseSetup: {
      database: "jrqsevuuadphwxcdbaeq",
      host: "db.jrqsevuuadphwxcdbaeq.supabase.co",
      currentEnvVar: process.env.DATABASE_URL
        ? "DATABASE_URL"
        : process.env.NEON_DATABASE_URL
          ? "NEON_DATABASE_URL"
          : "POSTGRES_URL",
      status: hasDatabase ? "✅ Configured" : "❌ Missing",
    },
  })
}
