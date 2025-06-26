import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const categories = await sql`
      SELECT 
        fc.*,
        COUNT(fp.id) as post_count,
        MAX(fp.created_at) as last_post_date
      FROM forum_categories fc
      LEFT JOIN forum_posts fp ON fc.id = fp.category_id
      WHERE fc.is_active = true
      GROUP BY fc.id
      ORDER BY fc.sort_order, fc.name
    `

    return NextResponse.json({ categories })
  } catch (error) {
    console.error("Get forum categories error:", error)
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 })
  }
}
