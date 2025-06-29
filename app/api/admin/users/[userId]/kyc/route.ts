import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    console.log("🔐 ADMIN KYC GET: Starting KYC fetch for user:", params.userId)

    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("🔐 ADMIN KYC GET: No authorization header")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.split(" ")[1]
    const payload = verifyToken(token)

    if (!payload || !payload.userId) {
      console.log("🔐 ADMIN KYC GET: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const admin = await db.getUserById(payload.userId)

    if (!admin || !admin.isAdmin) {
      console.log("🔐 ADMIN KYC GET: User is not admin:", admin?.email)
      return NextResponse.json({ error: "Not an admin" }, { status: 403 })
    }

    const userId = params.userId
    const user = await db.getUserById(userId)

    if (!user) {
      console.log("🔐 ADMIN KYC GET: User not found:", userId)
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    console.log("🔐 ADMIN KYC GET: ✅ Returning KYC data for user:", user.email, "Status:", user.kycStatus)
    console.log("🔐 ADMIN KYC GET: Has KYC Data:", !!user.kycData)

    // Return user KYC data
    return NextResponse.json({
      userId: user.id,
      email: user.email,
      name: user.name,
      kycStatus: user.kycStatus || "not_started",
      kycData: user.kycData || null,
    })
  } catch (error) {
    console.error("🔐 ADMIN KYC GET: ❌ Error fetching user KYC:", error)
    return NextResponse.json({ error: "Failed to fetch user KYC data" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    console.log("🔐 ADMIN KYC PUT: Starting KYC status update for user:", params.userId)

    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("🔐 ADMIN KYC PUT: No authorization header")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.split(" ")[1]
    const payload = verifyToken(token)

    if (!payload || !payload.userId) {
      console.log("🔐 ADMIN KYC PUT: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const admin = await db.getUserById(payload.userId)

    if (!admin || !admin.isAdmin) {
      console.log("🔐 ADMIN KYC PUT: User is not admin:", admin?.email)
      return NextResponse.json({ error: "Not an admin" }, { status: 403 })
    }

    const userId = params.userId
    const { status, rejectionReason } = await request.json()

    console.log("🔐 ADMIN KYC PUT: Updating status to:", status, "Reason:", rejectionReason)

    if (!status || !["approved", "rejected"].includes(status)) {
      console.log("🔐 ADMIN KYC PUT: Invalid status:", status)
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    if (status === "rejected" && !rejectionReason) {
      console.log("🔐 ADMIN KYC PUT: Rejection reason required")
      return NextResponse.json({ error: "Rejection reason required" }, { status: 400 })
    }

    const updatedUser = await db.updateKYCStatus(userId, status as "approved" | "rejected", admin.id, rejectionReason)

    if (!updatedUser) {
      console.log("🔐 ADMIN KYC PUT: User not found for update:", userId)
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    console.log(
      "🔐 ADMIN KYC PUT: ✅ KYC status updated for user:",
      updatedUser.email,
      "New status:",
      updatedUser.kycStatus,
    )

    return NextResponse.json({
      success: true,
      userId: updatedUser.id,
      kycStatus: updatedUser.kycStatus,
    })
  } catch (error) {
    console.error("🔐 ADMIN KYC PUT: ❌ Error updating KYC status:", error)
    return NextResponse.json({ error: "Failed to update KYC status" }, { status: 500 })
  }
}
