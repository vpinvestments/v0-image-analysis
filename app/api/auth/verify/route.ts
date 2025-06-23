import { NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)

    try {
      const decoded = verifyToken(token)
      console.log("Token verification - decoded:", { userId: decoded.userId, email: decoded.email })

      // Verify user still exists in database
      const user = await db.getUserById(decoded.userId)
      if (!user) {
        console.log("Token verification - user not found in database")
        return NextResponse.json({ error: "User not found" }, { status: 401 })
      }

      console.log("Token verification successful for user:", user.email)
      return NextResponse.json({
        valid: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          isAdmin: user.isAdmin,
        },
      })
    } catch (jwtError) {
      console.log("Token verification - JWT error:", jwtError)
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }
  } catch (error) {
    console.error("Token verification error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
