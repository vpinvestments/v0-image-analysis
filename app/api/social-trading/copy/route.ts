import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    const { traderId, copierId, copyAmount } = await request.json()

    if (!traderId || !copierId || !copyAmount) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    // Get trader info to validate copy limits
    const trader = await sql`
      SELECT 
        min_copy_amount,
        max_copy_amount,
        allow_copying,
        copy_fee_percentage
      FROM social_traders 
      WHERE id = ${traderId}
    `

    if (trader.length === 0) {
      return NextResponse.json({ success: false, error: "Trader not found" }, { status: 404 })
    }

    const traderData = trader[0]

    if (!traderData.allow_copying) {
      return NextResponse.json({ success: false, error: "This trader does not allow copying" }, { status: 400 })
    }

    if (copyAmount < traderData.min_copy_amount || copyAmount > traderData.max_copy_amount) {
      return NextResponse.json(
        {
          success: false,
          error: `Copy amount must be between $${traderData.min_copy_amount} and $${traderData.max_copy_amount}`,
        },
        { status: 400 },
      )
    }

    // Check if already copying this trader
    const existing = await sql`
      SELECT id FROM copy_trading 
      WHERE trader_id = ${traderId} AND copier_id = ${copierId} AND status = 'active'
    `

    if (existing.length > 0) {
      return NextResponse.json({ success: false, error: "Already copying this trader" }, { status: 400 })
    }

    // Create copy trading relationship
    await sql`
      INSERT INTO copy_trading (
        trader_id, 
        copier_id, 
        copy_amount, 
        fee_percentage, 
        status, 
        started_at
      )
      VALUES (
        ${traderId}, 
        ${copierId}, 
        ${copyAmount}, 
        ${traderData.copy_fee_percentage}, 
        'active', 
        NOW()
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
  } catch (error) {
    console.error("Copy trading error:", error)
    return NextResponse.json({ success: false, error: "Failed to start copy trading" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { traderId, copierId } = await request.json()

    if (!traderId || !copierId) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    // Stop copy trading
    const updated = await sql`
      UPDATE copy_trading 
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

      return NextResponse.json({
        success: true,
        message: "Successfully stopped copying trader",
      })
    } else {
      return NextResponse.json({ success: false, error: "Copy trading relationship not found" }, { status: 404 })
    }
  } catch (error) {
    console.error("Stop copy trading error:", error)
    return NextResponse.json({ success: false, error: "Failed to stop copy trading" }, { status: 500 })
  }
}
