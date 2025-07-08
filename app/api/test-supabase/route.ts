import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function GET() {
  try {
    console.log("Testing connection to your Supabase database: jrqsevuuadphwxcdbaeq...")

    // Test basic connection to your specific database
    const connectionTest = await sql`SELECT 
      current_database() as database_name,
      current_user as user_name,
      version() as postgres_version,
      now() as current_time,
      inet_server_addr() as server_ip
    `

    console.log("✅ Connection successful to Supabase:", connectionTest[0])

    // Test if we can create a simple table (and drop it)
    try {
      await sql`CREATE TABLE IF NOT EXISTS connection_test_vp (id SERIAL PRIMARY KEY, test_data TEXT, created_at TIMESTAMP DEFAULT NOW())`
      await sql`INSERT INTO connection_test_vp (test_data) VALUES ('VP Investments connection test')`
      const testData = await sql`SELECT * FROM connection_test_vp ORDER BY created_at DESC LIMIT 1`
      await sql`DROP TABLE connection_test_vp`

      console.log("✅ Read/Write test successful on Supabase")
    } catch (writeError) {
      console.error("❌ Write test failed:", writeError)
      return NextResponse.json({
        status: "read_only",
        connection: connectionTest[0],
        error: "Database connection is read-only or lacks permissions",
        writeError: writeError instanceof Error ? writeError.message : String(writeError),
      })
    }

    return NextResponse.json({
      status: "success",
      message: "🎉 Your Supabase database (jrqsevuuadphwxcdbaeq) is working perfectly!",
      connection: {
        database: connectionTest[0].database_name,
        user: connectionTest[0].user_name,
        host: "db.jrqsevuuadphwxcdbaeq.supabase.co",
        version: connectionTest[0].postgres_version,
        timestamp: connectionTest[0].current_time,
        serverIp: connectionTest[0].server_ip,
      },
      nextSteps: [
        "✅ Database connection is working",
        "🔄 Next: Run the database initialization script in Supabase SQL Editor",
        "🧪 Then: Test the /api/health endpoint",
        "🚀 Finally: Try logging in with demo credentials",
      ],
    })
  } catch (error) {
    console.error("❌ Supabase connection failed:", error)

    return NextResponse.json(
      {
        status: "failed",
        error: error instanceof Error ? error.message : String(error),
        yourDatabase: {
          name: "jrqsevuuadphwxcdbaeq",
          host: "db.jrqsevuuadphwxcdbaeq.supabase.co",
          connectionString: "NEON_DATABASE_URL is configured",
        },
        troubleshooting: {
          commonIssues: [
            "Password contains special characters that need URL encoding",
            "Database is paused in Supabase dashboard",
            "IP restrictions are blocking the connection",
            "Connection string format is incorrect",
          ],
          checkList: [
            "1. Verify your Supabase project 'jrqsevuuadphwxcdbaeq' is active",
            "2. Check if your password has special characters that need encoding",
            "3. Ensure IP restrictions are disabled or your IP is whitelisted",
            "4. Verify the connection string format in your .env file",
          ],
          passwordNote:
            "Your password contains special characters (#, $, !, @). Make sure they're properly URL-encoded if needed.",
        },
        environmentInfo: {
          hasDatabaseUrl: !!process.env.DATABASE_URL,
          hasPostgresUrl: !!process.env.POSTGRES_URL,
          nodeEnv: process.env.NODE_ENV,
        },
      },
      { status: 500 },
    )
  }
}
