import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    console.log("🔐 ADMIN USERS: Starting users fetch...")

    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("🔐 ADMIN USERS: No authorization header")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.split(" ")[1]
    const payload = verifyToken(token)

    if (!payload || !payload.userId) {
      console.log("🔐 ADMIN USERS: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const admin = await db.getUserById(payload.userId)

    if (!admin || !admin.isAdmin) {
      console.log("🔐 ADMIN USERS: User is not admin:", admin?.email)
      return NextResponse.json({ error: "Not an admin" }, { status: 403 })
    }

    const users = await db.getAllUsersAsync()
    console.log("🔐 ADMIN USERS: ✅ Returning", users.length, "users")

    // Return users with KYC status information
    const usersWithKYC = users.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      kycStatus: user.kycStatus || "not_started",
      isAdmin: user.isAdmin || false,
      createdAt: user.createdAt || new Date(),
    }))

    return NextResponse.json({
      success: true,
      users: usersWithKYC,
    })
  } catch (error) {
    console.error("🔐 ADMIN USERS: ❌ Error fetching users:", error)
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
  }
}
