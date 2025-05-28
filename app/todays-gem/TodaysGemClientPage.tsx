"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Clock, TrendingUp, BarChart2, DollarSign, Percent, AlertTriangle } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FluidContainer } from "@/components/fluid-container"

// This would normally come from an API, but for demo purposes we'll use static data
// In production, this would be fetched server-side and revalidated every 4 hours
async function getGemData() {
  // Simulating API fetch delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  return {
    name: "Solana",
    symbol: "SOL",
    currentPrice: 142.87,
    priceChange24h: 5.23,
    marketCap: 62453789012,
    volume24h: 3245678901,
    circulatingSupply: 437982651,
    totalSupply: 555000000,
    allTimeHigh: 259.96,
    allTimeHighDate: "2021-11-06T14:03:09.000Z",
    analysis: {
      technicalStrength: 8.2, // out of 10
      fundamentalStrength: 7.9, // out of 10
      communityScore: 8.5, // out of 10
      developmentActivity: 9.1, // out of 10
      shortTermOutlook: "Bullish",
      midTermOutlook: "Bullish",
      longTermOutlook: "Bullish",
      riskLevel: "Medium",
      keyResistanceLevels: [150, 175, 200],
      keySupportLevels: [135, 120, 100],
      catalysts: [
        "Upcoming protocol upgrade in 2 weeks",
        "Growing DeFi ecosystem with increasing TVL",
        "New institutional partnerships announced",
        "Expanding NFT marketplace activity",
      ],
      risks: [
        "Regulatory uncertainty in major markets",
        "Competition from other L1 blockchains",
        "Technical vulnerabilities in smart contracts",
      ],
    },
    lastUpdated: "2023-05-29T08:00:00.000Z",
    nextUpdate: "2023-05-29T12:00:00.000Z",
  }
}

