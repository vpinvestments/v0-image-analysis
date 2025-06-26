import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { verifyToken } from "@/lib/jwt"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const category = searchParams.get("category")
    const search = searchParams.get("search")
    const sort = searchParams.get("sort") || "recent"
    const offset = (page - 1) * limit

    let whereClause = sql``
    let orderClause = sql``

    // Build WHERE clause
    const conditions = []
    if (category && category !== "all") {
      conditions.push(sql`fc.slug = ${category}`)
    }
    if (search) {
      conditions.push(sql`(fp.title ILIKE ${`%${search}%`} OR fp.content ILIKE ${`%${search}%`})`)
    }

    if (conditions.length > 0) {
      whereClause = sql`WHERE ${sql.join(conditions, sql` AND `)}`
    }

    // Build ORDER clause
    switch (sort) {
      case "popular":
        orderClause = sql`ORDER BY fp.likes_count DESC, fp.created_at DESC`
        break
      case "replies":
        orderClause = sql`ORDER BY fp.replies_count DESC, fp.created_at DESC`
        break
      case "views":
        orderClause = sql`ORDER BY fp.views_count DESC, fp.created_at DESC`
        break
      default:
        orderClause = sql`ORDER BY fp.is_pinned DESC, fp.created_at DESC`
    }

    const posts = await sql`
      SELECT 
        fp.*,
        u.name as author_name,
        u.avatar_url as author_avatar,
        fc.name as category_name,
        fc.slug as category_slug,
        fc.icon as category_icon,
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
      FROM forum_posts fp
      JOIN users u ON fp.user_id = u.id
      LEFT JOIN forum_categories fc ON fp.category_id = fc.id
      LEFT JOIN user_badges ub ON u.id = ub.user_id
      LEFT JOIN community_badges cb ON ub.badge_id = cb.id
      ${whereClause}
      GROUP BY fp.id, u.name, u.avatar_url, fc.name, fc.slug, fc.icon
      ${orderClause}
      LIMIT ${limit} OFFSET ${offset}
    `

    return NextResponse.json({ posts, page, limit })
  } catch (error) {
    console.error("Get forum posts error:", error)
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const { title, content, categoryId, tags } = await request.json()

    if (!title || !content) {
      return NextResponse.json({ error: "Title and content are required" }, { status: 400 })
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .substring(0, 100)

    const [post] = await sql`
      INSERT INTO forum_posts (user_id, category_id, title, content, slug, tags)
      VALUES (${payload.userId}, ${categoryId}, ${title}, ${content}, ${slug}, ${tags || []})
      RETURNING *
    `

    return NextResponse.json({ post }, { status: 201 })
  } catch (error) {
    console.error("Create forum post error:", error)
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 })
  }
}
