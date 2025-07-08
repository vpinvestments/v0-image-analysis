import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function POST() {
  try {
    // Test connection to your specific Supabase database
    await sql`SELECT 1`

    // Check if users table exists in your database
    const tableCheck = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'users'
      );
    `

    if (!tableCheck[0].exists) {
      return NextResponse.json({
        status: "needs_setup",
        message: "Database tables don't exist in your Supabase database (jrqsevuuadphwxcdbaeq).",
        instructions: [
          "1. Go to your Supabase dashboard: https://supabase.com/dashboard",
          "2. Select your project: jrqsevuuadphwxcdbaeq",
          "3. Navigate to SQL Editor",
          "4. Copy and run the script: scripts/000_initialize_database.sql",
          "5. Then try this endpoint again",
        ],
        supabaseProject: "jrqsevuuadphwxcdbaeq",
      })
    }

    // Check if demo user exists
    const demoUserCheck = await sql`
      SELECT id, email, created_at FROM users WHERE email = 'demo@vpinvestments.com'
    `

    // Get table counts for verification
    const tableCounts = await sql`
      SELECT 
        (SELECT COUNT(*) FROM users) as user_count,
        (SELECT COUNT(*) FROM user_profiles) as profile_count,
        (SELECT COUNT(*) FROM user_subscriptions) as subscription_count,
        (SELECT COUNT(*) FROM user_notifications) as notification_count
    `

    return NextResponse.json({
      status: "ready",
      message: "🎉 Your Supabase database (jrqsevuuadphwxcdbaeq) is properly set up!",
      database: {
        name: "jrqsevuuadphwxcdbaeq",
        host: "db.jrqsevuuadphwxcdbaeq.supabase.co",
        tablesExist: true,
        tableCounts: tableCounts[0],
      },
      demoUser: {
        exists: demoUserCheck.length > 0,
        id: demoUserCheck[0]?.id || null,
        email: demoUserCheck[0]?.email || null,
        createdAt: demoUserCheck[0]?.created_at || null,
      },
      loginCredentials: {
        email: "demo@vpinvestments.com",
        password: "password123",
        loginUrl: "/login",
      },
      nextSteps: [
        "✅ Database is ready",
        "🔐 Try logging in with the demo credentials",
        "📊 Visit /dashboard to see your trading platform",
        "🛠️ Explore the tools and features",
      ],
    })
  } catch (error) {
    console.error("Database setup check failed for Supabase:", error)
    return NextResponse.json(
      {
        status: "error",
        error: error instanceof Error ? error.message : "Unknown error",
        message: "❌ Failed to connect to your Supabase database",
        database: {
          name: "jrqsevuuadphwxcdbaeq",
          host: "db.jrqsevuuadphwxcdbaeq.supabase.co",
        },
        troubleshooting: [
          "1. Check your NEON_DATABASE_URL environment variable",
          "2. Ensure your Supabase project 'jrqsevuuadphwxcdbaeq' is running",
          "3. Verify your database password is correct",
          "4. Check if IP restrictions are blocking the connection",
          "5. Try URL-encoding special characters in your password",
        ],
      },
      { status: 500 },
    )
  }
}
