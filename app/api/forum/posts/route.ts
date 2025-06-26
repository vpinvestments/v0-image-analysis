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

    // Build the base query
    const whereConditions = []
    const queryParams = []

    // Add category filter
    if (category && category !== "all") {
      whereConditions.push(`fc.slug = $${queryParams.length + 1}`)
      queryParams.push(category)
    }

    // Add search filter
    if (search) {
      whereConditions.push(`(fp.title ILIKE $${queryParams.length + 1} OR fp.content ILIKE $${queryParams.length + 1})`)
      queryParams.push(`%${search}%`)
    }

    const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(" AND ")}` : ""

    // Build ORDER clause
    let orderClause = ""
    switch (sort) {
      case "popular":
        orderClause = `ORDER BY fp.likes_count DESC, fp.created_at DESC`
        break
      case "replies":
        orderClause = `ORDER BY fp.replies_count DESC, fp.created_at DESC`
        break
      case "views":
        orderClause = `ORDER BY fp.views_count DESC, fp.created_at DESC`
        break
      default:
        orderClause = `ORDER BY fp.is_pinned DESC, fp.created_at DESC`
    }

    // Simplified query to avoid complex JOINs that might be causing issues
    const query = `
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
        fc.name as category_name,
        fc.slug as category_slug,
        fc.icon as category_icon,
        '[]'::json as author_badges
      FROM forum_posts fp
      JOIN users u ON fp.user_id = u.id
      LEFT JOIN forum_categories fc ON fp.category_id = fc.id
      ${whereClause}
      ${orderClause}
      LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}
    `

    queryParams.push(limit, offset)

    console.log("Executing query:", query)
    console.log("With params:", queryParams)

    const result = await sql(query, queryParams)
    console.log("Query result:", result.length, "posts found")

    return NextResponse.json({
      posts: result,
      page,
      limit,
      total: result.length,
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

    const insertQuery = `
      INSERT INTO forum_posts (user_id, category_id, title, content, slug, tags)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `

    const result = await sql(insertQuery, [
      payload.userId,
      categoryId || null,
      title,
      content,
      slug,
      JSON.stringify(tags || []),
    ])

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
