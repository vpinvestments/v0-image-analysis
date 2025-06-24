import type { Metadata } from "next"
import DerivativesFuturesClient from "./DerivativesFuturesClient"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Derivatives & Futures Analytics | VP Investments",
  description:
    "Comprehensive cryptocurrency derivatives and futures market analysis with real-time data, open interest tracking, funding rates, liquidations, and options analytics across multiple exchanges.",
  keywords:
    "crypto derivatives, futures trading, options analytics, open interest, funding rates, liquidations, volatility surface, term structure",
}

export default function DerivativesFuturesPage() {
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
          <span className="text-gray-900 font-medium">Derivatives & Futures</span>
        </nav>
      </div>
      <DerivativesFuturesClient />
    </>
  )
}
