import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { createToken } from "@/lib/jwt"

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, investmentExperience, riskTolerance } = await request.json()

    console.log("Registration attempt for:", email)

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await db.getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 409 })
    }

    // Create new user
    const newUser = await db.createUser({
      email,
      password,
      name,
      investmentExperience: investmentExperience || "beginner",
      riskTolerance: riskTolerance || "medium",
    })

    // Create JWT token
    const token = createToken({
      userId: newUser.id,
      email: newUser.email,
      isAdmin: false,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    })

    const { password: _, ...userWithoutPassword } = newUser

    console.log("Registration successful for:", newUser.email)

    return NextResponse.json({
      success: true,
      token,
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Registration failed" }, { status: 500 })
  }
}
