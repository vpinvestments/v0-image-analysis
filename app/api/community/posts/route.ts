import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { verifyToken } from "@/lib/jwt"

// Create the reusable Neon SQL client once
// (DATABASE_URL is available in the env vars injected by Vercel)
const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") ?? "1")
    const limit = Number.parseInt(searchParams.get("limit") ?? "10")
    const category = searchParams.get("category") ?? null
    const sort = searchParams.get("sort") ?? "recent"
    const offset = (page - 1) * limit

    /* Map allowed sorts to ORDER BY clauses to avoid unsafe string concat. */
    const orderClause =
      sort === "popular"
        ? sql`ORDER BY p.likes_count DESC, p.created_at DESC`
        : sort === "trending"
          ? sql`ORDER BY p.views_count DESC, p.created_at DESC`
          : sql`ORDER BY p.created_at DESC` // default “recent”

    const whereClause = category ? sql`WHERE p.category = ${category}` : sql``

    const posts = await sql`
      SELECT
        p.*,
        u.name        AS author_name,
        u.avatar_url  AS author_avatar,
        COALESCE(
          JSON_AGG(
            JSON_BUILD_OBJECT(
              'id',    b.id,
              'name',  b.name,
              'icon',  b.icon,
              'color', b.color
            )
          ) FILTER (WHERE b.id IS NOT NULL),
          '[]'::json
        ) AS author_badges
      FROM community_posts    p
      JOIN users              u ON p.user_id = u.id
      LEFT JOIN user_badges  ub ON u.id = ub.user_id
      LEFT JOIN community_badges b ON ub.badge_id = b.id
      ${whereClause}
      GROUP BY p.id, u.name, u.avatar_url
      ${orderClause}
      LIMIT  ${limit}
      OFFSET ${offset};
    `

    return NextResponse.json({ posts, page, limit })
  } catch (error) {
    console.error("Get posts error:", error)
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    /* ------------------------------------------------------------------ */
    /* Auth                                                               */
    /* ------------------------------------------------------------------ */
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    /* ------------------------------------------------------------------ */
    /* Validate body                                                      */
    /* ------------------------------------------------------------------ */
    const { title, content, category, postType, tags } = await request.json()
    if (!content || typeof content !== "string" || !content.trim()) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 })
    }

    /* ------------------------------------------------------------------ */
    /* Insert post                                                        */
    /* ------------------------------------------------------------------ */
    const [newPost] = await sql`
      INSERT INTO community_posts (
        user_id,
        title,
        content,
        category,
        post_type,
        tags
      ) VALUES (
        ${payload.userId},
        ${title ?? null},
        ${content.trim()},
        ${category ?? "general"},
        ${postType ?? "post"},
        ${tags ?? []}
      )
      RETURNING *;
    `

    return NextResponse.json({ post: newPost }, { status: 201 })
  } catch (error) {
    console.error("Create post error:", error)
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 })
  }
}
