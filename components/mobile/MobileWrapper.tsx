"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { MobileNavigation } from "./MobileNavigation"

interface MobileWrapperProps {
  children: React.ReactNode
}

export function MobileWrapper({ children }: MobileWrapperProps) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  if (!isMobile) {
    return <>{children}</>
  }

  return (
    <>
      <MobileNavigation />
      <main className="lg:hidden">{children}</main>
    </>
  )
}
