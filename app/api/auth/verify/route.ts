import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    console.log("🔐 VERIFY: Starting token verification...")

    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("🔐 VERIFY: No authorization header")
      return NextResponse.json({ error: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    console.log("🔐 VERIFY: Token length:", token.length)

    const payload = verifyToken(token)
    if (!payload) {
      console.log("🔐 VERIFY: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    console.log("🔐 VERIFY: Token payload:", { userId: payload.userId, email: payload.email })

    // Get fresh user data from database
    const user = await db.getUserById(payload.userId)
    if (!user) {
      console.log("🔐 VERIFY: User not found in database")
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    console.log("🔐 VERIFY: ✅ User verified:", {
      email: user.email,
      kycStatus: user.kycStatus,
      isAdmin: user.isAdmin,
      hasKycData: !!user.kycData,
    })

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        kycStatus: user.kycStatus,
        kycData: user.kycData,
        isAdmin: user.isAdmin,
        createdAt: user.createdAt,
      },
    })
  } catch (error) {
    console.error("🔐 VERIFY: ❌ Token verification error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
