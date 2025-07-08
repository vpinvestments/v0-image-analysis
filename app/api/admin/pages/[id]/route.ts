import { type NextRequest, NextResponse } from "next/server"
import { verifyAdminToken } from "@/lib/jwt"
import { getDatabase } from "@/lib/database"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token || !verifyAdminToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { title, slug, content, metaDescription, published } = await request.json()
    const pageId = params.id

    if (!title || !slug || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = getDatabase()
    const pageIndex = db.pages?.findIndex((p) => p.id === pageId)

    if (pageIndex === -1 || pageIndex === undefined) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 })
    }

    // Check if slug already exists (excluding current page)
    const existingPage = db.pages?.find((p) => p.slug === slug && p.id !== pageId)
    if (existingPage) {
      return NextResponse.json({ error: "Page with this slug already exists" }, { status: 400 })
    }

    const updatedPage = {
      ...db.pages[pageIndex],
      title,
      slug,
      content,
      metaDescription: metaDescription || "",
      published: published || false,
      updatedAt: new Date().toISOString(),
    }

    db.pages[pageIndex] = updatedPage

    return NextResponse.json({
      message: "Page updated successfully",
      page: updatedPage,
    })
  } catch (error) {
    console.error("Error updating page:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token || !verifyAdminToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const pageId = params.id
    const db = getDatabase()

    if (!db.pages) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 })
    }

    const pageIndex = db.pages.findIndex((p) => p.id === pageId)

    if (pageIndex === -1) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 })
    }

    db.pages.splice(pageIndex, 1)

    return NextResponse.json({ message: "Page deleted successfully" })
  } catch (error) {
    console.error("Error deleting page:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
