"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart3,
  Calculator,
  Shield,
  TrendingUp,
  Globe,
  Coins,
  LineChart,
  Vault,
  Zap,
  Building2,
  Newspaper,
  CreditCard,
  HelpCircle,
  Award,
  Target,
  Clock,
  TrendingDown,
  Activity,
  ExternalLink,
  BookOpen,
  Crown,
  Repeat,
  CalendarIcon,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

interface CryptoData {
  id: string
  name: string
  symbol: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_percentage_24h: number
  price_change_percentage_7d: number
  total_volume: number
  circulating_supply: number
  max_supply: number | null
  image: string
  sparkline_in_7d?: {
    price: number[]
  }
}

interface GlobalData {
  total_market_cap: number
  total_volume: number
  market_cap_change_percentage_24h: number
  active_cryptocurrencies: number
}

export default function Home() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([])
  const [globalData, setGlobalData] = useState<GlobalData | null>(null)
  const [trendingCoins, setTrendingCoins] = useState<CryptoData[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"market_cap" | "price" | "change_24h" | "volume">("market_cap")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [showOriginalLayout, setShowOriginalLayout] = useState(true)

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        const res = await fetch("/api/market-data")
        if (!res.ok) throw new Error("Proxy failed")

        const { coins, global } = await res.json()

        const parsedGlobal: GlobalData = {
          total_market_cap: global?.total_market_cap?.usd ?? 0,
          total_volume: global?.total_volume?.usd ?? 0,
          market_cap_change_percentage_24h: global?.market_cap_change_percentage_24h_usd ?? 0,
          active_cryptocurrencies: global?.active_cryptocurrencies ?? 0,
        }

        setCryptoData(coins)
        setTrendingCoins(coins.slice(0, 5))
        setGlobalData(parsedGlobal)
      } catch (error) {
        console.error("Error fetching market data:", error)
        // NOTE: we already have the fallbackData / global fallback below
        // Fallback data
        const fallbackData = [
          {
            id: "bitcoin",
            name: "Bitcoin",
            symbol: "btc",
            current_price: 43250,
            market_cap: 850000000000,
            market_cap_rank: 1,
            price_change_percentage_24h: 2.5,
            price_change_percentage_7d: 8.2,
            total_volume: 28500000000,
            circulating_supply: 19650000,
            max_supply: 21000000,
            image: "/placeholder.svg?height=32&width=32",
          },
          {
            id: "ethereum",
            name: "Ethereum",
            symbol: "eth",
            current_price: 2650,
            market_cap: 320000000000,
            market_cap_rank: 2,
            price_change_percentage_24h: -1.2,
            price_change_percentage_7d: 5.8,
            total_volume: 15200000000,
            circulating_supply: 120000000,
            max_supply: null,
            image: "/placeholder.svg?height=32&width=32",
          },
          {
            id: "tether",
            name: "Tether",
            symbol: "usdt",
            current_price: 1.0,
            market_cap: 95000000000,
            market_cap_rank: 3,
            price_change_percentage_24h: 0.01,
            price_change_percentage_7d: -0.02,
            total_volume: 45000000000,
            circulating_supply: 95000000000,
            max_supply: null,
            image: "/placeholder.svg?height=32&width=32",
          },
        ]
        setCryptoData(fallbackData)
        setTrendingCoins(fallbackData)
        setGlobalData({
          total_market_cap: 1700000000000,
          total_volume: 85000000000,
          market_cap_change_percentage_24h: 2.1,
          active_cryptocurrencies: 12500,
        })
      } finally {
        setLoading(false)
      }
    }

    fetchMarketData()
    const interval = setInterval(fetchMarketData, 60000) // Update every minute
    return () => clearInterval(interval)
  }, [])

  const filteredAndSortedData = cryptoData
    .filter(
      (crypto) =>
        crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .sort((a, b) => {
      let aValue: number, bValue: number
      switch (sortBy) {
        case "price":
          aValue = a.current_price
          bValue = b.current_price
          break
        case "change_24h":
          aValue = a.price_change_percentage_24h
          bValue = b.price_change_percentage_24h
          break
        case "volume":
          aValue = a.total_volume
          bValue = b.total_volume
          break
        default:
          aValue = a.market_cap
          bValue = b.market_cap
      }
      return sortOrder === "asc" ? aValue - bValue : bValue - aValue
    })

  const handleSort = (newSortBy: typeof sortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(newSortBy)
      setSortOrder("desc")
    }
  }

  const formatPrice = (price?: number) => {
    const p = price ?? 0
    if (p < 0.01) return `$${p.toFixed(6)}`
    if (p < 1) return `$${p.toFixed(4)}`
    return `$${p.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`
    return `$${marketCap.toLocaleString()}`
  }

  const formatPercentage = (value?: number) => {
    const percentage = value ?? 0
    const isPositive = percentage >= 0
    return (
      <span className={`flex items-center ${isPositive ? "text-green-600" : "text-red-600"}`}>
        {isPositive ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
        {Math.abs(percentage).toFixed(2)}%
      </span>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading market data...</p>
        </div>
      </div>
    )
  }

  if (showOriginalLayout) {
    return (
      <div className="flex flex-col min-h-screen">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <Zap className="h-4 w-4 mr-2" />
              <span>🚀 VP Launch: Professional Trading Signals Available Now!</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button size="sm" variant="secondary" className="text-xs" asChild>
                <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                  Join Now
                </a>
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-xs text-white border-white hover:bg-white hover:text-blue-600"
                onClick={() => setShowOriginalLayout(false)}
              >
                View Market Data
              </Button>
            </div>
          </div>
        </div>

        {/* Core Services - Clean Category Layout */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Complete Cryptocurrency Investment Platform
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Everything you need to research, analyze, invest, and manage your cryptocurrency portfolio
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Market Data */}
                <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50/50 to-white">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900">Market Data</CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 text-base">
                      Real-time cryptocurrency market information and analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link
                      href="/todays-gem"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group/item"
                    >
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-blue-700">
                        Today's Gem Analysis
                      </span>
                    </Link>
                    <Link
                      href="/crypto-rankings"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group/item"
                    >
                      <Coins className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-blue-700">
                        Top 50 Crypto Rankings
                      </span>
                    </Link>
                    <Link
                      href="/market-analysis"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group/item"
                    >
                      <LineChart className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-blue-700">
                        Technical Analysis
                      </span>
                    </Link>
                    <Link
                      href="/crypto-etfs"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group/item"
                    >
                      <Globe className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-blue-700">
                        Crypto ETFs & Funds
                      </span>
                    </Link>
                    <Link
                      href="/market-overview"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group/item"
                    >
                      <Activity className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-blue-700">
                        Market Overview
                      </span>
                    </Link>
                  </CardContent>
                </Card>

                {/* Investment Tools */}
                <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-green-500 bg-gradient-to-br from-green-50/50 to-white">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Calculator className="h-6 w-6 text-green-600" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900">Investment Tools</CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 text-base">
                      Professional calculators and planning tools
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link
                      href="/portfolio-calculator"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 transition-colors group/item"
                    >
                      <Calculator className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-green-700">
                        Portfolio Calculator
                      </span>
                    </Link>
                    <Link
                      href="/risk-assessment"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 transition-colors group/item"
                    >
                      <Shield className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-green-700">
                        Risk Assessment
                      </span>
                    </Link>
                    <Link
                      href="/dca-planner"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 transition-colors group/item"
                    >
                      <Target className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-green-700">
                        DCA Strategy Planner
                      </span>
                    </Link>
                    <Link
                      href="/retirement-planning"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 transition-colors group/item"
                    >
                      <Clock className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-green-700">
                        Retirement Planning
                      </span>
                    </Link>
                  </CardContent>
                </Card>

                {/* Premium Services */}
                <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50/50 to-white">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Crown className="h-6 w-6 text-purple-600" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900">Premium Services</CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 text-base">
                      Advanced trading and portfolio management solutions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link
                      href="/vp-vault"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-purple-50 transition-colors group/item"
                    >
                      <Vault className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-purple-700">
                        VP Vault Storage
                      </span>
                    </Link>
                    <Link
                      href="/vp-crypto-control"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-purple-50 transition-colors group/item"
                    >
                      <Zap className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-purple-700">
                        VP Crypto Control
                      </span>
                    </Link>
                    <Link
                      href="/exchanges"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-purple-50 transition-colors group/item"
                    >
                      <Building2 className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-purple-700">
                        Exchange Comparison
                      </span>
                    </Link>
                    <a
                      href="https://cryptosignals.ro/register"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-purple-50 transition-colors group/item"
                    >
                      <Award className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-purple-700">
                        Trading Signals
                      </span>
                    </a>
                  </CardContent>
                </Card>

                {/* Resources */}
                <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-orange-500 bg-gradient-to-br from-orange-50/50 to-white">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <BookOpen className="h-6 w-6 text-orange-600" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900">Resources</CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 text-base">
                      Educational content and practical resources
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link
                      href="/crypto-news"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-orange-50 transition-colors group/item"
                    >
                      <Newspaper className="h-4 w-4 text-orange-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-orange-700">
                        Latest Crypto News
                      </span>
                    </Link>
                    <Link
                      href="/crypto-cards"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-orange-50 transition-colors group/item"
                    >
                      <CreditCard className="h-4 w-4 text-orange-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-orange-700">
                        Crypto Cards Guide
                      </span>
                    </Link>
                    <Link
                      href="/planning-advice"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-orange-50 transition-colors group/item"
                    >
                      <HelpCircle className="h-4 w-4 text-orange-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-orange-700">
                        Investment Guidance
                      </span>
                    </Link>
                    <Link
                      href="/customer-service"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-orange-50 transition-colors group/item"
                    >
                      <HelpCircle className="h-4 w-4 text-orange-600" />
                      <span className="text-sm font-medium text-gray-700 group-hover/item:text-orange-700">
                        Expert Support
                      </span>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              {/* Additional Tools Row */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-50 to-white">
                  <CardHeader className="text-center pb-3">
                    <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                      <Repeat className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-lg">Crypto Converter</CardTitle>
                    <CardDescription>Convert between cryptocurrencies and fiat currencies</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button asChild className="w-full">
                      <Link href="/crypto-converter">Use Converter</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-50 to-white">
                  <CardHeader className="text-center pb-3">
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                      <CalendarIcon className="h-6 w-6 text-green-600" />
                    </div>
                    <CardTitle className="text-lg">Crypto Events</CardTitle>
                    <CardDescription>Stay updated with important cryptocurrency events</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button asChild className="w-full">
                      <Link href="/crypto-events">View Events</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-50 to-white">
                  <CardHeader className="text-center pb-3">
                    <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                      <Globe className="h-6 w-6 text-purple-600" />
                    </div>
                    <CardTitle className="text-lg">All Pages</CardTitle>
                    <CardDescription>Explore all available tools and resources</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button asChild className="w-full" variant="outline">
                      <Link href="/pages-overview">Browse All</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl md:text-3xl font-bold mb-2">50K+</div>
                  <div className="text-blue-100">Active Users</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold mb-2">€2.5B+</div>
                  <div className="text-blue-100">Assets Managed</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold mb-2">25+</div>
                  <div className="text-blue-100">Countries</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold mb-2">99.9%</div>
                  <div className="text-blue-100">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Ready to Start Your Crypto Investment Journey?
              </h2>
              <p className="text-lg text-gray-600">
                Join thousands of investors who trust VP Investments for their cryptocurrency portfolio management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white px-8 py-4 text-lg"
                  asChild
                >
                  <Link href="/register">Create Free Account</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg"
                  asChild
                >
                  <Link href="/dashboard">View Dashboard</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  // CoinMarketCap-style layout
  // TradingView Market Analysis Layout
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <Zap className="h-4 w-4 mr-2" />
            <span>📈 Live Market Analysis: Real-time TradingView Charts</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button size="sm" variant="secondary" className="text-xs" asChild>
              <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                Get Signals
              </a>
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-xs text-white border-white hover:bg-white hover:text-blue-600"
              onClick={() => setShowOriginalLayout(true)}
            >
              View Services
            </Button>
          </div>
        </div>
      </div>

      {/* Market Stats Bar */}
      {globalData && (
        <div className="bg-white border-b py-3">
          <FluidContainer>
            <div className="flex flex-wrap items-center justify-between text-sm">
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">Cryptos:</span>
                  <span className="font-semibold">{globalData.active_cryptocurrencies.toLocaleString()}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">Market Cap:</span>
                  <span className="font-semibold">{formatMarketCap(globalData.total_market_cap)}</span>
                  <span
                    className={`ml-2 ${
                      (globalData.market_cap_change_percentage_24h ?? 0) >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {(globalData.market_cap_change_percentage_24h ?? 0) >= 0 ? "+" : ""}
                    {(globalData.market_cap_change_percentage_24h ?? 0).toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">24h Vol:</span>
                  <span className="font-semibold">{formatMarketCap(globalData.total_volume)}</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Button size="sm" variant="outline" asChild>
                  <Link href="/portfolio-calculator">Portfolio</Link>
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
              </div>
            </div>
          </FluidContainer>
        </div>
      )}

      <FluidContainer className="py-6">
        {/* Chart Controls */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-bold text-gray-900">Live Market Analysis</h2>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Live Data</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline" className="flex items-center">
                <BarChart3 className="h-4 w-4 mr-1" />
                1D
              </Button>
              <Button size="sm" variant="outline" className="flex items-center">
                <LineChart className="h-4 w-4 mr-1" />
                1W
              </Button>
              <Button size="sm" variant="outline" className="flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                1M
              </Button>
              <Button size="sm" variant="outline" className="flex items-center">
                <Activity className="h-4 w-4 mr-1" />
                Indicators
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Charts Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Top 10 Crypto Charts Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {filteredAndSortedData.slice(0, 10).map((crypto, index) => (
                <Card key={crypto.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          className="h-8 w-8 rounded-full"
                          src={crypto.image || `/placeholder.svg?height=32&width=32&query=${crypto.symbol}`}
                          alt={crypto.name}
                          onError={(e) => {
                            e.currentTarget.src = `/placeholder.svg?height=32&width=32&query=${crypto.symbol}`
                          }}
                        />
                        <div>
                          <CardTitle className="text-lg">{crypto.name}</CardTitle>
                          <CardDescription className="uppercase">{crypto.symbol}</CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">{formatPrice(crypto.current_price)}</div>
                        <div className="text-sm">{formatPercentage(crypto.price_change_percentage_24h)}</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div id={`tradingview-chart-${crypto.symbol.toLowerCase()}`} className="h-80 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Market Overview Table */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Top 50 Cryptocurrencies
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px]">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">#</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Price</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">24h %</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">7d %</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Market Cap</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Volume</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredAndSortedData.slice(0, 50).map((crypto) => (
                        <tr key={crypto.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{crypto.market_cap_rank}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              <img
                                className="h-6 w-6 rounded-full mr-3"
                                src={crypto.image || `/placeholder.svg?height=24&width=24&query=${crypto.symbol}`}
                                alt={crypto.name}
                                onError={(e) => {
                                  e.currentTarget.src = `/placeholder.svg?height=24&width=24&query=${crypto.symbol}`
                                }}
                              />
                              <div>
                                <div className="text-sm font-medium text-gray-900">{crypto.name}</div>
                                <div className="text-xs text-gray-500 uppercase">{crypto.symbol}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-medium">
                            {formatPrice(crypto.current_price)}
                          </td>
                          <td className="px-4 py-3 text-right">
                            {formatPercentage(crypto.price_change_percentage_24h)}
                          </td>
                          <td className="px-4 py-3 text-right">
                            {formatPercentage(crypto.price_change_percentage_7d)}
                          </td>
                          <td className="px-4 py-3 text-right text-sm">{formatMarketCap(crypto.market_cap)}</td>
                          <td className="px-4 py-3 text-right text-sm">{formatMarketCap(crypto.total_volume)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Analysis Sidebar */}
          <div className="space-y-6">
            {/* Market Sentiment */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                  Market Sentiment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Fear & Greed Index</span>
                  <span className="text-lg font-bold text-orange-600">65</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: "65%" }}></div>
                </div>
                <div className="text-xs text-gray-500">Greed - Market showing optimism</div>
              </CardContent>
            </Card>

            {/* Top Gainers */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                  Top Gainers (24h)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {filteredAndSortedData
                  .filter((crypto) => crypto.price_change_percentage_24h > 0)
                  .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
                  .slice(0, 5)
                  .map((crypto) => (
                    <div key={crypto.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center space-x-3">
                        <img
                          className="h-6 w-6 rounded-full"
                          src={crypto.image || `/placeholder.svg?height=24&width=24&query=${crypto.symbol}`}
                          alt={crypto.name}
                          onError={(e) => {
                            e.currentTarget.src = `/placeholder.svg?height=24&width=24&query=${crypto.symbol}`
                          }}
                        />
                        <div>
                          <div className="text-sm font-medium">{crypto.name}</div>
                          <div className="text-xs text-gray-500 uppercase">{crypto.symbol}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{formatPrice(crypto.current_price)}</div>
                        <div className="text-xs text-green-600">+{crypto.price_change_percentage_24h.toFixed(2)}%</div>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>

            {/* Top Losers */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <TrendingDown className="h-5 w-5 mr-2 text-red-600" />
                  Top Losers (24h)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {filteredAndSortedData
                  .filter((crypto) => crypto.price_change_percentage_24h < 0)
                  .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
                  .slice(0, 5)
                  .map((crypto) => (
                    <div key={crypto.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center space-x-3">
                        <img
                          className="h-6 w-6 rounded-full"
                          src={crypto.image || `/placeholder.svg?height=24&width=24&query=${crypto.symbol}`}
                          alt={crypto.name}
                          onError={(e) => {
                            e.currentTarget.src = `/placeholder.svg?height=24&width=24&query=${crypto.symbol}`
                          }}
                        />
                        <div>
                          <div className="text-sm font-medium">{crypto.name}</div>
                          <div className="text-xs text-gray-500 uppercase">{crypto.symbol}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{formatPrice(crypto.current_price)}</div>
                        <div className="text-xs text-red-600">{crypto.price_change_percentage_24h.toFixed(2)}%</div>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>

            {/* Market Analysis Tools */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Analysis Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" size="sm" asChild>
                  <Link href="/market-analysis">Technical Analysis</Link>
                </Button>
                <Button className="w-full" variant="outline" size="sm" asChild>
                  <Link href="/portfolio-calculator">Portfolio Calculator</Link>
                </Button>
                <Button className="w-full" variant="outline" size="sm" asChild>
                  <Link href="/risk-assessment">Risk Assessment</Link>
                </Button>
                <Button className="w-full" variant="outline" size="sm" asChild>
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Trading Signals
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </FluidContainer>

      {/* TradingView Script */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
          if (typeof TradingView === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://s3.tradingview.com/tv.js';
            script.async = true;
            script.onload = function() {
              initTradingViewCharts();
            };
            document.head.appendChild(script);
          } else {
            initTradingViewCharts();
          }

          function initTradingViewCharts() {
            const cryptos = ${JSON.stringify(filteredAndSortedData.slice(0, 10))};
            
            cryptos.forEach((crypto, index) => {
              const containerId = 'tradingview-chart-' + crypto.symbol.toLowerCase();
              const container = document.getElementById(containerId);
              
              if (container && !container.hasChildNodes()) {
                new TradingView.widget({
                  "width": "100%",
                  "height": 320,
                  "symbol": "BINANCE:" + crypto.symbol.toUpperCase() + "USDT",
                  "interval": "1H",
                  "timezone": "Etc/UTC",
                  "theme": "light",
                  "style": "1",
                  "locale": "en",
                  "toolbar_bg": "#f1f3f6",
                  "enable_publishing": false,
                  "hide_top_toolbar": false,
                  "hide_legend": false,
                  "save_image": false,
                  "container_id": containerId,
                  "studies": [
                    "RSI@tv-basicstudies",
                    "MACD@tv-basicstudies"
                  ]
                });
              }
            });
          }

          // Initialize charts after a short delay to ensure DOM is ready
          setTimeout(initTradingViewCharts, 1000);
        `,
        }}
      />
    </div>
  )
}
