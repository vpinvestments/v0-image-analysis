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
      // Check if already following
      const existing = await sql`
        SELECT id FROM trader_followers 
        WHERE trader_id = ${traderId} AND follower_id = ${userId}
      `

      if (existing.length === 0) {
        // Add follow relationship
        await sql`
          INSERT INTO trader_followers (trader_id, follower_id, followed_at)
          VALUES (${traderId}, ${userId}, NOW())
        `

        // Update follower count
        await sql`
          UPDATE social_traders 
          SET followers_count = followers_count + 1
          WHERE id = ${traderId}
        `

        return NextResponse.json({
          success: true,
          message: "Successfully followed trader",
        })
      } else {
        return NextResponse.json({
          success: false,
          error: "Already following this trader",
        })
      }
    } else if (action === "unfollow") {
      // Remove follow relationship
      const deleted = await sql`
        DELETE FROM trader_followers 
        WHERE trader_id = ${traderId} AND follower_id = ${userId}
      `

      if (deleted.length > 0) {
        // Update follower count
        await sql`
          UPDATE social_traders 
          SET followers_count = GREATEST(followers_count - 1, 0)
          WHERE id = ${traderId}
        `

        return NextResponse.json({
          success: true,
          message: "Successfully unfollowed trader",
        })
      } else {
        return NextResponse.json({
          success: false,
          error: "Not following this trader",
        })
      }
    } else {
      return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
    }
  } catch (error) {
    console.error("Follow/unfollow error:", error)
    return NextResponse.json({ success: false, error: "Failed to update follow status" }, { status: 500 })
  }
}
