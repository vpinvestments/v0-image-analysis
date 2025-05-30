import { redirect } from "next/navigation"
import { getUserFromSession } from "@/lib/auth"
import AdminDashboard from "./AdminDashboard"

export default async function AdminPage() {
  const user = await getUserFromSession()

  if (!user) {
    redirect("/login?redirect=/admin")
  }

  if (user.email !== "admin@vpinvestments.com") {
    redirect("/")
  }

  return <AdminDashboard user={user} />
}
