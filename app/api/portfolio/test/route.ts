import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    console.log("Testing portfolio API...")

    // Test database connection
    const result = await sql`SELECT COUNT(*) as count FROM portfolio_transactions`
    console.log("Database test result:", result)

    // Test getting transactions for test user
    const testUser = await sql`SELECT id FROM users WHERE email = 'test@example.com' LIMIT 1`
    console.log("Test user:", testUser)

    if (testUser.length > 0) {
      const transactions = await sql`
        SELECT * FROM portfolio_transactions 
        WHERE user_id = ${testUser[0].id}
      `
      console.log("Test user transactions:", transactions)

      return NextResponse.json({
        success: true,
        totalTransactions: result[0].count,
        testUserId: testUser[0].id,
        testUserTransactions: transactions.length,
        sampleTransaction: transactions[0] || null,
      })
    }

    return NextResponse.json({
      success: true,
      totalTransactions: result[0].count,
      message: "Test user not found",
    })
  } catch (error) {
    console.error("Portfolio test error:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
