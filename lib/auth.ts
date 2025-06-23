import { cookies } from "next/headers"
import { verifyToken } from "./jwt"
import { db } from "./database"
import { redirect } from "next/navigation"

export async function getUserFromSession() {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get("auth-token")?.value

    if (!token) {
      return null
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return null
    }

    const user = await db.getUserById(decoded.userId)
    return user
  } catch (error) {
    console.error("Error getting user from session:", error)
    return null
  }
}

export async function createSession(token: string) {
  const cookieStore = cookies()
  cookieStore.set("auth-token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  })
}

export async function destroySession() {
  const cookieStore = cookies()
  cookieStore.delete("auth-token")
}

/**
 * Ensures the request is authenticated.
 * – If the user is not signed in and `redirectTo` is provided, the request is redirected.
 * – Otherwise an `Unauthenticated` error is thrown.
 *
 * Returns the authenticated user object when successful.
 */
export async function verifyAuth(options: { redirectTo?: string } = {}) {
  const user = await getUserFromSession()

  if (!user) {
    if (options.redirectTo) {
      redirect(options.redirectTo)
      // `redirect()` never returns
      return undefined
    }
    throw new Error("Unauthenticated")
  }

  return user
}
</merged_code>
