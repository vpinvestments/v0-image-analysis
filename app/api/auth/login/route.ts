import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { createToken } from "@/lib/jwt"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    const user = await db.getUserByEmail(email)
    if (!user || user.password !== password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = createToken({
      userId: user.id,
      email: user.email,
      isAdmin: !!user.is_admin,
    })

    const { password: _pw, ...userSafe } = user

    return NextResponse.json({ success: true, token, user: userSafe })
  } catch (err) {
    console.error("LOGIN API ERROR:", err)
    return NextResponse.json({ error: "Internal error" }, { status: 500 })
  }
}
