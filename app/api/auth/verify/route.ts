import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

// Handle GET requests (from auth context)
export async function GET(request: NextRequest) {
  console.log("=== AUTH VERIFY GET REQUEST ===")

  try {
    const authHeader = request.headers.get("authorization")
    console.log("Auth header:", authHeader ? "Present" : "Missing")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("No valid auth header found")
      return NextResponse.json({ error: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    console.log("Extracted token length:", token.length)
    console.log("Token preview:", token.substring(0, 20) + "...")

    console.log("Attempting to verify token...")
    const decoded = verifyToken(token)
    console.log("Token decoded:", decoded ? "Success" : "Failed")

    if (!decoded) {
      console.log("Token verification failed")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    console.log("Decoded payload:", { userId: decoded.userId, email: decoded.email })

    console.log("Looking up user in database...")
    const user = await db.getUserById(decoded.userId)
    console.log("Database user lookup:", user ? "Found" : "Not found")

    if (!user) {
      console.log("User not found in database for ID:", decoded.userId)
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const { password: _, ...userWithoutPassword } = user
    console.log("Returning user data for:", user.email)

    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("GET verify error:", error)
    console.error("Error stack:", error instanceof Error ? error.stack : "No stack")
    return NextResponse.json(
      {
        error: "Verification failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

// Handle POST requests (existing functionality)
export async function POST(request: NextRequest) {
  console.log("=== AUTH VERIFY POST REQUEST ===")

  try {
    const body = await request.json()
    const { token } = body
    console.log("POST token received:", token ? "Present" : "Missing")

    if (!token) {
      return NextResponse.json({ error: "Token required" }, { status: 400 })
    }

    const decoded = verifyToken(token)
    console.log("POST token decoded:", decoded ? "Success" : "Failed")

    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const user = await db.getUserById(decoded.userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("POST verify error:", error)
    return NextResponse.json({ error: "Verification failed" }, { status: 500 })
  }
}
