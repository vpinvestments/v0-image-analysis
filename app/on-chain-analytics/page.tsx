import { Suspense } from "react"
import OnChainAnalyticsClient from "./OnChainAnalyticsClient"
import OnChainAnalyticsLoading from "./loading"

export const metadata = {
  title: "On-Chain Analytics | VP Investments",
  description:
    "Comprehensive blockchain metrics, network analysis, DeFi analytics, whale tracking, and market sentiment data.",
  keywords: "blockchain analytics, on-chain data, DeFi metrics, whale tracking, network health, crypto sentiment",
}

export default function OnChainAnalyticsPage() {
  return (
    <Suspense fallback={<OnChainAnalyticsLoading />}>
      <OnChainAnalyticsClient />
    </Suspense>
  )
}
