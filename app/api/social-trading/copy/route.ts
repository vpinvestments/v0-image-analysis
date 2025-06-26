import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    const { traderId, copierId, copyAmount, action } = await request.json()

    if (!traderId || !copierId || !copyAmount || !action) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    // Get trader info to validate copy amount
    const trader = await sql`
      SELECT min_copy_amount, max_copy_amount, allow_copying
      FROM social_traders 
      WHERE id = ${traderId}
    `

    if (trader.length === 0) {
      return NextResponse.json({ success: false, error: "Trader not found" }, { status: 404 })
    }

    const traderInfo = trader[0]

    if (!traderInfo.allow_copying) {
      return NextResponse.json({ success: false, error: "This trader does not allow copying" }, { status: 400 })
    }

    if (copyAmount < traderInfo.min_copy_amount || copyAmount > traderInfo.max_copy_amount) {
      return NextResponse.json(
        {
          success: false,
          error: `Copy amount must be between $${traderInfo.min_copy_amount} and $${traderInfo.max_copy_amount}`,
        },
        { status: 400 },
      )
    }

    if (action === "start") {
      // Check if already copying
      const existing = await sql`
        SELECT id FROM copy_trading_relationships 
        WHERE trader_id = ${traderId} AND copier_id = ${copierId} AND status = 'active'
      `

      if (existing.length > 0) {
        return NextResponse.json({ success: false, error: "Already copying this trader" }, { status: 400 })
      }

      // Create copy relationship
      await sql`
        INSERT INTO copy_trading_relationships (
          trader_id, copier_id, copy_amount, status, started_at
        ) VALUES (
          ${traderId}, ${copierId}, ${copyAmount}, 'active', NOW()
        )
      `

      // Update copier count
      await sql`
        UPDATE social_traders 
        SET copiers_count = copiers_count + 1
        WHERE id = ${traderId}
      `
    } else if (action === "stop") {
      // Stop copying
      await sql`
        UPDATE copy_trading_relationships 
        SET status = 'stopped', stopped_at = NOW()
        WHERE trader_id = ${traderId} AND copier_id = ${copierId} AND status = 'active'
      `

      // Update copier count
      await sql`
        UPDATE social_traders 
        SET copiers_count = GREATEST(0, copiers_count - 1)
        WHERE id = ${traderId}
      `
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Copy trading error:", error)
    return NextResponse.json({ success: false, error: "Failed to update copy trading status" }, { status: 500 })
  }
}
