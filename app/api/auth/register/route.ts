import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { createUserSession } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, name, investmentExperience, riskTolerance } = body

    // Basic validation
    if (!email || !password || !name) {
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await db.getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 400 })
    }

    // Create user
    // In a real app, you would hash the password before storing it
    const user = await db.createUser({
      email,
      password, // Should be hashed in production
      name,
      investmentExperience: investmentExperience || "beginner",
      riskTolerance: riskTolerance || "medium",
    })

    // Create session
    await createUserSession(user.id)

    // Return user without password
    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json(userWithoutPassword)
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "An error occurred during registration" }, { status: 500 })
  }
}
