import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { verifyToken } from "@/lib/jwt"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const postId = params.id

    const replies = await sql`
      SELECT 
        fr.*,
        u.name as author_name,
        u.avatar_url as author_avatar,
        COALESCE(
          JSON_AGG(
            JSON_BUILD_OBJECT(
              'id', cb.id,
              'name', cb.name,
              'icon', cb.icon,
              'color', cb.color
            )
          ) FILTER (WHERE cb.id IS NOT NULL),
          '[]'::json
        ) as author_badges
      FROM forum_replies fr
      JOIN users u ON fr.user_id = u.id
      LEFT JOIN user_badges ub ON u.id = ub.user_id
      LEFT JOIN community_badges cb ON ub.badge_id = cb.id
      WHERE fr.post_id = ${postId}
      GROUP BY fr.id, u.name, u.avatar_url
      ORDER BY fr.created_at ASC
    `

    return NextResponse.json({ replies })
  } catch (error) {
    console.error("Get post replies error:", error)
    return NextResponse.json({ error: "Failed to fetch replies" }, { status: 500 })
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

    const [reply] = await sql`
      INSERT INTO forum_replies (post_id, user_id, parent_id, content)
      VALUES (${postId}, ${payload.userId}, ${parentId || null}, ${content})
      RETURNING *
    `

    return NextResponse.json({ reply }, { status: 201 })
  } catch (error) {
    console.error("Create reply error:", error)
    return NextResponse.json({ error: "Failed to create reply" }, { status: 500 })
  }
}
