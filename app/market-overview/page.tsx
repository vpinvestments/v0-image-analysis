"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, RefreshCw, DollarSign, BarChart3, Bitcoin, Activity } from "lucide-react"
import Link from "next/link"
import { tradingViewAPI, type TradingViewQuote, type TradingViewMarketData } from "@/lib/tradingview-api"

export default function MarketOverviewPage() {
  const [cryptoData, setCryptoData] = useState<TradingViewQuote[]>([])
  const [globalData, setGlobalData] = useState<TradingViewMarketData | null>(null)
  const [gainers, setGainers] = useState<TradingViewQuote[]>([])
  const [losers, setLosers] = useState<TradingViewQuote[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchMarketData = async () => {
    try {
      setError(null)
      setLoading(true)

      console.log("Fetching market data from TradingView API...")

      // Fetch global market data
      const globalResult = await tradingViewAPI.getGlobalMarketData()
      setGlobalData(globalResult)

      // Fetch top cryptocurrencies
      const topCryptos = await tradingViewAPI.getTopCryptos(100)
      setCryptoData(topCryptos.slice(0, 10))

      // Sort for gainers and losers (filter out stablecoins)
      const filtered = topCryptos.filter((crypto) => {
        const symbol = crypto.symbol.toLowerCase()
        return !symbol.includes("usdt") && !symbol.includes("usdc") && !symbol.includes("busd")
      })

      const sortedGainers = [...filtered].sort((a, b) => b.change_percent - a.change_percent).slice(0, 5)

      const sortedLosers = [...filtered].sort((a, b) => a.change_percent - b.change_percent).slice(0, 5)

      setGainers(sortedGainers)
      setLosers(sortedLosers)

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

    // Set up auto-refresh every 5 minutes
    const interval = setInterval(
      () => {
        console.log("Auto-refreshing market data from TradingView...")
        fetchMarketData()
      },
      5 * 60 * 1000,
    )

    return () => {
      clearInterval(interval)
      console.log("TradingView market data refresh interval cleared")
    }
  }, [])

  const formatPrice = (price: number) => {
    if (price < 0.01) return `$${price.toFixed(6)}`
    if (price < 1) return `$${price.toFixed(4)}`
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`
    return `$${marketCap.toLocaleString()}`
  }

  const formatPercentage = (percentage: number) => {
    const isPositive = percentage >= 0
    return (
      <span className={`flex items-center ${isPositive ? "text-green-600" : "text-red-600"}`}>
        {isPositive ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
        {Math.abs(percentage).toFixed(2)}%
      </span>
    )
  }

  const getSymbolName = (symbol: string) => {
    return symbol.replace("BINANCE:", "").replace("USDT", "")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="h-12 bg-white/20 rounded-lg mb-4 animate-pulse max-w-md mx-auto"></div>
              <div className="h-6 bg-white/20 rounded-lg max-w-2xl mx-auto animate-pulse"></div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Cryptocurrency Market Overview</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Real-time market data powered by TradingView. Updated every 5 minutes.
            </p>
            {lastUpdated && (
              <div className="flex items-center justify-center space-x-4 text-blue-100">
                <div className="flex items-center space-x-2">
                  <Activity className="h-4 w-4" />
                  <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
                </div>
                <Button
                  onClick={fetchMarketData}
                  disabled={loading}
                  variant="outline"
                  size="sm"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                  {loading ? "Updating..." : "Refresh"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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

        {/* Market Summary Cards */}
        {globalData && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Market Cap</p>
                    <p className="text-2xl font-bold text-gray-900">{formatMarketCap(globalData.total_market_cap)}</p>
                    {formatPercentage(globalData.market_cap_change_24h)}
                  </div>
                  <DollarSign className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">24h Volume</p>
                    <p className="text-2xl font-bold text-gray-900">{formatMarketCap(globalData.total_volume)}</p>
                    <span className="text-sm text-gray-500">Trading Volume</span>
                  </div>
                  <BarChart3 className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Bitcoin Dominance</p>
                    <p className="text-2xl font-bold text-gray-900">{globalData.btc_dominance.toFixed(1)}%</p>
                    <span className="text-sm text-gray-500">Market Share</span>
                  </div>
                  <Bitcoin className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Cryptos</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {globalData.active_cryptocurrencies.toLocaleString()}
                    </p>
                    <span className="text-sm text-gray-500">Cryptocurrencies</span>
                  </div>
                  <Activity className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TradingView Attribution */}
        <div className="mb-8 text-center">
          <p className="text-sm text-gray-500">
            Market data powered by{" "}
            <a
              href="https://www.tradingview.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-medium"
            >
              TradingView
            </a>
          </p>
        </div>

        {/* Gainers and Losers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Biggest Gainers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-600">
                <TrendingUp className="h-5 w-5 mr-2" />
                Biggest Gainers (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {gainers.map((crypto, index) => (
                  <div key={crypto.symbol} className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-600">
                          {getSymbolName(crypto.symbol).charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{getSymbolName(crypto.symbol)}</div>
                        <div className="text-sm text-gray-500">{formatPrice(crypto.price)}</div>
                      </div>
                    </div>
                    <div className="text-right">{formatPercentage(crypto.change_percent)}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Biggest Losers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-red-600">
                <TrendingDown className="h-5 w-5 mr-2" />
                Biggest Losers (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {losers.map((crypto, index) => (
                  <div key={crypto.symbol} className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                      <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                        <span className="text-xs font-bold text-red-600">{getSymbolName(crypto.symbol).charAt(0)}</span>
                      </div>
                      <div>
                        <div className="font-medium">{getSymbolName(crypto.symbol)}</div>
                        <div className="text-sm text-gray-500">{formatPrice(crypto.price)}</div>
                      </div>
                    </div>
                    <div className="text-right">{formatPercentage(crypto.change_percent)}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Cryptocurrencies Table */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Top Cryptocurrencies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4">Rank</th>
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-right py-3 px-4">Price</th>
                    <th className="text-right py-3 px-4">24h Change</th>
                    <th className="text-right py-3 px-4">Volume (24h)</th>
                    <th className="text-right py-3 px-4">Market Cap</th>
                  </tr>
                </thead>
                <tbody>
                  {cryptoData.map((crypto, index) => (
                    <tr key={crypto.symbol} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{index + 1}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                            <span className="text-xs font-bold text-blue-600">
                              {getSymbolName(crypto.symbol).charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-medium">{getSymbolName(crypto.symbol)}</div>
                            <div className="text-sm text-gray-500">{crypto.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-medium">{formatPrice(crypto.price)}</td>
                      <td className="py-3 px-4 text-right">{formatPercentage(crypto.change_percent)}</td>
                      <td className="py-3 px-4 text-right">{formatMarketCap(crypto.volume)}</td>
                      <td className="py-3 px-4 text-right">{formatMarketCap(crypto.market_cap || 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start Your Crypto Journey?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Use our professional tools to analyze the market, calculate your portfolio, and make informed investment
              decisions with TradingView data.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/portfolio-calculator">Portfolio Calculator</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/crypto-converter">Currency Converter</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
