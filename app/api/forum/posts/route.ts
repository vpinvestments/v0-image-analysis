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

    console.log("Forum posts API called with params:", { page, limit, category, search, sort })

    // Simple query without complex JOINs for better compatibility
    let baseQuery = `
      SELECT 
        fp.id,
        fp.title,
        fp.content,
        fp.created_at,
        fp.updated_at,
        fp.likes_count,
        fp.replies_count,
        fp.views_count,
        fp.is_pinned,
        fp.tags,
        u.name as author_name,
        u.avatar_url as author_avatar,
        COALESCE(fc.name, 'General') as category_name,
        COALESCE(fc.slug, 'general') as category_slug,
        COALESCE(fc.icon, '💬') as category_icon
      FROM forum_posts fp
      JOIN users u ON fp.user_id = u.id
      LEFT JOIN forum_categories fc ON fp.category_id = fc.id
    `

    const conditions = []
    const params = []

    // Add category filter
    if (category && category !== "all") {
      conditions.push(`fc.slug = $${params.length + 1}`)
      params.push(category)
    }

    // Add search filter
    if (search) {
      conditions.push(`(fp.title ILIKE $${params.length + 1} OR fp.content ILIKE $${params.length + 1})`)
      params.push(`%${search}%`)
    }

    if (conditions.length > 0) {
      baseQuery += ` WHERE ${conditions.join(" AND ")}`
    }

    // Add ordering
    switch (sort) {
      case "popular":
        baseQuery += ` ORDER BY fp.likes_count DESC, fp.created_at DESC`
        break
      case "replies":
        baseQuery += ` ORDER BY fp.replies_count DESC, fp.created_at DESC`
        break
      case "views":
        baseQuery += ` ORDER BY fp.views_count DESC, fp.created_at DESC`
        break
      default:
        baseQuery += ` ORDER BY fp.is_pinned DESC, fp.created_at DESC`
    }

    baseQuery += ` LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
    params.push(limit, offset)

    console.log("Executing query:", baseQuery)
    console.log("With params:", params)

    const result = await sql(baseQuery, params)

    // Transform the result to match expected format
    const posts = result.map((row: any) => ({
      ...row,
      author_badges: [], // Simplified for now
      tags: Array.isArray(row.tags) ? row.tags : row.tags ? JSON.parse(row.tags) : [],
    }))

    console.log("Query result:", posts.length, "posts found")

    return NextResponse.json({
      posts,
      page,
      limit,
      total: posts.length,
    })
  } catch (error) {
    console.error("Get forum posts error:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch posts",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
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

    console.log("Creating post with data:", { title, content, categoryId, tags, userId: payload.userId })

    const result = await sql`
      INSERT INTO forum_posts (user_id, category_id, title, content, slug, tags)
      VALUES (${payload.userId}, ${categoryId || null}, ${title}, ${content}, ${slug}, ${JSON.stringify(tags || [])})
      RETURNING *
    `

    console.log("Post created:", result[0])

    return NextResponse.json({ post: result[0] }, { status: 201 })
  } catch (error) {
    console.error("Create forum post error:", error)
    return NextResponse.json(
      {
        error: "Failed to create post",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
