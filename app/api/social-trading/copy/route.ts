import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    const { traderId, copierId, copyAmount, action = "start" } = await request.json()

    if (!traderId || !copierId || !copyAmount) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    // Get trader info to validate copy limits
    const trader = await sql`
      SELECT min_copy_amount, max_copy_amount, copy_fee_percentage, allow_copying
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

    if (action === "start") {
      // Start copy trading relationship
      await sql`
        INSERT INTO copy_trading_relationships (trader_id, copier_id, copy_amount, fee_percentage, status)
        VALUES (${traderId}, ${copierId}, ${copyAmount}, ${traderData.copy_fee_percentage}, 'active')
        ON CONFLICT (trader_id, copier_id, status) 
        DO UPDATE SET 
          copy_amount = ${copyAmount},
          started_at = NOW()
      `

      // Update copier count
      await sql`
        UPDATE social_traders 
        SET copiers_count = copiers_count + 1
        WHERE id = ${traderId}
      `
    } else if (action === "stop") {
      // Stop copy trading relationship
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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const copierId = searchParams.get("copierId")

    if (!copierId) {
      return NextResponse.json({ success: false, error: "Copier ID required" }, { status: 400 })
    }

    const copyRelationships = await sql`
      SELECT 
        ctr.*,
        st.display_name,
        st.badge,
        st.platform,
        st.total_return
      FROM copy_trading_relationships ctr
      JOIN social_traders st ON ctr.trader_id = st.id
      WHERE ctr.copier_id = ${copierId} AND ctr.status = 'active'
      ORDER BY ctr.started_at DESC
    `

    return NextResponse.json({
      success: true,
      copyRelationships,
    })
  } catch (error) {
    console.error("Get copy relationships error:", error)
    return NextResponse.json({ success: false, error: "Failed to get copy relationships" }, { status: 500 })
  }
}
