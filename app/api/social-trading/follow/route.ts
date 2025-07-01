import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    const { traderId, userId, action } = await request.json()

    if (!traderId || !userId || !action) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    if (action === "follow") {
      // Add follower relationship
      await sql`
        INSERT INTO trader_followers (trader_id, follower_id)
        VALUES (${traderId}, ${userId})
        ON CONFLICT (trader_id, follower_id) DO NOTHING
      `

      // Update follower count
      await sql`
        UPDATE social_traders 
        SET followers_count = followers_count + 1
        WHERE id = ${traderId}
      `
    } else if (action === "unfollow") {
      // Remove follower relationship
      await sql`
        DELETE FROM trader_followers 
        WHERE trader_id = ${traderId} AND follower_id = ${userId}
      `

      // Update follower count
      await sql`
        UPDATE social_traders 
        SET followers_count = GREATEST(0, followers_count - 1)
        WHERE id = ${traderId}
      `
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Follow error:", error)
    return NextResponse.json({ success: false, error: "Failed to update follow status" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ success: false, error: "User ID required" }, { status: 400 })
    }

    const followedTraders = await sql`
      SELECT trader_id 
      FROM trader_followers 
      WHERE follower_id = ${userId}
    `

    const traderIds = followedTraders.map((f: any) => f.trader_id)

    return NextResponse.json({
      success: true,
      followedTraders: traderIds,
    })
  } catch (error) {
    console.error("Get followed traders error:", error)
    return NextResponse.json({ success: false, error: "Failed to get followed traders" }, { status: 500 })
  }
}
