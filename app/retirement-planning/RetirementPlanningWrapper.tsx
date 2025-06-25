"use client"

import dynamic from "next/dynamic"
import { Suspense } from "react"
import RetirementPlanningLoading from "./loading"

/*  Dynamically load the heavy client bundle on the client only */
const RetirementPlanningClient = dynamic(() => import("./RetirementPlanningClient"), {
  ssr: false,
  loading: () => <RetirementPlanningLoading />,
})

export default function RetirementPlanningWrapper() {
  return (
    <Suspense fallback={<RetirementPlanningLoading />}>
      <RetirementPlanningClient />
    </Suspense>
  )
}
