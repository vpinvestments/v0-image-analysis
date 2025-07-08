import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    console.log("Testing database connection...")

    // Test 1: Basic connection
    const connectionTest = await sql`SELECT 1 as test`
    console.log("✅ Database connection successful:", connectionTest)

    // Test 2: Check if table exists
    const tableCheck = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'portfolio_transactions'
      );
    `
    console.log("✅ Table exists check:", tableCheck)

    // Test 3: Create table if it doesn't exist
    await sql`
      CREATE TABLE IF NOT EXISTS portfolio_transactions (
        id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id      TEXT     NOT NULL,
        symbol       TEXT     NOT NULL,
        type         TEXT     NOT NULL CHECK (type IN ('buy','sell')),
        quantity     NUMERIC  NOT NULL,
        price        NUMERIC  NOT NULL,
        total        NUMERIC  NOT NULL,
        date         DATE     NOT NULL,
        created_at   TIMESTAMP DEFAULT NOW()
      );
    `
    console.log("✅ Table creation/verification successful")

    // Test 4: Try a simple insert and delete
    const testInsert = await sql`
      INSERT INTO portfolio_transactions (user_id, symbol, type, quantity, price, total, date)
      VALUES ('test-user', 'BTC', 'buy', 1.0, 50000.0, 50000.0, '2024-01-01')
      RETURNING id::text
    `
    console.log("✅ Test insert successful:", testInsert)

    const testDelete = await sql`
      DELETE FROM portfolio_transactions WHERE user_id = 'test-user'
    `
    console.log("✅ Test cleanup successful:", testDelete)

    return NextResponse.json({
      success: true,
      message: "All database tests passed",
      details: {
        connection: "✅ Connected",
        table: "✅ Exists/Created",
        insert: "✅ Working",
        cleanup: "✅ Working",
      },
    })
  } catch (error) {
    console.error("❌ Database test failed:", {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
    })

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        details: error instanceof Error ? error.stack : undefined,
      },
      { status: 500 },
    )
  }
}
