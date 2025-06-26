import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    console.log("Fetching forum categories...")

    // Simple query to get categories with post counts
    const categories = await sql`
      SELECT 
        fc.id,
        fc.name,
        fc.description,
        fc.icon,
        fc.slug,
        COALESCE(COUNT(fp.id), 0)::integer as post_count,
        MAX(fp.created_at) as last_post_date
      FROM forum_categories fc
      LEFT JOIN forum_posts fp ON fc.id = fp.category_id
      GROUP BY fc.id, fc.name, fc.description, fc.icon, fc.slug
      ORDER BY fc.sort_order, fc.name
    `

    console.log("Categories fetched:", categories.length)

    return NextResponse.json({
      categories,
      success: true,
    })
  } catch (error) {
    console.error("Get forum categories error:", error)

    // Return fallback categories if database fails
    const fallbackCategories = [
      {
        id: "1",
        name: "General Discussion",
        description: "General crypto and trading discussions",
        icon: "💬",
        slug: "general",
        post_count: 0,
        last_post_date: null,
      },
      {
        id: "2",
        name: "Trading",
        description: "Trading strategies and market analysis",
        icon: "📈",
        slug: "trading",
        post_count: 0,
        last_post_date: null,
      },
      {
        id: "3",
        name: "Technical Analysis",
        description: "Chart analysis and indicators",
        icon: "📊",
        slug: "technical-analysis",
        post_count: 0,
        last_post_date: null,
      },
    ]

    return NextResponse.json({
      categories: fallbackCategories,
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    })
  }
}
