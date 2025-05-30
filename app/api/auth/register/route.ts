import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    console.log("=== REGISTRATION START ===")

    const body = await request.json()
    const { email, password, name, investmentExperience, riskTolerance } = body

    console.log("Registration data received:", {
      email,
      name,
      investmentExperience,
      riskTolerance,
      passwordLength: password?.length,
    })

    // Basic validation
    if (!email || !password || !name) {
      console.log("Validation failed: missing required fields")
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 })
    }

    if (password.length < 6) {
      console.log("Validation failed: password too short")
      return NextResponse.json({ error: "Password must be at least 6 characters long" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await db.getUserByEmail(email)
    if (existingUser) {
      console.log("User already exists with email:", email)
      return NextResponse.json({ error: "User with this email already exists" }, { status: 400 })
    }

    console.log("Creating new user...")

    // Create user
    const user = await db.createUser({
      email,
      password, // Storing plain text for demo - use hashing in production
      name,
      investmentExperience: investmentExperience || "beginner",
      riskTolerance: riskTolerance || "medium",
    })

    console.log("User created successfully:", { id: user.id, email: user.email })
    console.log("=== REGISTRATION SUCCESS ===")

    // Return success without password
    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json({
      success: true,
      message: "Account created successfully! Please sign in with your credentials.",
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("=== REGISTRATION ERROR ===", error)
    return NextResponse.json(
      {
        error: "An error occurred during registration. Please try again.",
      },
      { status: 500 },
    )
  }
}
