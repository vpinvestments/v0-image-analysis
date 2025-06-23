"use client"

import { useEffect, useState } from "react"
import { MobilePortfolio } from "@/components/mobile/MobilePortfolio"

const PortfolioPage = () => {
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
    return <MobilePortfolio />
  }

  return <div>{/* Existing portfolio content goes here */}</div>
}

export default PortfolioPage
