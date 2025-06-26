import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { traderId, copierId, copyAmount, action } = body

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

    const minAmount = Number.parseFloat(traderInfo.min_copy_amount)
    const maxAmount = Number.parseFloat(traderInfo.max_copy_amount)

    if (copyAmount < minAmount || copyAmount > maxAmount) {
      return NextResponse.json(
        {
          success: false,
          error: `Copy amount must be between $${minAmount.toLocaleString()} and $${maxAmount.toLocaleString()}`,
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
          trader_id, copier_id, copy_amount, status
        ) VALUES (
          ${traderId}, ${copierId}, ${copyAmount}, 'active'
        )
      `

      // Update copier count
      await sql`
        UPDATE social_traders 
        SET copiers_count = copiers_count + 1
        WHERE id = ${traderId}
      `

      return NextResponse.json({
        success: true,
        message: `Successfully started copying trader with $${copyAmount.toLocaleString()}`,
      })
    } else if (action === "stop") {
      // Stop copying
      const updated = await sql`
        UPDATE copy_trading_relationships 
        SET status = 'stopped', stopped_at = NOW()
        WHERE trader_id = ${traderId} AND copier_id = ${copierId} AND status = 'active'
      `

      if (updated.length > 0) {
        // Update copier count
        await sql`
          UPDATE social_traders 
          SET copiers_count = GREATEST(copiers_count - 1, 0)
          WHERE id = ${traderId}
        `
      }

      return NextResponse.json({ success: true, message: "Stopped copying trader" })
    }

    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
  } catch (error) {
    console.error("Copy trading error:", error)
    return NextResponse.json({ success: false, error: "Failed to process copy trading request" }, { status: 500 })
  }
}
