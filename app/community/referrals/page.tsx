import type { Metadata } from "next"
import ReferralsClient from "./ReferralsClient"

export const metadata: Metadata = {
  title: "Referral Program - VP Investments Community",
  description: "Earn rewards by inviting friends to join VP Investments. Get up to 30% commission on referrals.",
}

export default function ReferralsPage() {
  return <ReferralsClient />
}
