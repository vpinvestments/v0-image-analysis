import { redirect } from "next/navigation"
import { getUserFromSession } from "@/lib/auth"
import DashboardClient from "./DashboardClient"

export default async function DashboardPage() {
  try {
    const user = await getUserFromSession()

    if (!user) {
      redirect("/login")
    }

    return <DashboardClient user={user} />
  } catch (error) {
    console.error("Dashboard error:", error)
    redirect("/login")
  }
}
