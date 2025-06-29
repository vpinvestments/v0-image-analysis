import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/jwt"
import { db } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    console.log("📋 KYC SUBMIT: Starting KYC submission...")

    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("📋 KYC SUBMIT: No authorization header")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const payload = verifyToken(token)

    if (!payload) {
      console.log("📋 KYC SUBMIT: Invalid token")
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    console.log("📋 KYC SUBMIT: Token verified for user:", payload.userId)

    const kycData = await request.json()
    console.log("📋 KYC SUBMIT: Received KYC data for:", kycData.firstName, kycData.lastName)

    // Validate required fields
    const requiredFields = [
      "firstName",
      "lastName",
      "dateOfBirth",
      "nationality",
      "countryOfResidence",
      "documentType",
      "documentNumber",
      "documentIssueDate",
      "documentExpiryDate",
      "documentIssuingCountry",
      "streetAddress",
      "city",
      "postalCode",
      "country",
      "addressProofType",
      "employmentStatus",
      "occupation",
      "annualIncome",
      "sourceOfFunds",
      "investmentPurpose",
      "expectedInvestmentAmount",
      "termsAccepted",
      "privacyPolicyAccepted",
    ]

    const missingFields = requiredFields.filter((field) => !kycData[field])
    if (missingFields.length > 0) {
      console.log("📋 KYC SUBMIT: Missing required fields:", missingFields)
      return NextResponse.json(
        {
          error: "Missing required fields",
          missingFields,
        },
        { status: 400 },
      )
    }

    // Validate file uploads
    if (!kycData.idDocumentFile) {
      console.log("📋 KYC SUBMIT: Missing ID document file")
      return NextResponse.json(
        {
          error: "ID document file is required",
        },
        { status: 400 },
      )
    }

    if (!kycData.addressProofFile) {
      console.log("📋 KYC SUBMIT: Missing address proof file")
      return NextResponse.json(
        {
          error: "Address proof file is required",
        },
        { status: 400 },
      )
    }

    if (!kycData.selfieFile) {
      console.log("📋 KYC SUBMIT: Missing selfie file")
      return NextResponse.json(
        {
          error: "Selfie file is required",
        },
        { status: 400 },
      )
    }

    // Update user with KYC data
    const updatedUser = await db.updateUserKYC(payload.userId, kycData)

    if (!updatedUser) {
      console.log("📋 KYC SUBMIT: User not found:", payload.userId)
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    console.log("📋 KYC SUBMIT: ✅ KYC submitted successfully for:", updatedUser.email)

    return NextResponse.json({
      success: true,
      message: "KYC information submitted successfully. Your application is now under review.",
      kycStatus: updatedUser.kycStatus,
    })
  } catch (error) {
    console.error("📋 KYC SUBMIT: ❌ Error:", error)
    return NextResponse.json(
      {
        error: "Failed to submit KYC information",
      },
      { status: 500 },
    )
  }
}
