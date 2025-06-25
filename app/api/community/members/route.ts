import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

/**
 * Create a one-off Neon client for server-side usage.
 * No pooling is needed in Next.js App Router route handlers.
 */
const sql = neon(process.env.DATABASE_URL!)

/**
 * GET /api/community/members
 *
 * Query parameters:
 *  - page   (default 1)
 *  - limit  (default 20)
 *  - sort   recent | active | popular
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const page = Number.parseInt(searchParams.get("page") ?? "1", 10)
    const limit = Number.parseInt(searchParams.get("limit") ?? "20", 10)
    const sort = searchParams.get("sort") ?? "recent"

    const offset = (page - 1) * limit

    /* ------------------------------------------------------------------ */
    /* Whitelist sort options to avoid SQL-injection on the ORDER BY part */
    /* ------------------------------------------------------------------ */
    const orderByClause =
      sort === "active"
        ? "post_count DESC, u.created_at DESC"
        : sort === "popular"
          ? "total_likes DESC, u.created_at DESC"
          : "u.created_at DESC" // recent

    /* ------------------------------------------------------------------ */
    /* Main members query using tagged template                           */
    /* ------------------------------------------------------------------ */
    const members = await sql`
      SELECT 
        u.id,
        u.name,
        u.email,
        u.avatar_url,
        u.created_at,
        COALESCE(stats.post_count, 0)        AS post_count,
        COALESCE(stats.total_likes, 0)       AS total_likes,
        COALESCE(stats.total_comments, 0)    AS total_comments,
        COALESCE(follow_stats.followers, 0)  AS followers_count,
        COALESCE(follow_stats.following, 0)  AS following_count
      FROM users u
      LEFT JOIN (
        SELECT
          user_id,
          COUNT(*)::int            AS post_count,
          COALESCE(SUM(likes_count), 0)::int    AS total_likes,
          COALESCE(SUM(comments_count), 0)::int AS total_comments
        FROM community_posts
        GROUP BY user_id
      ) stats ON stats.user_id = u.id
      LEFT JOIN (
        SELECT
          u.id AS user_id,
          COUNT(f1.id)::int AS followers,
          COUNT(f2.id)::int AS following
        FROM users u
        LEFT JOIN community_follows f1 ON u.id = f1.following_id
        LEFT JOIN community_follows f2 ON u.id = f2.follower_id
        GROUP BY u.id
      ) follow_stats ON follow_stats.user_id = u.id
      WHERE COALESCE(u.is_admin, FALSE) = FALSE
      ORDER BY ${sql.unsafe(orderByClause)}
      LIMIT ${limit}
      OFFSET ${offset}
    `

    /* ------------------------------------------------------------------ */
    /* Total count for pagination                                         */
    /* ------------------------------------------------------------------ */
    const totalResult = await sql`
      SELECT COUNT(*)::int AS count 
      FROM users 
      WHERE COALESCE(is_admin, FALSE) = FALSE
    `

    const total = totalResult[0]?.count || 0

    return NextResponse.json({
      members: members || [],
      page,
      limit,
      total,
    })
  } catch (err) {
    console.error("Get members error:", err)
    return NextResponse.json({ error: "Failed to fetch members" }, { status: 500 })
  }
}
