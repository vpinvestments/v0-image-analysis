import { Suspense } from "react"
import OnChainAnalyticsClient from "./OnChainAnalyticsClient"
import OnChainAnalyticsLoading from "./loading"
import Link from "next/link"

export const metadata = {
  title: "On-Chain Analytics | VP Investments",
  description:
    "Comprehensive blockchain metrics, network analysis, DeFi analytics, whale tracking, and market sentiment data.",
  keywords: "blockchain analytics, on-chain data, DeFi metrics, whale tracking, network health, crypto sentiment",
}

export default function OnChainAnalyticsPage() {
  return (
    <>
      {/* Breadcrumb Navigation */}
      <div className="w-full px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav className="flex items-center space-x-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <span>-</span>
          <span className="text-gray-400">Market Data</span>
          <span>-</span>
          <span className="text-gray-900 font-medium">On-Chain Analytics</span>
        </nav>
      </div>
      <Suspense fallback={<OnChainAnalyticsLoading />}>
        <OnChainAnalyticsClient />
      </Suspense>
    </>
  )
}
