import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { verifyToken } from "@/lib/jwt"

const sql = neon(process.env.DATABASE_URL!)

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
    const existingLike = await sql`
      SELECT id FROM forum_post_likes 
      WHERE user_id = ${payload.userId} AND post_id = ${postId}
    `

    if (existingLike.length > 0) {
      // Unlike
      await sql`
        DELETE FROM forum_post_likes 
        WHERE user_id = ${payload.userId} AND post_id = ${postId}
      `
      return NextResponse.json({ liked: false })
    } else {
      // Like
      await sql`
        INSERT INTO forum_post_likes (user_id, post_id)
        VALUES (${payload.userId}, ${postId})
      `
      return NextResponse.json({ liked: true })
    }
  } catch (error) {
    console.error("Toggle post like error:", error)
    return NextResponse.json({ error: "Failed to toggle like" }, { status: 500 })
  }
}
