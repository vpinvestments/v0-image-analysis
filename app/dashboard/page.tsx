"use client"

import { useEffect, useState } from "react"
import { MobileDashboard } from "@/components/mobile/MobileDashboard"

const DashboardPage = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  if (isMobile) {
    return <MobileDashboard />
  }

  return <div>{/* Existing dashboard content goes here */}</div>
}

export default DashboardPage
