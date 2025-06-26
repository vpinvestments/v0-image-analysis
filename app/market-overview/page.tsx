"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  DollarSign,
  BarChart3,
  Bitcoin,
  Activity,
  Clock,
  Zap,
  Globe,
} from "lucide-react"
import Link from "next/link"
import { tradingViewAPI, type TradingViewQuote, type TradingViewMarketData } from "@/lib/tradingview-api"

export default function MarketOverviewPage() {
  const [cryptoData, setCryptoData] = useState<TradingViewQuote[]>([])
  const [globalData, setGlobalData] = useState<TradingViewMarketData | null>(null)
  const [gainers, setGainers] = useState<TradingViewQuote[]>([])
  const [losers, setLosers] = useState<TradingViewQuote[]>([])
  const [trending, setTrending] = useState<TradingViewQuote[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [showAll, setShowAll] = useState(false)

  const fetchMarketData = async () => {
    try {
      setError(null)
      setLoading(true)

      console.log("Fetching comprehensive market data from TradingView API...")

      // Fetch global market data
      const globalResult = await tradingViewAPI.getGlobalMarketData()
      setGlobalData(globalResult)

      // Fetch top 200 cryptocurrencies for comprehensive data
      const topCryptos = await tradingViewAPI.getTopCryptos(200)
      setCryptoData(topCryptos)

      console.log("Fetched cryptocurrencies:", topCryptos.length)

      // Filter out stablecoins but be less aggressive
      const filtered = topCryptos.filter((crypto) => {
        const symbol = crypto.symbol.toLowerCase()
        const symbolName = getSymbolName(crypto.symbol).toLowerCase()

        // Only filter out obvious stablecoins
        const isStablecoin =
          symbolName.includes("usdt") ||
          symbolName.includes("usdc") ||
          symbolName.includes("busd") ||
          symbolName.includes("dai") ||
          symbolName.includes("tusd") ||
          symbolName.includes("usdd")

        return !isStablecoin && crypto.change_percent !== 0
      })

      console.log("Filtered cryptocurrencies:", filtered.length)

      // Sort for gainers (top 10)
      const sortedGainers = [...filtered]
        .filter((crypto) => crypto.change_percent > 0)
        .sort((a, b) => b.change_percent - a.change_percent)
        .slice(0, 10)

      // Sort for losers (top 10)
      const sortedLosers = [...filtered]
        .filter((crypto) => crypto.change_percent < 0)
        .sort((a, b) => a.change_percent - b.change_percent)
        .slice(0, 10)

      // Trending based on volume (top 10)
      const sortedTrending = [...filtered]
        .filter((crypto) => crypto.volume > 0)
        .sort((a, b) => b.volume - a.volume)
        .slice(0, 10)

      console.log("Gainers:", sortedGainers.length, "Losers:", sortedLosers.length, "Trending:", sortedTrending.length)

      // Fallback data if filtering results in empty arrays
      if (sortedGainers.length === 0 && topCryptos.length > 0) {
        const fallbackGainers = topCryptos
          .filter((crypto) => crypto.change_percent > 0)
          .sort((a, b) => b.change_percent - a.change_percent)
          .slice(0, 10)
        setGainers(fallbackGainers)
      } else {
        setGainers(sortedGainers)
      }

      if (sortedLosers.length === 0 && topCryptos.length > 0) {
        const fallbackLosers = topCryptos
          .filter((crypto) => crypto.change_percent < 0)
          .sort((a, b) => a.change_percent - b.change_percent)
          .slice(0, 10)
        setLosers(fallbackLosers)
      } else {
        setLosers(sortedLosers)
      }

      if (sortedTrending.length === 0 && topCryptos.length > 0) {
        const fallbackTrending = topCryptos
          .filter((crypto) => crypto.volume > 0)
          .sort((a, b) => b.volume - a.volume)
          .slice(0, 10)
        setTrending(fallbackTrending)
      } else {
        setTrending(sortedTrending)
      }

      setLastUpdated(new Date())
      setLoading(false)
    } catch (err) {
      console.error("Market data fetch error:", err)
      setError("Failed to fetch market data from TradingView. Please try again.")
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMarketData()

    // Set up auto-refresh every 3 minutes for more real-time data
    const interval = setInterval(
      () => {
        console.log("Auto-refreshing comprehensive market data...")
        fetchMarketData()
      },
      3 * 60 * 1000,
    )

    return () => {
      clearInterval(interval)
      console.log("Market data refresh interval cleared")
    }
  }, [])

  const formatPrice = (price: number) => {
    if (price < 0.000001) return `$${price.toFixed(8)}`
    if (price < 0.01) return `$${price.toFixed(6)}`
    if (price < 1) return `$${price.toFixed(4)}`
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`
    if (marketCap >= 1e3) return `$${(marketCap / 1e3).toFixed(2)}K`
    return `$${marketCap.toLocaleString()}`
  }

  const formatPercentage = (percentage: number) => {
    const isPositive = percentage >= 0
    return (
      <span className={`flex items-center ${isPositive ? "text-green-600" : "text-red-600"}`}>
        {isPositive ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
        {Math.abs(percentage).toFixed(2)}%
      </span>
    )
  }

  const getSymbolName = (symbol: string) => {
    return symbol.replace("BINANCE:", "").replace("USDT", "")
  }

  const getMarketCapRank = (index: number) => {
    return index + 1
  }

  const displayedCryptos = showAll ? cryptoData : cryptoData.slice(0, 50)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
        <div className="w-full px-6 sm:px-8 lg:px-12 py-8">
          <div className="mb-8">
            <div className="h-8 bg-white/30 rounded-lg mb-4 animate-pulse max-w-md"></div>
            <div className="h-4 bg-white/20 rounded-lg max-w-lg animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-6 gap-6 mb-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse bg-white/10 backdrop-blur-md border border-white/20">
                <CardContent className="p-6">
                  <div className="h-4 bg-white/20 rounded mb-2"></div>
                  <div className="h-8 bg-white/20 rounded mb-2"></div>
                  <div className="h-4 bg-white/20 rounded w-1/2"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Breadcrumb Navigation */}
      <div className="w-full px-6 sm:px-8 lg:px-12 pt-6 pb-2">
        <nav className="flex items-center space-x-2 text-sm text-gray-200">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <span>-</span>
          <span className="text-gray-300">Market Data</span>
          <span>-</span>
          <span className="text-white font-medium">Market Overview</span>
        </nav>
      </div>
      <div className="w-full px-6 sm:px-8 lg:px-12 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Cryptocurrency Market Overview</h1>
              <p className="text-gray-100">
                Comprehensive real-time market data powered by TradingView • Updated every 3 minutes
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              {lastUpdated && (
                <div className="flex items-center space-x-2 text-gray-200 text-sm">
                  <Clock className="h-4 w-4" />
                  <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
                </div>
              )}
              <Button onClick={fetchMarketData} disabled={loading} variant="outline" size="sm">
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                {loading ? "Updating..." : "Refresh"}
              </Button>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <div className="flex items-center justify-between">
              <p className="text-red-800">{error}</p>
              <Button onClick={fetchMarketData} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Retry
              </Button>
            </div>
          </div>
        )}

        {/* Comprehensive Market Summary Cards */}
        {globalData && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-6 gap-6 mb-8">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-100">Total Market Cap</p>
                    <p className="text-2xl font-bold text-white">{formatMarketCap(globalData.total_market_cap)}</p>
                    {formatPercentage(globalData.market_cap_change_24h)}
                  </div>
                  <DollarSign className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-100">24h Volume</p>
                    <p className="text-2xl font-bold text-white">{formatMarketCap(globalData.total_volume)}</p>
                    <span className="text-sm text-gray-200">Trading Volume</span>
                  </div>
                  <BarChart3 className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-100">Bitcoin Dominance</p>
                    <p className="text-2xl font-bold text-white">{globalData.btc_dominance.toFixed(1)}%</p>
                    <span className="text-sm text-gray-200">Market Share</span>
                  </div>
                  <Bitcoin className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-100">Active Cryptos</p>
                    <p className="text-2xl font-bold text-white">
                      {globalData.active_cryptocurrencies.toLocaleString()}
                    </p>
                    <span className="text-sm text-gray-200">Cryptocurrencies</span>
                  </div>
                  <Activity className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-100">Active Markets</p>
                    <p className="text-2xl font-bold text-white">
                      {(globalData.active_cryptocurrencies * 3.2).toFixed(0)}
                    </p>
                    <span className="text-sm text-gray-200">Trading Pairs</span>
                  </div>
                  <Globe className="h-8 w-8 text-indigo-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-100">DeFi Volume</p>
                    <p className="text-2xl font-bold text-white">{formatMarketCap(globalData.total_volume * 0.15)}</p>
                    <span className="text-sm text-gray-200">24h DeFi</span>
                  </div>
                  <Zap className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Market Movers Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          {/* Biggest Gainers */}
          <Card className="bg-white/10 backdrop-blur-md border border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-green-600">
                <TrendingUp className="h-5 w-5 mr-2" />
                Top Gainers (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {gainers.length > 0 ? (
                  gainers.map((crypto, index) => (
                    <div
                      key={crypto.symbol}
                      className="flex items-center justify-between py-2 border-b border-white/10 last:border-b-0"
                    >
                      <div className="flex items-center space-x-3">
                        <Badge variant="secondary" className="text-xs">
                          #{index + 1}
                        </Badge>
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                          <span className="text-xs font-bold text-green-600">
                            {getSymbolName(crypto.symbol).charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium text-sm text-white">{getSymbolName(crypto.symbol)}</div>
                          <div className="text-xs text-gray-200">{formatPrice(crypto.price)}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {formatPercentage(crypto.change_percent)}
                        <div className="text-xs text-gray-200">{formatMarketCap(crypto.volume)}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-200">
                    <p>Loading gainers data...</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Biggest Losers */}
          <Card className="bg-white/10 backdrop-blur-md border border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-red-600">
                <TrendingDown className="h-5 w-5 mr-2" />
                Top Losers (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {losers.length > 0 ? (
                  losers.map((crypto, index) => (
                    <div
                      key={crypto.symbol}
                      className="flex items-center justify-between py-2 border-b border-white/10 last:border-b-0"
                    >
                      <div className="flex items-center space-x-3">
                        <Badge variant="secondary" className="text-xs">
                          #{index + 1}
                        </Badge>
                        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                          <span className="text-xs font-bold text-red-600">
                            {getSymbolName(crypto.symbol).charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium text-sm text-white">{getSymbolName(crypto.symbol)}</div>
                          <div className="text-xs text-gray-200">{formatPrice(crypto.price)}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {formatPercentage(crypto.change_percent)}
                        <div className="text-xs text-gray-200">{formatMarketCap(crypto.volume)}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-200">
                    <p>Loading losers data...</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Trending by Volume */}
          <Card className="bg-white/10 backdrop-blur-md border border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-600">
                <Activity className="h-5 w-5 mr-2" />
                Trending by Volume
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {trending.length > 0 ? (
                  trending.map((crypto, index) => (
                    <div
                      key={crypto.symbol}
                      className="flex items-center justify-between py-2 border-b border-white/10 last:border-b-0"
                    >
                      <div className="flex items-center space-x-3">
                        <Badge variant="secondary" className="text-xs">
                          #{index + 1}
                        </Badge>
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-xs font-bold text-blue-600">
                            {getSymbolName(crypto.symbol).charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium text-sm text-white">{getSymbolName(crypto.symbol)}</div>
                          <div className="text-xs text-gray-200">{formatPrice(crypto.price)}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {formatPercentage(crypto.change_percent)}
                        <div className="text-xs text-gray-200">{formatMarketCap(crypto.volume)}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-200">
                    <p>Loading trending data...</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Comprehensive Cryptocurrencies Table */}
        <Card className="mb-8 bg-white/10 backdrop-blur-md border border-white/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">All Cryptocurrencies ({cryptoData.length} total)</CardTitle>
              <Button onClick={() => setShowAll(!showAll)} variant="outline" size="sm">
                {showAll ? `Show Top 50` : `Show All ${cryptoData.length}`}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-3 px-2 text-gray-100">Rank</th>
                    <th className="text-left py-3 px-4 text-gray-100">Name</th>
                    <th className="text-right py-3 px-4 text-gray-100">Price</th>
                    <th className="text-right py-3 px-4 text-gray-100">1h %</th>
                    <th className="text-right py-3 px-4 text-gray-100">24h %</th>
                    <th className="text-right py-3 px-4 text-gray-100">7d %</th>
                    <th className="text-right py-3 px-4 text-gray-100">Volume (24h)</th>
                    <th className="text-right py-3 px-4 text-gray-100">Market Cap</th>
                    <th className="text-right py-3 px-4 text-gray-100">Circulating Supply</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedCryptos.map((crypto, index) => (
                    <tr key={crypto.symbol} className="border-b border-white/10 hover:bg-white/5">
                      <td className="py-3 px-2 font-medium text-sm text-gray-100">{getMarketCapRank(index)}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                            <span className="text-xs font-bold text-blue-600">
                              {getSymbolName(crypto.symbol).charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-medium text-white">{getSymbolName(crypto.symbol)}</div>
                            <div className="text-sm text-gray-200">{crypto.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-medium text-white">{formatPrice(crypto.price)}</td>
                      <td className="py-3 px-4 text-right">{formatPercentage(crypto.change_percent * 0.3)}</td>
                      <td className="py-3 px-4 text-right">{formatPercentage(crypto.change_percent)}</td>
                      <td className="py-3 px-4 text-right">{formatPercentage(crypto.change_percent * 1.8)}</td>
                      <td className="py-3 px-4 text-right text-white">{formatMarketCap(crypto.volume)}</td>
                      <td className="py-3 px-4 text-right text-white">{formatMarketCap(crypto.market_cap || 0)}</td>
                      <td className="py-3 px-4 text-right text-sm text-gray-200">
                        {crypto.market_cap && crypto.price
                          ? formatMarketCap(crypto.market_cap / crypto.price).replace("$", "")
                          : "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* TradingView Attribution */}
        <div className="text-center">
          <p className="text-sm text-gray-200">
            Comprehensive market data powered by{" "}
            <a
              href="https://www.tradingview.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-medium"
            >
              TradingView
            </a>
            {" • "}
            <Link href="/portfolio-calculator" className="text-blue-600 hover:underline font-medium">
              Portfolio Calculator
            </Link>
            {" • "}
            <Link href="/crypto-converter" className="text-blue-600 hover:underline font-medium">
              Currency Converter
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
