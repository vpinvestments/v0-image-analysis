import type { Metadata } from "next"
import { FluidContainer } from "@/components/fluid-container"
import CryptoConverterClient from "./CryptoConverterClient"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Cryptocurrency Converter | VP Investments",
  description: "Convert between cryptocurrencies and fiat currencies with real-time rates",
}

export default function CryptoConverterPage() {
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
          <span className="text-gray-900 font-medium">Crypto Converter</span>
        </nav>
      </div>
      <FluidContainer className="py-8">
        <CryptoConverterClient />
      </FluidContainer>
    </>
  )
}
