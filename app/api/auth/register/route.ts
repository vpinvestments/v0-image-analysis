import { type NextRequest, NextResponse } from "next/server"

interface RegisterBody {
  email?: string
  password?: string
  name?: string
}

/**
 * POST /api/auth/register
 * Very simple placeholder implementation.
 * 1. Accepts JSON with { email, password, name }
 * 2. Performs minimal validation
 * 3.  Returns 201 on success, 400 on bad input
 *
 * NOTE:  Replace with real registration logic (DB insert, hashing, etc.)
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as RegisterBody

    if (!body.email || !body.password || !body.name) {
      return NextResponse.json({ error: "email, password and name are required" }, { status: 400 })
    }

    // TODO: insert user into database, hash password, send verification email, etc.
    // For now, just echo back success.

    return NextResponse.json({ success: true, message: "User registered (stub response)" }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 })
  }
}

/* Optional: Handle other HTTP verbs */
export function GET() {
  return NextResponse.json({ error: "Method Not Allowed" }, { status: 405, headers: { Allow: "POST" } })
}
