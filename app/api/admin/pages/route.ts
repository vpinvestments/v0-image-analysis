import { type NextRequest, NextResponse } from "next/server"
import { verifyAdminToken } from "@/lib/jwt"
import { getDatabase } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token || !verifyAdminToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = getDatabase()
    const pages = db.pages || []

    return NextResponse.json({ pages })
  } catch (error) {
    console.error("Error fetching pages:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token || !verifyAdminToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { title, slug, content, metaDescription, published } = await request.json()

    if (!title || !slug || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = getDatabase()

    // Check if slug already exists
    const existingPage = db.pages?.find((p) => p.slug === slug)
    if (existingPage) {
      return NextResponse.json({ error: "Page with this slug already exists" }, { status: 400 })
    }

    const newPage = {
      id: Date.now().toString(),
      title,
      slug,
      content,
      metaDescription: metaDescription || "",
      published: published || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    if (!db.pages) {
      db.pages = []
    }

    db.pages.push(newPage)

    return NextResponse.json({
      message: "Page created successfully",
      page: newPage,
    })
  } catch (error) {
    console.error("Error creating page:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
