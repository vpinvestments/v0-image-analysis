import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

// Handle GET requests (from auth context)
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    console.log("GET verify - token received:", token ? "Present" : "Missing")

    const decoded = verifyToken(token)
    if (!decoded) {
      console.log("GET verify - token invalid")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    console.log("GET verify - decoded:", { userId: decoded.userId })

    const user = await db.getUserById(decoded.userId)
    if (!user) {
      console.log("GET verify - user not found")
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const { password: _, ...userWithoutPassword } = user
    console.log("GET verify - success for user:", user.email)

    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("GET verify error:", error)
    return NextResponse.json({ error: "Verification failed" }, { status: 500 })
  }
}

// Handle POST requests (existing functionality)
export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()

    if (!token) {
      return NextResponse.json({ error: "Token required" }, { status: 400 })
    }

    console.log("POST verify - token received:", token ? "Present" : "Missing")

    const decoded = verifyToken(token)
    if (!decoded) {
      console.log("POST verify - token invalid")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const user = await db.getUserById(decoded.userId)
    if (!user) {
      console.log("POST verify - user not found")
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const { password: _, ...userWithoutPassword } = user
    console.log("POST verify - success for user:", user.email)

    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("POST verify error:", error)
    return NextResponse.json({ error: "Verification failed" }, { status: 500 })
  }
}
