import { cookies } from "next/headers"
import { db } from "./database"

const SESSION_COOKIE_NAME = "session_id"

export async function createUserSession(userId: string) {
  const session = await db.createSession(userId)

  // Set the session cookie
  cookies().set({
    name: SESSION_COOKIE_NAME,
    value: session.id,
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    sameSite: "lax",
  })

  return session
}

export async function getUserFromSession() {
  try {
    const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value

    if (!sessionId) {
      return null
    }

    const session = await db.getSessionById(sessionId)

    if (!session || new Date() > session.expiresAt) {
      if (session) {
        await db.deleteSession(session.id)
      }
      cookies().delete(SESSION_COOKIE_NAME)
      return null
    }

    return db.getUserById(session.userId)
  } catch (error) {
    console.error("Error getting user from session:", error)
    return null
  }
}

export async function destroySession() {
  try {
    const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value

    if (sessionId) {
      await db.deleteSession(sessionId)
      cookies().delete(SESSION_COOKIE_NAME)
    }
  } catch (error) {
    console.error("Error destroying session:", error)
  }
}
