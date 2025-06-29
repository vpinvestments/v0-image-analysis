import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    console.log("👥 ADMIN USERS: Fetching all users...")

    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("👥 ADMIN USERS: No authorization header")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const payload = verifyToken(token)

    if (!payload) {
      console.log("👥 ADMIN USERS: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    // Verify admin access
    const adminUser = await db.getUserById(payload.userId)
    if (!adminUser || !adminUser.isAdmin) {
      console.log("👥 ADMIN USERS: User is not admin:", payload.userId)
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    console.log("👥 ADMIN USERS: Admin verified:", adminUser.email)

    // Get all users
    const users = await db.getAllUsers()
    console.log("👥 ADMIN USERS: ✅ Found", users.length, "users")

    // Return users with KYC status
    const usersWithKYC = users.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      kycStatus: user.kycStatus || "not_started",
      createdAt: user.createdAt,
      lastLogin: user.lastLogin,
      isAdmin: user.isAdmin,
      hasKYCData: !!(user.kycData && Object.keys(user.kycData).length > 0),
    }))

    return NextResponse.json({
      success: true,
      users: usersWithKYC,
    })
  } catch (error) {
    console.error("👥 ADMIN USERS: ❌ Error:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch users",
      },
      { status: 500 },
    )
  }
}
