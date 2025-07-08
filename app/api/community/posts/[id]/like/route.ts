import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import { verifyToken } from "@/lib/jwt"

const db = getDatabase()

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const postId = params.id

    // Check if already liked
    const existingLike = await db.sql`
      SELECT id FROM community_likes 
      WHERE user_id = ${payload.userId} AND post_id = ${postId}
    `

    if (existingLike.length > 0) {
      // Unlike
      await db.sql`
        DELETE FROM community_likes 
        WHERE user_id = ${payload.userId} AND post_id = ${postId}
      `

      await db.sql`
        UPDATE community_posts 
        SET likes_count = likes_count - 1 
        WHERE id = ${postId}
      `

      return NextResponse.json({ liked: false })
    } else {
      // Like
      await db.sql`
        INSERT INTO community_likes (user_id, post_id)
        VALUES (${payload.userId}, ${postId})
      `

      await db.sql`
        UPDATE community_posts 
        SET likes_count = likes_count + 1 
        WHERE id = ${postId}
      `

      return NextResponse.json({ liked: true })
    }
  } catch (error) {
    console.error("Toggle like error:", error)
    return NextResponse.json({ error: "Failed to toggle like" }, { status: 500 })
  }
}
