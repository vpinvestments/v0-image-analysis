import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category") || "all"
    const limit = Number(searchParams.get("limit") || "20")

    // Get published news articles
    let articles = await db.getPublishedNewsArticles()

    // Filter by category if specified
    if (category !== "all") {
      articles = articles.filter((article) => article.category?.toLowerCase() === category.toLowerCase())
    }

    // Sort by publication date (newest first)
    articles.sort(
      (a, b) => new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime(),
    )

    // Limit results
    const limitedArticles = articles.slice(0, limit)

    // Get unique categories
    const categories = [...new Set(articles.map((article) => article.category))]

    return NextResponse.json({
      articles: limitedArticles,
      total: articles.length,
      categories,
      lastUpdated: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error fetching news articles:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch news articles",
        articles: [],
        total: 0,
        categories: [],
        lastUpdated: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}
