import { redirect } from "next/navigation"
import { getUserFromSession } from "@/lib/auth"
import DashboardClient from "./DashboardClient"

export default async function DashboardPage() {
  try {
    console.log("=== DASHBOARD PAGE ACCESS ===")

    const user = await getUserFromSession()

    if (!user) {
      console.log("No user found, redirecting to login")
      redirect("/login")
    }

    console.log("User found, rendering dashboard for:", user.email)
    console.log("=== DASHBOARD RENDER SUCCESS ===")

    return <DashboardClient user={user} />
  } catch (error) {
    console.error("=== DASHBOARD ERROR ===", error)
    redirect("/login")
  }
}
