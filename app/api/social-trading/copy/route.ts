import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    const { traderId, copierId, copyAmount, copyPercentage = 100 } = await request.json()

    if (!traderId || !copierId || !copyAmount) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    // Check if trader allows copying
    const trader = await sql`
      SELECT allow_copying, min_copy_amount, max_copy_amount 
      FROM social_traders 
      WHERE id = ${traderId}
    `

    if (!trader[0]?.allow_copying) {
      return NextResponse.json({ success: false, error: "This trader does not allow copying" }, { status: 400 })
    }

    const minAmount = Number.parseFloat(trader[0].min_copy_amount)
    const maxAmount = Number.parseFloat(trader[0].max_copy_amount)

    if (copyAmount < minAmount || copyAmount > maxAmount) {
      return NextResponse.json(
        { success: false, error: `Copy amount must be between $${minAmount} and $${maxAmount}` },
        { status: 400 },
      )
    }

    // Create or update copy trading relationship
    await sql`
      INSERT INTO copy_trading (trader_id, copier_id, copy_amount, copy_percentage, is_active)
      VALUES (${traderId}, ${copierId}, ${copyAmount}, ${copyPercentage}, true)
      ON CONFLICT (trader_id, copier_id) 
      DO UPDATE SET 
        copy_amount = ${copyAmount},
        copy_percentage = ${copyPercentage},
        is_active = true,
        started_at = NOW()
    `

    // Update copier count
    await sql`
      UPDATE social_traders 
      SET copiers_count = (
        SELECT COUNT(*) FROM copy_trading WHERE trader_id = ${traderId} AND is_active = true
      )
      WHERE id = ${traderId}
    `

    return NextResponse.json({
      success: true,
      message: `Successfully started copying trader with $${copyAmount}`,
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
    await sql`
      UPDATE copy_trading 
      SET is_active = false, stopped_at = NOW()
      WHERE trader_id = ${traderId} AND copier_id = ${copierId}
    `

    // Update copier count
    await sql`
      UPDATE social_traders 
      SET copiers_count = (
        SELECT COUNT(*) FROM copy_trading WHERE trader_id = ${traderId} AND is_active = true
      )
      WHERE id = ${traderId}
    `

    return NextResponse.json({
      success: true,
      message: "Successfully stopped copying trader",
    })
  } catch (error) {
    console.error("Stop copy trading error:", error)
    return NextResponse.json({ success: false, error: "Failed to stop copy trading" }, { status: 500 })
  }
}
