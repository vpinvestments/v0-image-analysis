import { cookies } from "next/headers"
import { db } from "./database"

const SESSION_COOKIE_NAME = "vp_session"

export async function createUserSession(userId: string) {
  try {
    console.log("=== CREATING SESSION ===")
    console.log("Creating session for user:", userId)

    const session = await db.createSession(userId)
    console.log("Session created in database:", session.id)

    // Set the session cookie
    const cookieStore = cookies()
    cookieStore.set(SESSION_COOKIE_NAME, session.id, {
      httpOnly: true,
      path: "/",
      secure: false, // Set to false for development
      maxAge: 60 * 60 * 24 * 7, // 1 week
      sameSite: "lax",
    })

    console.log("Session cookie set successfully")
    console.log("=== SESSION CREATION COMPLETE ===")
    return session
  } catch (error) {
    console.error("=== SESSION CREATION ERROR ===", error)
    throw error
  }
}

export async function getUserFromSession() {
  try {
    console.log("=== GETTING USER FROM SESSION ===")
    const cookieStore = cookies()
    const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value

    if (!sessionId) {
      console.log("No session cookie found")
      return null
    }

    console.log("Found session cookie:", sessionId)

    const session = await db.getSessionById(sessionId)

    if (!session) {
      console.log("Session not found in database")
      return null
    }

    if (new Date() > session.expiresAt) {
      console.log("Session expired")
      await db.deleteSession(session.id)
      cookieStore.delete(SESSION_COOKIE_NAME)
      return null
    }

    console.log("Valid session found, getting user...")
    const user = await db.getUserById(session.userId)

    if (!user) {
      console.log("User not found for session")
      return null
    }

    console.log("User retrieved successfully:", user.email)
    console.log("=== GET USER FROM SESSION COMPLETE ===")
    return user
  } catch (error) {
    console.error("=== GET USER FROM SESSION ERROR ===", error)
    return null
  }
}

export async function destroySession() {
  try {
    const cookieStore = cookies()
    const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value

    if (sessionId) {
      await db.deleteSession(sessionId)
      cookieStore.delete(SESSION_COOKIE_NAME)
    }
  } catch (error) {
    console.error("Error destroying session:", error)
  }
}
