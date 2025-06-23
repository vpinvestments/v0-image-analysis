import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { db } from "./database"

const SESSION_COOKIE_NAME = "user_session"

/**
 * Creates a new session row in the database and sets the session cookie.
 */
export async function createUserSession(userId: string) {
  try {
    const session = await db.createSession(userId)

    cookies().set({
      name: SESSION_COOKIE_NAME,
      value: session.id,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    })

    return session
  } catch (error) {
    console.error("Session creation error:", error)
    throw error
  }
}

/**
 * Returns the current authenticated user (or null if the session is invalid / missing).
 */
export async function getUserFromSession() {
  try {
    const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value
    if (!sessionId) return null

    const session = await db.getSessionById(sessionId)
    if (!session || new Date() > session.expiresAt) return null

    return db.getUserById(session.userId)
  } catch (error) {
    console.error("Get user error:", error)
    return null
  }
}

/**
 * Deletes the session cookie (client-side) so the user is effectively logged out.
 */
export function destroySession() {
  cookies().delete(SESSION_COOKIE_NAME)
}

/**
 * Ensures an authenticated user is present.
 * If no user is found it either:
 *  – redirects to options.redirectTo (if provided) or
 *  – throws an Error.
 *
 * Returns the user object when authentication succeeds.
 */
export async function verifyAuth(options: { redirectTo?: string } = {}) {
  const user = await getUserFromSession()

  if (!user) {
    if (options.redirectTo) {
      redirect(options.redirectTo)
      // redirect() never returns
      return undefined as never
    }
    throw new Error("Unauthenticated")
  }

  return user
}
