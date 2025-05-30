import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { verifyAdminToken } from "@/lib/jwt"

export async function GET(request: NextRequest) {
  try {
    // Verify admin token
    const token = request.headers.get("Authorization")?.split(" ")[1]
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = await verifyAdminToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get all news articles
    const articles = await db.getAllNewsArticles()
    return NextResponse.json({ articles })
  } catch (error) {
    console.error("Error fetching news articles:", error)
    return NextResponse.json({ error: "Failed to fetch news articles" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verify admin token
    const token = request.headers.get("Authorization")?.split(" ")[1]
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = await verifyAdminToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Create new article
    const data = await request.json()

    // Generate slug from title if not provided
    if (!data.slug) {
      data.slug = data.title
        .toLowerCase()
        .replace(/[^\w\s]/gi, "")
        .replace(/\s+/g, "-")
    }

    // Set current date as publishedAt if article is published
    if (data.isPublished && !data.publishedAt) {
      data.publishedAt = new Date()
    }

    // Set admin as creator
    data.createdBy = payload.userId

    const article = await db.createNewsArticle(data)
    return NextResponse.json({ article })
  } catch (error) {
    console.error("Error creating news article:", error)
    return NextResponse.json({ error: "Failed to create news article" }, { status: 500 })
  }
}
