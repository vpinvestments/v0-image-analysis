"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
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
  Search,
  Star,
  DollarSign,
  Activity,
  Filter,
  ArrowUpDown,
  ExternalLink,
  BookOpen,
  Crown,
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
        // Fetch top 100 cryptocurrencies
        const cryptoResponse = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=24h,7d",
        )
        const cryptoResult = await cryptoResponse.json()

        // Fetch global market data
        const globalResponse = await fetch("https://api.coingecko.com/api/v3/global")
        const globalResult = await globalResponse.json()

        // --- parse & store global data -----------------------
        const global = globalResult.data ?? {}
        const parsedGlobal: GlobalData = {
          total_market_cap: global?.total_market_cap?.usd ?? 0,
          total_volume: global?.total_volume?.usd ?? 0,
          market_cap_change_percentage_24h: global?.market_cap_change_percentage_24h_usd ?? 0,
          active_cryptocurrencies: global?.active_cryptocurrencies ?? 0,
        }
        setGlobalData(parsedGlobal)

        setCryptoData(cryptoResult)
        setTrendingCoins(cryptoResult.slice(0, 5))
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

        {/* Core Services - Organized by Category */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-7xl mx-auto">
              {/* Market Intelligence */}
              <div className="mb-20">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <BarChart3 className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Market Intelligence</h3>
                  <p className="text-gray-600">Real-time data, analysis, and market insights</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="pb-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <TrendingUp className="h-6 w-6 text-green-600" />
                        </div>
                        <CardTitle className="text-lg">Today's Gem</CardTitle>
                      </div>
                      <CardDescription>
                        Daily featured cryptocurrency with expert analysis and price predictions
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button asChild className="w-full">
                        <Link href="/todays-gem">View Today's Pick</Link>
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="pb-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <Coins className="h-6 w-6 text-purple-600" />
                        </div>
                        <CardTitle className="text-lg">Crypto Rankings</CardTitle>
                      </div>
                      <CardDescription>
                        Live rankings of top 50 cryptocurrencies with detailed market metrics
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button asChild className="w-full">
                        <Link href="/crypto-rankings">View Rankings</Link>
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="pb-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <LineChart className="h-6 w-6 text-orange-600" />
                        </div>
                        <CardTitle className="text-lg">Technical Analysis</CardTitle>
                      </div>
                      <CardDescription>
                        Professional technical analysis with charts and trading indicators
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button asChild className="w-full">
                        <Link href="/market-analysis">View Analysis</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Investment Tools */}
              <div className="mb-20">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <Calculator className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Investment Planning Tools</h3>
                  <p className="text-gray-600">Professional calculators and strategy planners</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                        <Calculator className="h-6 w-6 text-blue-600" />
                      </div>
                      <CardTitle className="text-base">Portfolio Calculator</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Button asChild size="sm" className="w-full">
                        <Link href="/portfolio-calculator">Calculate</Link>
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-3">
                        <Shield className="h-6 w-6 text-red-600" />
                      </div>
                      <CardTitle className="text-base">Risk Assessment</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Button asChild size="sm" className="w-full">
                        <Link href="/risk-assessment">Assess Risk</Link>
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-3">
                        <Target className="h-6 w-6 text-yellow-600" />
                      </div>
                      <CardTitle className="text-base">DCA Planner</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Button asChild size="sm" className="w-full">
                        <Link href="/dca-planner">Plan DCA</Link>
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                        <Clock className="h-6 w-6 text-purple-600" />
                      </div>
                      <CardTitle className="text-base">Retirement Planning</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Button asChild size="sm" className="w-full">
                        <Link href="/retirement-planning">Plan Future</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Premium Services */}
              <div className="mb-20">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                    <Crown className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium Services</h3>
                  <p className="text-gray-600">Advanced solutions for serious investors</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-purple-50 to-blue-50">
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                        <Vault className="h-8 w-8 text-purple-600" />
                      </div>
                      <CardTitle className="text-xl">VP Vault</CardTitle>
                      <CardDescription className="text-base">
                        Secure cryptocurrency storage with institutional-grade security
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <Button asChild className="w-full bg-purple-600 hover:bg-purple-700">
                        <Link href="/vp-vault">Learn More</Link>
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-blue-50 to-green-50">
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                        <Zap className="h-8 w-8 text-blue-600" />
                      </div>
                      <CardTitle className="text-xl">VP Crypto Control</CardTitle>
                      <CardDescription className="text-base">
                        Advanced trading platform with multi-exchange connectivity
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                        <Link href="/vp-crypto-control">Explore Platform</Link>
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-green-50 to-yellow-50">
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <Award className="h-8 w-8 text-green-600" />
                      </div>
                      <CardTitle className="text-xl">Trading Signals</CardTitle>
                      <CardDescription className="text-base">
                        Professional trading signals from expert analysts
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                        <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                          Get Signals
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Resources & Education */}
              <div>
                <div className="text-center mb-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                    <BookOpen className="h-8 w-8 text-orange-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Resources & Education</h3>
                  <p className="text-gray-600">Stay informed with the latest news and educational content</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Link href="/crypto-news" className="group">
                    <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                      <CardHeader className="text-center">
                        <Newspaper className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <CardTitle className="text-base">Crypto News</CardTitle>
                      </CardHeader>
                    </Card>
                  </Link>

                  <Link href="/exchanges" className="group">
                    <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                      <CardHeader className="text-center">
                        <Building2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                        <CardTitle className="text-base">Exchange Guide</CardTitle>
                      </CardHeader>
                    </Card>
                  </Link>

                  <Link href="/crypto-cards" className="group">
                    <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                      <CardHeader className="text-center">
                        <CreditCard className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                        <CardTitle className="text-base">Crypto Cards</CardTitle>
                      </CardHeader>
                    </Card>
                  </Link>

                  <Link href="/customer-service" className="group">
                    <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                      <CardHeader className="text-center">
                        <HelpCircle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                        <CardTitle className="text-base">Support</CardTitle>
                      </CardHeader>
                    </Card>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">50K+</div>
                  <div className="text-blue-100">Active Users</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">€2.5B+</div>
                  <div className="text-blue-100">Assets Managed</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">25+</div>
                  <div className="text-blue-100">Countries</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">99.9%</div>
                  <div className="text-blue-100">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Ready to Start Your Crypto Investment Journey?
              </h2>
              <p className="text-xl text-gray-600">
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
  return (
    <div className="min-h-screen bg-gray-50">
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
              onClick={() => setShowOriginalLayout(true)}
            >
              View Original Layout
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
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search cryptocurrencies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline" className="flex items-center">
                    <Filter className="h-4 w-4 mr-1" />
                    Filters
                  </Button>
                  <Button size="sm" variant="outline" className="flex items-center">
                    <BarChart3 className="h-4 w-4 mr-1" />
                    Columns
                  </Button>
                </div>
              </div>
            </div>

            {/* Cryptocurrency Table */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px]">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <button className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700">
                          #
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <button className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700">
                          Name
                        </button>
                      </th>
                      <th className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleSort("price")}
                          className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 ml-auto"
                        >
                          Price
                          <ArrowUpDown className="h-3 w-3 ml-1" />
                        </button>
                      </th>
                      <th className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleSort("change_24h")}
                          className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 ml-auto"
                        >
                          24h %
                          <ArrowUpDown className="h-3 w-3 ml-1" />
                        </button>
                      </th>
                      <th className="px-4 py-3 text-right">
                        <button className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 ml-auto">
                          7d %
                        </button>
                      </th>
                      <th className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleSort("market_cap")}
                          className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 ml-auto"
                        >
                          Market Cap
                          <ArrowUpDown className="h-3 w-3 ml-1" />
                        </button>
                      </th>
                      <th className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleSort("volume")}
                          className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 ml-auto"
                        >
                          Volume(24h)
                          <ArrowUpDown className="h-3 w-3 ml-1" />
                        </button>
                      </th>
                      <th className="px-4 py-3 text-right">
                        <button className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 ml-auto">
                          Last 7 Days
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredAndSortedData.slice(0, 50).map((crypto) => (
                      <tr key={crypto.id} className="hover:bg-gray-50 group">
                        <td className="px-4 py-4">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-gray-300 hover:text-yellow-400 cursor-pointer mr-2" />
                            <span className="text-sm font-medium text-gray-900">{crypto.market_cap_rank}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center">
                            <img
                              className="h-8 w-8 rounded-full mr-3"
                              src={crypto.image || `/placeholder.svg?height=32&width=32&query=${crypto.symbol}`}
                              alt={crypto.name}
                              onError={(e) => {
                                e.currentTarget.src = `/placeholder.svg?height=32&width=32&query=${crypto.symbol}`
                              }}
                            />
                            <div>
                              <div className="text-sm font-medium text-gray-900">{crypto.name}</div>
                              <div className="text-sm text-gray-500 uppercase">{crypto.symbol}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-sm font-medium text-gray-900">{formatPrice(crypto.current_price)}</span>
                        </td>
                        <td className="px-4 py-4 text-right">{formatPercentage(crypto.price_change_percentage_24h)}</td>
                        <td className="px-4 py-4 text-right">{formatPercentage(crypto.price_change_percentage_7d)}</td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-sm text-gray-900">{formatMarketCap(crypto.market_cap)}</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-sm text-gray-900">{formatMarketCap(crypto.total_volume)}</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="w-20 h-8 bg-gray-100 rounded flex items-center justify-center">
                            <Activity className="h-4 w-4 text-gray-400" />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Coins */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                  Trending Coins
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {trendingCoins.map((crypto, index) => (
                  <div key={crypto.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-500">{index + 1}</span>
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
                      <div className="text-xs">{formatPercentage(crypto.price_change_percentage_24h)}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Market Cap Widget */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-blue-600" />
                  Market Cap
                </CardTitle>
              </CardHeader>
              <CardContent>
                {globalData && (
                  <div className="space-y-4">
                    <div>
                      <div className="text-2xl font-bold">{formatMarketCap(globalData.total_market_cap)}</div>
                      <div className="flex items-center">
                        {formatPercentage(globalData.market_cap_change_percentage_24h)}
                      </div>
                    </div>
                    <div className="h-20 bg-gray-100 rounded flex items-center justify-center">
                      <BarChart3 className="h-8 w-8 text-gray-400" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* VP100 Index */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Globe className="h-5 w-5 mr-2 text-purple-600" />
                  VP100
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold">$197.53</div>
                    <div className="flex items-center">
                      <span className="text-red-600 flex items-center">
                        <TrendingDown className="h-3 w-3 mr-1" />
                        2.41%
                      </span>
                    </div>
                  </div>
                  <div className="h-20 bg-gray-100 rounded flex items-center justify-center">
                    <Activity className="h-8 w-8 text-gray-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" size="sm" asChild>
                  <Link href="/portfolio-calculator">Portfolio Calculator</Link>
                </Button>
                <Button className="w-full" variant="outline" size="sm" asChild>
                  <Link href="/market-analysis">Market Analysis</Link>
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
    </div>
  )
}