function TodaysGemClientPage() {
  const [gemDataState, setGemDataState] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      const data = await getGemData()
      setGemDataState(data)
    }

    fetchData()
  }, [])

  if (!gemDataState) {
    return <div>Loading...</div>
  }

  const gemData = gemDataState

  // Format numbers for display
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-US", {
      notation: num > 1000000 ? "compact" : "standard",
      maximumFractionDigits: 2,
    }).format(num)
  }

  // Format currency
  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(num)
  }

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 md:py-16">
          <FluidContainer>
            <div className="flex flex-col items-start space-y-4">
              <Link
                href="/"
                className="flex items-center text-sm font-medium text-blue-100 hover:text-white transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                Today's Gem: {gemData.name} ({gemData.symbol})
              </h1>
              <div className="flex items-center space-x-2 text-blue-100">
                <Clock className="h-4 w-4" />
                <span className="text-sm">
                  Last updated: {formatDate(gemData.lastUpdated)} • Next update in{" "}
                  <UpdateCountdown nextUpdateTime={gemData.nextUpdate} />
                </span>
              </div>
            </div>
          </FluidContainer>
        </div>

        <FluidContainer className="py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Price overview */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4">Price Overview</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500">Current Price</p>
                    <div className="flex items-center">
                      <span className="text-2xl font-bold">{formatCurrency(gemData.currentPrice)}</span>
                      <span
                        className={`ml-2 px-2 py-1 rounded text-sm font-medium ${gemData.priceChange24h >= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                      >
                        {gemData.priceChange24h >= 0 ? "+" : ""}
                        {gemData.priceChange24h}%
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500">All-Time High</p>
                    <p className="text-2xl font-bold">{formatCurrency(gemData.allTimeHigh)}</p>
                    <p className="text-sm text-gray-500">{new Date(gemData.allTimeHighDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Market Cap</p>
                      <p className="font-semibold">{formatCurrency(gemData.marketCap)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">24h Volume</p>
                      <p className="font-semibold">{formatCurrency(gemData.volume24h)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Circulating Supply</p>
                      <p className="font-semibold">
                        {formatNumber(gemData.circulatingSupply)} {gemData.symbol}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total Supply</p>
                      <p className="font-semibold">
                        {formatNumber(gemData.totalSupply)} {gemData.symbol}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Analysis */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4">Expert Analysis</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold mb-3">Strength Indicators</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Technical Strength</span>
                          <span className="text-sm font-medium">{gemData.analysis.technicalStrength}/10</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${gemData.analysis.technicalStrength * 10}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Fundamental Strength</span>
                          <span className="text-sm font-medium">{gemData.analysis.fundamentalStrength}/10</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${gemData.analysis.fundamentalStrength * 10}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Community Score</span>
                          <span className="text-sm font-medium">{gemData.analysis.communityScore}/10</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${gemData.analysis.communityScore * 10}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Development Activity</span>
                          <span className="text-sm font-medium">{gemData.analysis.developmentActivity}/10</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${gemData.analysis.developmentActivity * 10}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Market Outlook</h3>
                    <div className="grid grid-cols-1 gap-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm">Short Term (24h-7d)</span>
                        <span
                          className={`px-2 py-1 rounded text-sm font-medium ${
                            gemData.analysis.shortTermOutlook === "Bullish"
                              ? "bg-green-100 text-green-800"
                              : gemData.analysis.shortTermOutlook === "Bearish"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {gemData.analysis.shortTermOutlook}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm">Mid Term (1-3 months)</span>
                        <span
                          className={`px-2 py-1 rounded text-sm font-medium ${
                            gemData.analysis.midTermOutlook === "Bullish"
                              ? "bg-green-100 text-green-800"
                              : gemData.analysis.midTermOutlook === "Bearish"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {gemData.analysis.midTermOutlook}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm">Long Term (3-12 months)</span>
                        <span
                          className={`px-2 py-1 rounded text-sm font-medium ${
                            gemData.analysis.longTermOutlook === "Bullish"
                              ? "bg-green-100 text-green-800"
                              : gemData.analysis.longTermOutlook === "Bearish"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {gemData.analysis.longTermOutlook}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm">Risk Level</span>
                        <span
                          className={`px-2 py-1 rounded text-sm font-medium ${
                            gemData.analysis.riskLevel === "Low"
                              ? "bg-green-100 text-green-800"
                              : gemData.analysis.riskLevel === "High"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {gemData.analysis.riskLevel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Key Price Levels</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm text-gray-500 mb-2">Resistance Levels</h4>
                        <div className="flex flex-wrap gap-2">
                          {gemData.analysis.keyResistanceLevels.map((level, index) => (
                            <div
                              key={`resistance-${index}`}
                              className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm"
                            >
                              ${level}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm text-gray-500 mb-2">Support Levels</h4>
                        <div className="flex flex-wrap gap-2">
                          {gemData.analysis.keySupportLevels.map((level, index) => (
                            <div
                              key={`support-${index}`}
                              className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm"
                            >
                              ${level}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">TradingView Chart</h3>
                    <div className="bg-gray-100 rounded-lg p-4 h-40 flex items-center justify-center">
                      <p className="text-gray-500 text-sm text-center">
                        TradingView chart would be embedded here in production
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Catalysts and Risks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center mb-4">
                    <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
                    <h2 className="text-xl font-bold">Growth Catalysts</h2>
                  </div>
                  <ul className="space-y-3">
                    {gemData.analysis.catalysts.map((catalyst, index) => (
                      <li key={`catalyst-${index}`} className="flex items-start">
                        <div className="flex-shrink-0 h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5">
                          <ArrowRight className="h-3 w-3 text-green-600" />
                        </div>
                        <span>{catalyst}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center mb-4">
                    <AlertTriangle className="h-5 w-5 text-amber-600 mr-2" />
                    <h2 className="text-xl font-bold">Risk Factors</h2>
                  </div>
                  <ul className="space-y-3">
                    {gemData.analysis.risks.map((risk, index) => (
                      <li key={`risk-${index}`} className="flex items-start">
                        <div className="flex-shrink-0 h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center mr-3 mt-0.5">
                          <AlertTriangle className="h-3 w-3 text-amber-600" />
                        </div>
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Why this gem */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Why {gemData.name} Is Today's Gem</h2>
                <p className="text-gray-700 mb-4">
                  Solana has shown remarkable resilience and growth potential in the current market conditions. With its
                  high-performance blockchain capable of processing thousands of transactions per second at minimal
                  cost, it continues to attract developers and users alike.
                </p>
                <p className="text-gray-700 mb-4">
                  The upcoming protocol upgrade is expected to further enhance network stability and throughput,
                  addressing previous concerns about network outages. Additionally, the growing ecosystem of DeFi
                  applications and NFT marketplaces built on Solana provides strong fundamental support.
                </p>
                <p className="text-gray-700">
                  Recent institutional partnerships and increasing developer activity suggest long-term commitment to
                  the platform, making it a compelling investment opportunity at current price levels.
                </p>
              </div>

              {/* Key metrics */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Key Metrics</h2>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                      <BarChart2 className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Market Rank</p>
                      <p className="font-semibold">#5</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                      <DollarSign className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Price to ATH Ratio</p>
                      <p className="font-semibold">-45.04%</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                      <Percent className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Market Dominance</p>
                      <p className="font-semibold">2.8%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related services */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Our Services</h2>
                <div className="space-y-4">
                  <Link
                    href="/vp-vault"
                    className="block p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <h3 className="font-semibold text-blue-700">VP Vault</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Secure multi-signature custody solution for your crypto assets
                    </p>
                  </Link>
                  <Link
                    href="/vp-crypto-control"
                    className="block p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
                  >
                    <h3 className="font-semibold text-indigo-700">VP Crypto Control</h3>
                    <p className="text-sm text-gray-600 mt-1">Professional trading service with API integration</p>
                  </Link>
                  <Link
                    href="/market-analysis"
                    className="block p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    <h3 className="font-semibold text-purple-700">Market Analysis</h3>
                    <p className="text-sm text-gray-600 mt-1">In-depth market analysis and cryptocurrency insights</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </FluidContainer>
      </main>
      <Footer />
    </>
  )
}

// Client component for countdown
function UpdateCountdown({ nextUpdateTime }: { nextUpdateTime: string }) {
  const [timeRemaining, setTimeRemaining] = useState("")

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date()
      const nextUpdate = new Date(nextUpdateTime)
      const diffMs = nextUpdate.getTime() - now.getTime()

      if (diffMs <= 0) {
        return "updating soon..."
      }

      const hours = Math.floor(diffMs / (1000 * 60 * 60))
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000)

      return `${hours}h ${minutes}m ${seconds}s`
    }

    setTimeRemaining(calculateTimeRemaining())

    const interval = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining())
    }, 1000)

    return () => clearInterval(interval)
  }, [nextUpdateTime])

  return <span>{timeRemaining}</span>
}

export default TodaysGemClientPage
