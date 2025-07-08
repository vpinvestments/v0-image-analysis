"use client"

import { useTheme } from "@/lib/theme-context"
import RetirementPlanningClient from "./RetirementPlanningClient"

export default function RetirementPlanningWrapper() {
  const { theme } = useTheme()

  return (
    <div
      className={`min-h-screen ${theme === "dark" ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 via-white to-purple-50"}`}
    >
      <RetirementPlanningClient />
    </div>
  )
}
