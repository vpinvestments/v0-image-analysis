import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    console.log("🔐 ADMIN USERS: Starting users fetch...")

    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.split(" ")[1]
    const payload = verifyToken(token)

    if (!payload || !payload.userId) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const admin = await db.getUserById(payload.userId)

    if (!admin || !admin.isAdmin) {
      console.log("🔐 ADMIN USERS: User is not admin:", admin?.email)
      return NextResponse.json({ error: "Not an admin" }, { status: 403 })
    }

    console.log("🔐 ADMIN USERS: Admin verified, fetching users...")

    const users = await db.getAllUsersAsync()

    console.log("🔐 ADMIN USERS: ✅ Fetched", users.length, "users")

    return NextResponse.json({
      success: true,
      users: users.map((user) => ({
        id: user.id,
        email: user.email,
        name: user.name,
        kycStatus: user.kycStatus,
        isAdmin: user.isAdmin,
        createdAt: user.createdAt,
      })),
    })
  } catch (error) {
    console.error("🔐 ADMIN USERS: ❌ Error fetching users:", error)
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
  }
}
