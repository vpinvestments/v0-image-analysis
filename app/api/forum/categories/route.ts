import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    console.log("Fetching forum categories...")

    const categories = await sql`
      SELECT 
        fc.*,
        COUNT(fp.id) as post_count,
        MAX(fp.created_at) as last_post_date
      FROM forum_categories fc
      LEFT JOIN forum_posts fp ON fc.id = fp.category_id
      GROUP BY fc.id, fc.name, fc.description, fc.icon, fc.slug, fc.created_at
      ORDER BY fc.created_at ASC
    `

    console.log("Categories found:", categories.length)

    return NextResponse.json({ categories })
  } catch (error) {
    console.error("Get forum categories error:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch categories",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  try {
    const { name, description, icon, slug } = await request.json()

    if (!name || !description || !icon || !slug) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    const category = await sql`
      INSERT INTO forum_categories (name, description, icon, slug)
      VALUES (${name}, ${description}, ${icon}, ${slug})
      RETURNING *
    `

    return NextResponse.json({ category: category[0] }, { status: 201 })
  } catch (error) {
    console.error("Create forum category error:", error)
    return NextResponse.json(
      {
        error: "Failed to create category",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
