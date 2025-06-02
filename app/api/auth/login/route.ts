import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { createToken } from "@/lib/jwt"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    console.log("Login attempt for:", email)

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    const user = await db.getUserByEmail(email)

    console.log("User found:", !!user)
    console.log("Password match:", user ? user.password === password : false)

    if (!user || user.password !== password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Create JWT token
    const token = createToken({
      userId: user.id,
      email: user.email,
      isAdmin: user.isAdmin || false,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    })

    const { password: _, ...userWithoutPassword } = user

    console.log("Login successful for:", user.email)

    return NextResponse.json({
      success: true,
      token,
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
