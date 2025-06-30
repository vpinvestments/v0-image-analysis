import { Suspense } from "react"
import ReferralsClient from "./ReferralsClient"
import ReferralsLoading from "./loading"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Referrals - VP Investments",
  description: "Manage your referrals and earn rewards",
}

export default function ReferralsPage() {
  return (
    <Suspense fallback={<ReferralsLoading />}>
      <ReferralsClient />
    </Suspense>
  )
}
