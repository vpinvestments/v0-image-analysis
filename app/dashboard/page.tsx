import { redirect } from "next/navigation"
import { getUserFromSession } from "@/lib/auth"
import DashboardClient from "./DashboardClient"

export default async function DashboardPage() {
  try {
    console.log("Dashboard page: Getting user from session...")

    const user = await getUserFromSession()

    if (!user) {
      console.log("No user found, redirecting to login")
      redirect("/login")
    }

    console.log("User found, rendering dashboard for:", user.email)

    return <DashboardClient user={user} />
  } catch (error) {
    console.error("Dashboard page error:", error)
    // Instead of crashing, redirect to login
    redirect("/login?error=session_error")
  }
}
