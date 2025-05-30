import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, investmentExperience, riskTolerance } = await request.json()

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters long" }, { status: 400 })
    }

    const existingUser = await db.getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 400 })
    }

    const user = await db.createUser({
      email,
      password,
      name,
      investmentExperience: investmentExperience || "beginner",
      riskTolerance: riskTolerance || "medium",
    })

    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json({
      success: true,
      message: "Account created successfully!",
      user: userWithoutPassword,
    })
  } catch (error) {
    return NextResponse.json({ error: "Registration failed" }, { status: 500 })
  }
}
