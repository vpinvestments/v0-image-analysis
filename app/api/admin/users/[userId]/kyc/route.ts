import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    console.log("🔍 ADMIN KYC GET: Fetching KYC data for user:", params.userId)

    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("🔍 ADMIN KYC GET: No authorization header")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const payload = verifyToken(token)

    if (!payload) {
      console.log("🔍 ADMIN KYC GET: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    // Verify admin access
    const adminUser = await db.getUserById(payload.userId)
    if (!adminUser || !adminUser.isAdmin) {
      console.log("🔍 ADMIN KYC GET: User is not admin:", payload.userId)
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    // Get user and KYC data
    const user = await db.getUserById(params.userId)
    if (!user) {
      console.log("🔍 ADMIN KYC GET: User not found:", params.userId)
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    console.log("🔍 ADMIN KYC GET: ✅ Found user:", user.email, "KYC Status:", user.kycStatus)

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        kycStatus: user.kycStatus,
        kycData: user.kycData,
        createdAt: user.createdAt,
      },
    })
  } catch (error) {
    console.error("🔍 ADMIN KYC GET: ❌ Error:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch KYC data",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    console.log("✅ ADMIN KYC PUT: Updating KYC status for user:", params.userId)

    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("✅ ADMIN KYC PUT: No authorization header")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const payload = verifyToken(token)

    if (!payload) {
      console.log("✅ ADMIN KYC PUT: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    // Verify admin access
    const adminUser = await db.getUserById(payload.userId)
    if (!adminUser || !adminUser.isAdmin) {
      console.log("✅ ADMIN KYC PUT: User is not admin:", payload.userId)
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const { status, rejectionReason } = await request.json()

    if (!["approved", "rejected", "pending"].includes(status)) {
      console.log("✅ ADMIN KYC PUT: Invalid status:", status)
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    console.log("✅ ADMIN KYC PUT: Updating status to:", status)

    // Update KYC status
    const updatedUser = await db.updateUserKYCStatus(params.userId, status, rejectionReason)

    if (!updatedUser) {
      console.log("✅ ADMIN KYC PUT: User not found:", params.userId)
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    console.log("✅ ADMIN KYC PUT: ✅ KYC status updated successfully for:", updatedUser.email)

    return NextResponse.json({
      success: true,
      message: `KYC ${status} successfully`,
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        kycStatus: updatedUser.kycStatus,
      },
    })
  } catch (error) {
    console.error("✅ ADMIN KYC PUT: ❌ Error:", error)
    return NextResponse.json(
      {
        error: "Failed to update KYC status",
      },
      { status: 500 },
    )
  }
}
