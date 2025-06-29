import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"

export async function POST(request: NextRequest) {
  try {
    console.log("📁 UPLOAD: Starting file upload...")

    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("📁 UPLOAD: No authorization header")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const payload = verifyToken(token)

    if (!payload) {
      console.log("📁 UPLOAD: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    console.log("📁 UPLOAD: Token verified for user:", payload.userId)

    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      console.log("📁 UPLOAD: No file provided")
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    console.log("📁 UPLOAD: File received:", {
      name: file.name,
      size: file.size,
      type: file.type,
    })

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "application/pdf"]

    if (!allowedTypes.includes(file.type)) {
      console.log("📁 UPLOAD: Invalid file type:", file.type)
      return NextResponse.json(
        {
          error: "Invalid file type. Only JPEG, PNG, GIF, and PDF files are allowed.",
        },
        { status: 400 },
      )
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      console.log("📁 UPLOAD: File too large:", file.size)
      return NextResponse.json(
        {
          error: "File too large. Maximum size is 10MB.",
        },
        { status: 400 },
      )
    }

    // Convert file to base64 for storage (in a real app, you'd upload to cloud storage)
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const base64 = buffer.toString("base64")

    // Create a mock file URL (in production, this would be a real cloud storage URL)
    const fileId = `${Date.now()}-${Math.random().toString(36).substring(2)}`
    const fileUrl = `data:${file.type};base64,${base64}`

    console.log("📁 UPLOAD: ✅ File uploaded successfully:", {
      fileId,
      originalName: file.name,
      size: file.size,
      type: file.type,
    })

    return NextResponse.json({
      success: true,
      url: fileUrl,
      fileId,
      originalName: file.name,
      size: file.size,
      type: file.type,
    })
  } catch (error) {
    console.error("📁 UPLOAD: ❌ Upload error:", error)
    return NextResponse.json(
      {
        error: "Failed to upload file",
      },
      { status: 500 },
    )
  }
}
