import type React from "react"
import { cn } from "@/lib/utils"

interface FluidContainerProps {
  children: React.ReactNode
  className?: string
  as?: React.ElementType
}

export function FluidContainer({ children, className, as: Component = "div" }: FluidContainerProps) {
  return <Component className={cn("w-full px-4 sm:px-6 lg:px-8 mx-auto", className)}>{children}</Component>
}
