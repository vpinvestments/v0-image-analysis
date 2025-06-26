import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    const { traderId, userId, action } = await request.json()

    if (!traderId || !userId) {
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
        SET followers_count = (
          SELECT COUNT(*) FROM trader_followers WHERE trader_id = ${traderId}
        )
        WHERE id = ${traderId}
      `

      return NextResponse.json({ success: true, message: "Successfully followed trader" })
    } else if (action === "unfollow") {
      // Remove follower relationship
      await sql`
        DELETE FROM trader_followers 
        WHERE trader_id = ${traderId} AND follower_id = ${userId}
      `

      // Update follower count
      await sql`
        UPDATE social_traders 
        SET followers_count = (
          SELECT COUNT(*) FROM trader_followers WHERE trader_id = ${traderId}
        )
        WHERE id = ${traderId}
      `

      return NextResponse.json({ success: true, message: "Successfully unfollowed trader" })
    } else {
      return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
    }
  } catch (error) {
    console.error("Follow/unfollow error:", error)
    return NextResponse.json({ success: false, error: "Failed to update follow status" }, { status: 500 })
  }
}
