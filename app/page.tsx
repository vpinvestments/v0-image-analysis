"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart3,
  Calculator,
  Shield,
  TrendingUp,
  Globe,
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
import TradingViewChart from "@/components/TradingViewChart"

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
  const [loading, setLoading] = useState(true)
  const [showOriginalLayout, setShowOriginalLayout] = useState(false)
  const [chartInterval, setChartInterval] = useState("1H")
  const [selectedSymbol, setSelectedSymbol] = useState("btc")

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
        setGlobalData(parsedGlobal)
      } catch (error) {
        console.error("Error fetching market data:", error)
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
            id: "binancecoin",
            name: "BNB",
            symbol: "bnb",
            current_price: 315,
            market_cap: 48000000000,
            market_cap_rank: 3,
            price_change_percentage_24h: 2.77,
            price_change_percentage_7d: 5.2,
            total_volume: 1200000000,
            circulating_supply: 152000000,
            max_supply: null,
            image: "/placeholder.svg?height=32&width=32",
          },
          {
            id: "solana",
            name: "Solana",
            symbol: "sol",
            current_price: 98,
            market_cap: 42000000000,
            market_cap_rank: 4,
            price_change_percentage_24h: 4.48,
            price_change_percentage_7d: 12.1,
            total_volume: 2800000000,
            circulating_supply: 428000000,
            max_supply: null,
            image: "/placeholder.svg?height=32&width=32",
          },
          {
            id: "cardano",
            name: "Cardano",
            symbol: "ada",
            current_price: 0.52,
            market_cap: 18000000000,
            market_cap_rank: 5,
            price_change_percentage_24h: 2.97,
            price_change_percentage_7d: 8.5,
            total_volume: 850000000,
            circulating_supply: 35000000000,
            max_supply: 45000000000,
            image: "/placeholder.svg?height=32&width=32",
          },
        ]
        setCryptoData(fallbackData)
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
    const interval = setInterval(fetchMarketData, 60000)
    return () => clearInterval(interval)
  }, [])

  // Filter out stablecoins and problematic pairs from chart display
  const getChartableCoins = (coins: CryptoData[]) => {
    return coins.filter((crypto) => {
      const symbol = crypto.symbol.toLowerCase()
      const excludedSymbols = ["usdt", "usdc", "busd", "dai", "tusd", "steth", "wbtc", "weth", "usdd", "frax", "lusd"]
      const excludedNames = ["tether", "usd coin", "binance usd", "dai", "trueusd", "lido staked ether"]

      return (
        !excludedSymbols.includes(symbol) &&
        !excludedNames.some((name) => crypto.name.toLowerCase().includes(name)) &&
        crypto.current_price > 0 &&
        crypto.market_cap > 0
      )
    })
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
      <span
        className={`flex items-center ${isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
      >
        {isPositive ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
        {Math.abs(percentage).toFixed(2)}%
      </span>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading market data...</p>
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
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="w-full mx-auto px-6 md:px-12 lg:px-16">
            <div className="w-full mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Market Data */}
                <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500 glass-card glow-effect">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        <BarChart3 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">Market Data</CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 dark:text-gray-300 text-base">
                      Real-time cryptocurrency market information and analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link
                      href="/todays-gem"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group/item"
                    >
                      <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-blue-700 dark:group-hover/item:text-blue-300">
                        Today's Gem Analysis
                      </span>
                    </Link>
                    <Link
                      href="/market-analysis"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group/item"
                    >
                      <LineChart className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-blue-700 dark:group-hover/item:text-blue-300">
                        Technical Analysis
                      </span>
                    </Link>
                    <Link
                      href="/crypto-etfs"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group/item"
                    >
                      <Globe className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-blue-700 dark:group-hover/item:text-blue-300">
                        Crypto ETFs & Funds
                      </span>
                    </Link>
                    <Link
                      href="/market-overview"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group/item"
                    >
                      <Activity className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-blue-700 dark:group-hover/item:text-blue-300">
                        Market Overview
                      </span>
                    </Link>
                  </CardContent>
                </Card>

                {/* Investment Tools */}
                <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-green-500 glass-card glow-effect">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                        <Calculator className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                        Investment Tools
                      </CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 dark:text-gray-300 text-base">
                      Professional calculators and planning tools
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link
                      href="/portfolio-calculator"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors group/item"
                    >
                      <Calculator className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-green-700 dark:group-hover/item:text-green-300">
                        Portfolio Calculator
                      </span>
                    </Link>
                    <Link
                      href="/risk-assessment"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors group/item"
                    >
                      <Shield className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-green-700 dark:group-hover/item:text-green-300">
                        Risk Assessment
                      </span>
                    </Link>
                    <Link
                      href="/dca-planner"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors group/item"
                    >
                      <Target className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-green-700 dark:group-hover/item:text-green-300">
                        DCA Strategy Planner
                      </span>
                    </Link>
                    <Link
                      href="/retirement-planning"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors group/item"
                    >
                      <Clock className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-green-700 dark:group-hover/item:text-green-300">
                        Retirement Planning
                      </span>
                    </Link>
                  </CardContent>
                </Card>

                {/* Premium Services */}
                <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-purple-500 glass-card glow-effect">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                        <Crown className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                        Premium Services
                      </CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 dark:text-gray-300 text-base">
                      Advanced trading and portfolio management solutions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link
                      href="/vp-vault"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors group/item"
                    >
                      <Vault className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-purple-700 dark:group-hover/item:text-purple-300">
                        VP Vault Storage
                      </span>
                    </Link>
                    <Link
                      href="/vp-crypto-control"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors group/item"
                    >
                      <Zap className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-purple-700 dark:group-hover/item:text-purple-300">
                        VP Crypto Control
                      </span>
                    </Link>
                    <Link
                      href="/exchanges"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors group/item"
                    >
                      <Building2 className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-purple-700 dark:group-hover/item:text-purple-300">
                        Exchange Comparison
                      </span>
                    </Link>
                    <a
                      href="https://cryptosignals.ro/register"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors group/item"
                    >
                      <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-purple-700 dark:group-hover/item:text-purple-300">
                        Trading Signals
                      </span>
                    </a>
                  </CardContent>
                </Card>

                {/* Resources */}
                <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-orange-500 glass-card glow-effect">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                        <BookOpen className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">Resources</CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 dark:text-gray-300 text-base">
                      Educational content and practical resources
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link
                      href="/crypto-news"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors group/item"
                    >
                      <Newspaper className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-orange-700 dark:group-hover/item:text-orange-300">
                        Latest Crypto News
                      </span>
                    </Link>
                    <Link
                      href="/crypto-cards"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors group/item"
                    >
                      <CreditCard className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-orange-700 dark:group-hover/item:text-orange-300">
                        Crypto Cards Guide
                      </span>
                    </Link>
                    <Link
                      href="/planning-advice"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors group/item"
                    >
                      <HelpCircle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-orange-700 dark:group-hover/item:text-orange-300">
                        Investment Guidance
                      </span>
                    </Link>
                    <Link
                      href="/customer-service"
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors group/item"
                    >
                      <HelpCircle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover/item:text-orange-700 dark:group-hover/item:text-orange-300">
                        Expert Support
                      </span>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              {/* Additional Tools Row */}
              <div className="mt-12 w-full grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                <Card className="hover:shadow-lg transition-all duration-300 glass-card glow-effect">
                  <CardHeader className="text-center pb-3">
                    <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-3">
                      <Repeat className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle className="text-lg text-gray-900 dark:text-white">Crypto Converter</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300">
                      Convert between cryptocurrencies and fiat currencies
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button asChild className="w-full glass-button glow-effect">
                      <Link href="/crypto-converter">Use Converter</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-all duration-300 glass-card glow-effect">
                  <CardHeader className="text-center pb-3">
                    <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-3">
                      <CalendarIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <CardTitle className="text-lg text-gray-900 dark:text-white">Crypto Events</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300">
                      Stay updated with important cryptocurrency events
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button asChild className="w-full glass-button glow-effect">
                      <Link href="/crypto-events">View Events</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-all duration-300 glass-card glow-effect">
                  <CardHeader className="text-center pb-3">
                    <div className="mx-auto w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mb-3">
                      <Globe className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <CardTitle className="text-lg text-gray-900 dark:text-white">All Pages</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300">
                      Explore all available tools and resources
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button asChild className="w-full glass-button" variant="outline">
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
            <div className="w-full mx-auto px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl md:text-3xl font-bold mb-2 text-glow">50K+</div>
                  <div className="text-blue-100">Active Users</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold mb-2 text-glow">€2.5B+</div>
                  <div className="text-blue-100">Assets Managed</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold mb-2 text-glow">25+</div>
                  <div className="text-blue-100">Countries</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold mb-2 text-glow">99.9%</div>
                  <div className="text-blue-100">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4 md:px-6">
            <div className="w-full max-w-6xl mx-auto text-center space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Ready to Start Your Crypto Investment Journey?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Join thousands of investors who trust VP Investments for their cryptocurrency portfolio management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white px-8 py-4 text-lg glow-effect"
                  asChild
                >
                  <Link href="/register">Create Free Account</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="glass-button border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-8 py-4 text-lg"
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

  // Market Data View with Single Chart + Dropdown
  const chartableCoins = getChartableCoins(cryptoData)
  const selectedCoin = chartableCoins.find((c) => c.symbol.toLowerCase() === selectedSymbol) || chartableCoins[0]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <Zap className="h-4 w-4 mr-2" />
            <span>📈 Live Market Analysis: Real-time TradingView Chart</span>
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
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-3">
          <FluidContainer>
            <div className="flex flex-wrap items-center justify-between text-sm">
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-400 mr-2">Cryptos:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {globalData.active_cryptocurrencies.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-400 mr-2">Market Cap:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {formatMarketCap(globalData.total_market_cap)}
                  </span>
                  <span
                    className={`ml-2 ${
                      (globalData.market_cap_change_percentage_24h ?? 0) >= 0
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {(globalData.market_cap_change_percentage_24h ?? 0) >= 0 ? "+" : ""}
                    {(globalData.market_cap_change_percentage_24h ?? 0).toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-400 mr-2">24h Vol:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {formatMarketCap(globalData.total_volume)}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Button size="sm" variant="outline" className="glass-button" asChild>
                  <Link href="/portfolio-calculator">Portfolio</Link>
                </Button>
                <Button size="sm" variant="outline" className="glass-button" asChild>
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
              </div>
            </div>
          </FluidContainer>
        </div>
      )}

      <FluidContainer className="py-6 max-w-none px-6 md:px-12 lg:px-16">
        {/* Chart Controls */}
        <div className="glass-card rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Live Market Analysis</h2>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">Live Data</span>
              </div>
            </div>

            {/* Coin Selector */}
            <div className="flex items-center space-x-4">
              <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
                <SelectTrigger className="w-48 glass-input">
                  <SelectValue placeholder="Select cryptocurrency" />
                </SelectTrigger>
                <SelectContent className="glass-card">
                  {chartableCoins.slice(0, 50).map((coin) => (
                    <SelectItem key={coin.symbol} value={coin.symbol.toLowerCase()}>
                      {coin.name} ({coin.symbol.toUpperCase()})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Time Interval Controls */}
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant={chartInterval === "15" ? "default" : "outline"}
                className={chartInterval === "15" ? "glow-effect" : "glass-button"}
                onClick={() => setChartInterval("15")}
              >
                15m
              </Button>
              <Button
                size="sm"
                variant={chartInterval === "1H" ? "default" : "outline"}
                className={chartInterval === "1H" ? "glow-effect" : "glass-button"}
                onClick={() => setChartInterval("1H")}
              >
                1H
              </Button>
              <Button
                size="sm"
                variant={chartInterval === "4H" ? "default" : "outline"}
                className={chartInterval === "4H" ? "glow-effect" : "glass-button"}
                onClick={() => setChartInterval("4H")}
              >
                4H
              </Button>
              <Button
                size="sm"
                variant={chartInterval === "1D" ? "default" : "outline"}
                className={chartInterval === "1D" ? "glow-effect" : "glass-button"}
                onClick={() => setChartInterval("1D")}
              >
                1D
              </Button>
            </div>
          </div>

          {/* Selected Coin Stats */}
          {selectedCoin && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-600 dark:text-gray-400">Price: </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatPrice(selectedCoin.current_price)}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">24h Change: </span>
                {formatPercentage(selectedCoin.price_change_percentage_24h)}
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Market Cap: </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatMarketCap(selectedCoin.market_cap)}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Volume: </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatMarketCap(selectedCoin.total_volume)}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Chart Area */}
          <div className="lg:col-span-3">
            {selectedCoin && (
              <Card className="overflow-hidden glass-card glow-effect">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        className="h-8 w-8 rounded-full"
                        src={selectedCoin.image || `/placeholder.svg?height=32&width=32&query=${selectedCoin.symbol}`}
                        alt={selectedCoin.name}
                        onError={(e) => {
                          e.currentTarget.src = `/placeholder.svg?height=32&width=32&query=${selectedCoin.symbol}`
                        }}
                      />
                      <div>
                        <CardTitle className="text-lg text-gray-900 dark:text-white">{selectedCoin.name}</CardTitle>
                        <CardDescription className="uppercase text-gray-600 dark:text-gray-400">
                          {selectedCoin.symbol}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        {formatPrice(selectedCoin.current_price)}
                      </div>
                      <div className="text-sm">{formatPercentage(selectedCoin.price_change_percentage_24h)}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <TradingViewChart
                    symbol={selectedCoin.symbol}
                    containerId={`tradingview-chart-${selectedCoin.symbol.toLowerCase()}`}
                    height={600}
                    interval={chartInterval}
                    studies={[]}
                  />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Analysis Sidebar */}
          <div className="space-y-6">
            {/* Market Sentiment */}
            <Card className="glass-card glow-effect">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center text-gray-900 dark:text-white">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
                  Market Sentiment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Fear & Greed Index</span>
                  <span className="text-lg font-bold text-orange-600 dark:text-orange-400">65</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: "65%" }}></div>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Greed - Market showing optimism</div>
              </CardContent>
            </Card>

            {/* Top Gainers */}
            <Card className="glass-card glow-effect">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center text-gray-900 dark:text-white">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
                  Top Gainers (24h)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {cryptoData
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
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{crypto.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 uppercase">{crypto.symbol}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatPrice(crypto.current_price)}
                        </div>
                        <div className="text-xs text-green-600 dark:text-green-400">
                          +{crypto.price_change_percentage_24h.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>

            {/* Top Losers */}
            <Card className="glass-card glow-effect">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center text-gray-900 dark:text-white">
                  <TrendingDown className="h-5 w-5 mr-2 text-red-600 dark:text-red-400" />
                  Top Losers (24h)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {cryptoData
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
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{crypto.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 uppercase">{crypto.symbol}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatPrice(crypto.current_price)}
                        </div>
                        <div className="text-xs text-red-600 dark:text-red-400">
                          {crypto.price_change_percentage_24h.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>

            {/* Market Analysis Tools */}
            <Card className="glass-card glow-effect">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-gray-900 dark:text-white">Analysis Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full glow-effect" size="sm" asChild>
                  <Link href="/market-analysis">Technical Analysis</Link>
                </Button>
                <Button className="w-full glass-button" variant="outline" size="sm" asChild>
                  <Link href="/portfolio-calculator">Portfolio Calculator</Link>
                </Button>
                <Button className="w-full glass-button" variant="outline" size="sm" asChild>
                  <Link href="/risk-assessment">Risk Assessment</Link>
                </Button>
                <Button className="w-full glass-button" variant="outline" size="sm" asChild>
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
    </div>
  )
}
