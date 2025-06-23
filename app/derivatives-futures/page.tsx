import type { Metadata } from "next"
import DerivativesFuturesClient from "./DerivativesFuturesClient"

export const metadata: Metadata = {
  title: "Derivatives & Futures Analytics | VP Investments",
  description:
    "Comprehensive cryptocurrency derivatives and futures market analysis with real-time data, open interest tracking, funding rates, liquidations, and options analytics across multiple exchanges.",
  keywords:
    "crypto derivatives, futures trading, options analytics, open interest, funding rates, liquidations, volatility surface, term structure",
}

export default function DerivativesFuturesPage() {
  return <DerivativesFuturesClient />
}
