import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import { verifyToken } from "@/lib/jwt"

const db = getDatabase()

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const postId = params.id

    const comments = await db.sql`
      SELECT 
        c.*,
        u.name as author_name,
        u.avatar_url as author_avatar,
        COALESCE(
          JSON_AGG(
            JSON_BUILD_OBJECT(
              'id', b.id,
              'name', b.name,
              'icon', b.icon,
              'color', b.color
            )
          ) FILTER (WHERE b.id IS NOT NULL), 
          '[]'::json
        ) as author_badges
      FROM community_comments c
      JOIN users u ON c.user_id = u.id
      LEFT JOIN user_badges ub ON u.id = ub.user_id
      LEFT JOIN community_badges b ON ub.badge_id = b.id
      WHERE c.post_id = ${postId}
      GROUP BY c.id, u.name, u.avatar_url
      ORDER BY c.created_at ASC
    `

    return NextResponse.json({ comments })
  } catch (error) {
    console.error("Get comments error:", error)
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 })
  }
}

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
    const { content, parentId } = await request.json()

    if (!content) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 })
    }

    const result = await db.sql`
      INSERT INTO community_comments (post_id, user_id, parent_id, content)
      VALUES (${postId}, ${payload.userId}, ${parentId || null}, ${content})
      RETURNING *
    `

    // Update post comment count
    await db.sql`
      UPDATE community_posts 
      SET comments_count = comments_count + 1 
      WHERE id = ${postId}
    `

    return NextResponse.json({ comment: result[0] })
  } catch (error) {
    console.error("Create comment error:", error)
    return NextResponse.json({ error: "Failed to create comment" }, { status: 500 })
  }
}
