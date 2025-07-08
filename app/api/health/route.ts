import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function GET() {
  try {
    // Test database connection
    const result = await sql`SELECT 1 as test, CURRENT_TIMESTAMP as timestamp`

    // Check if main tables exist
    const tablesCheck = await sql`
      SELECT 
        (SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'users')) as users_exists,
        (SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'user_profiles')) as profiles_exists,
        (SELECT COUNT(*) FROM users WHERE email = 'demo@vpinvestments.com') as demo_user_count
    `

    const tables = tablesCheck[0]

    return NextResponse.json({
      status: "healthy",
      database: {
        connected: true,
        timestamp: result[0].timestamp,
        tables: {
          users: tables.users_exists,
          profiles: tables.profiles_exists,
          demoUser: Number(tables.demo_user_count) > 0,
        },
      },
      environment: {
        hasPostgresUrl: !!process.env.POSTGRES_URL,
        hasJwtSecret: !!(process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET),
        nodeEnv: process.env.NODE_ENV,
      },
      ready: tables.users_exists && tables.profiles_exists && Number(tables.demo_user_count) > 0,
    })
  } catch (error) {
    console.error("Health check failed:", error)
    return NextResponse.json(
      {
        status: "unhealthy",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
        troubleshooting: [
          "Check POSTGRES_URL environment variable",
          "Verify Supabase database is accessible",
          "Run database initialization script",
          "Check network connectivity",
        ],
      },
      { status: 500 },
    )
  }
}
