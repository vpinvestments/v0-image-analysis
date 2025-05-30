import { cookies } from "next/headers"
import { db } from "./database"

const SESSION_COOKIE_NAME = "user_session"

export async function createUserSession(userId: string) {
  try {
    const session = await db.createSession(userId)

    // Set cookie with simpler approach
    cookies().set({
      name: SESSION_COOKIE_NAME,
      value: session.id,
      httpOnly: true,
      secure: false, // Allow for development
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week,
    })

    return session
  } catch (error) {
    console.error("Session creation error:", error)
    throw error
  }
}

export async function getUserFromSession() {
  try {
    const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value

    if (!sessionId) {
      return null
    }

    const session = await db.getSessionById(sessionId)
    if (!session || new Date() > session.expiresAt) {
      return null
    }

    return db.getUserById(session.userId)
  } catch (error) {
    console.error("Get user error:", error)
    return null
  }
}

export async function destroySession() {
  cookies().delete(SESSION_COOKIE_NAME)
}
