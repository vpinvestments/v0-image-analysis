import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db, type KYCData } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const payload = verifyToken(token)

    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const kycData = await request.json()

    // Add submission timestamp
    const kycDataWithTimestamp: KYCData = {
      ...kycData,
      submittedAt: new Date(),
    }

    const updatedUser = await db.updateUserKYC(payload.userId, kycDataWithTimestamp)

    if (!updatedUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      message: "KYC data submitted successfully",
      kycStatus: updatedUser.kycStatus,
    })
  } catch (error) {
    console.error("KYC submission error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
