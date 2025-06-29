import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db, type KYCData } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    console.log("🔐 KYC SUBMIT: Starting KYC submission...")

    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("🔐 KYC SUBMIT: No authorization header")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const payload = verifyToken(token)

    if (!payload) {
      console.log("🔐 KYC SUBMIT: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    console.log("🔐 KYC SUBMIT: Token verified for user:", payload.userId)

    const kycData = await request.json()
    console.log("🔐 KYC SUBMIT: Received KYC data:", {
      firstName: kycData.firstName,
      lastName: kycData.lastName,
      hasDocuments: !!(kycData.idDocumentFile || kycData.addressProofFile || kycData.selfieFile),
    })

    // Add submission timestamp
    const kycDataWithTimestamp: KYCData = {
      ...kycData,
      submittedAt: new Date(),
    }

    console.log("🔐 KYC SUBMIT: Updating user KYC data...")
    const updatedUser = await db.updateUserKYC(payload.userId, kycDataWithTimestamp)

    if (!updatedUser) {
      console.log("🔐 KYC SUBMIT: User not found")
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    console.log(
      "🔐 KYC SUBMIT: ✅ KYC submitted successfully for user:",
      updatedUser.email,
      "Status:",
      updatedUser.kycStatus,
    )

    return NextResponse.json({
      success: true,
      message: "KYC data submitted successfully",
      kycStatus: updatedUser.kycStatus,
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        kycStatus: updatedUser.kycStatus,
        kycData: updatedUser.kycData,
        isAdmin: updatedUser.isAdmin,
      },
    })
  } catch (error) {
    console.error("🔐 KYC SUBMIT: ❌ KYC submission error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
