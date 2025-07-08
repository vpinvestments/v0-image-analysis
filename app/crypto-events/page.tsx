import { Suspense } from "react"
import CryptoEventsClient from "./CryptoEventsClient"
import Loading from "./loading"
import Link from "next/link"

export const metadata = {
  title: "Cryptocurrency Events Calendar | VP Investments",
  description:
    "Stay updated with important cryptocurrency events, announcements, and milestones. Real-time calendar with filtering and search capabilities.",
  keywords: "cryptocurrency events, crypto calendar, blockchain events, crypto announcements, cryptocurrency news",
}

export default function CryptoEventsPage() {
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
          <span className="text-gray-900 font-medium">Crypto Events</span>
        </nav>
      </div>
      <Suspense fallback={<Loading />}>
        <CryptoEventsClient />
      </Suspense>
    </>
  )
}
