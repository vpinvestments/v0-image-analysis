import type React from "react"
import { cn } from "@/lib/utils"

interface FluidContainerProps {
  children: React.ReactNode
  className?: string
  /**
   * `as` is still accepted for backward-compatibility,
   * but it is no longer used.
   * All content is rendered inside a plain <div>.
   */
  as?: React.ElementType
}

/**
 * A simple wrapper that provides horizontal padding and centers the content.
 * The dynamic `Component` element has been removed to avoid confusion and
 * keep the markup consistent.
 */
export function FluidContainer({ children, className }: FluidContainerProps) {
  return <div className={cn("w-full px-4 sm:px-6 lg:px-8 mx-auto", className)}>{children}</div>
}
