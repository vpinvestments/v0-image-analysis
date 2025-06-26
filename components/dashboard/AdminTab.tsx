"use client"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"

export function AdminTab({
  handleNavigateToAdmin,
}: {
  handleNavigateToAdmin: () => void
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Administrator Panel</h2>
      <Button onClick={handleNavigateToAdmin}>
        <Settings className="h-4 w-4 mr-1" />
        Open Admin Dashboard
      </Button>
    </div>
  )
}

export default AdminTab
