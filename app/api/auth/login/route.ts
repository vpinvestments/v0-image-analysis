import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { createUserSession } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    console.log("=== LOGIN API START ===")

    const body = await request.json()
    const { email, password } = body

    console.log("Login attempt for email:", email)

    // Basic validation
    if (!email || !password) {
      console.log("Validation failed: missing email or password")
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Find user
    console.log("Looking for user with email:", email)
    const user = await db.getUserByEmail(email)

    if (!user) {
      console.log("User not found for email:", email)
      console.log(
        "Available users:",
        db.getAllUsers().map((u) => ({ id: u.id, email: u.email })),
      )
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    console.log("User found:", { id: user.id, email: user.email })

    // Check password (plain text comparison for demo)
    console.log("Checking password...")
    if (user.password !== password) {
      console.log("Password mismatch")
      console.log("Expected:", user.password)
      console.log("Received:", password)
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    console.log("Password verified successfully")

    // Create session
    try {
      console.log("Creating session...")
      const session = await createUserSession(user.id)
      console.log("Session created successfully:", session.id)
    } catch (sessionError) {
      console.error("Session creation failed:", sessionError)
      return NextResponse.json({ error: "Failed to create session. Please try again." }, { status: 500 })
    }

    console.log("=== LOGIN API SUCCESS ===")

    // Return user without password
    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
      message: "Login successful",
    })
  } catch (error) {
    console.error("=== LOGIN API ERROR ===", error)
    return NextResponse.json(
      {
        error: "An error occurred during login. Please try again.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
