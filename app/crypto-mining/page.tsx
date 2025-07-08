import { Suspense } from "react"
import CryptoMiningClient from "./CryptoMiningClient"
import Loading from "./loading"
import Link from "next/link"

export const metadata = {
  title: "Crypto Mining Profitability | VP Investments",
  description:
    "Real-time cryptocurrency mining profitability calculator and analysis. Compare mining hardware, electricity costs, and potential profits.",
}

export default function CryptoMiningPage() {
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
          <span className="text-gray-900 font-medium">Crypto Mining</span>
        </nav>
      </div>
      <Suspense fallback={<Loading />}>
        <CryptoMiningClient />
      </Suspense>
    </>
  )
}
