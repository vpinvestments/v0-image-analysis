"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  DollarSign,
  BarChart3,
  Bitcoin,
  Activity,
  Percent,
  Flame,
  Scale,
  LineChart,
} from "lucide-react"
import Link from "next/link"

interface CryptoData {
  id: string
  name: string
  symbol: string
  current_price: number
  price_change_percentage_24h: number
  market_cap: number
  total_volume: number
  image: string
}

interface GlobalData {
  total_market_cap: { usd: number }
  total_volume: { usd: number }
  market_cap_percentage: { btc: number }
  active_cryptocurrencies: number
  market_cap_change_percentage_24h_usd: number
}

interface OpenInterestData {
  total: number
  change_24h: number
  exchanges: {
    name: string
    value: number
    change_24h: number
  }[]
}

interface LiquidationData {
  total_24h: number
  longs_24h: number
  shorts_24h: number
  largest: {
    amount: number
    symbol: string
    type: string
  }
}

interface FundingRateData {
  symbol: string
  rate: number
  exchange: string
}

interface LongShortRatioData {
  symbol: string
  ratio: number
  longs_percentage: number
  shorts_percentage: number
}

interface AltcoinSeasonData {
  index: number
  status: string
  btc_dominance: number
}

export default function MarketOverviewPage() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([])
  const [globalData, setGlobalData] = useState<GlobalData | null>(null)
  const [gainers, setGainers] = useState<CryptoData[]>([])
  const [losers, setLosers] = useState<CryptoData[]>([])
  const [openInterest, setOpenInterest] = useState<OpenInterestData | null>(null)
  const [liquidations, setLiquidations] = useState<LiquidationData | null>(null)
  const [fundingRates, setFundingRates] = useState<FundingRateData[]>([])
  const [longShortRatio, setLongShortRatio] = useState<LongShortRatioData[]>([])
  const [altcoinSeason, setAltcoinSeason] = useState<AltcoinSeasonData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchMarketData = async () => {
    try {
      setError(null)

      // Fetch global market data
      const globalResponse = await fetch("https://api.coingecko.com/api/v3/global")
      const globalResult = await globalResponse.json()
      setGlobalData(globalResult.data)

      // Fetch top 100 cryptocurrencies for comprehensive data
      const cryptoResponse = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h",
      )
      const cryptoResult = await cryptoResponse.json()

      // Set top 10 for main display
      setCryptoData(cryptoResult.slice(0, 10))

      // Sort for gainers and losers (excluding stablecoins)
      const filtered = cryptoResult.filter(
        (coin: CryptoData) => !["usdt", "usdc", "busd", "dai", "tusd", "usdp"].includes(coin.id),
      )

      const sortedGainers = [...filtered]
        .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
        .slice(0, 5)

      const sortedLosers = [...filtered]
        .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
        .slice(0, 5)

      setGainers(sortedGainers)
      setLosers(sortedLosers)

      // Fetch advanced market metrics
      await fetchAdvancedMetrics()

      setLastUpdated(new Date())
      setLoading(false)
    } catch (err) {
      setError("Failed to fetch market data. Please try again.")
      setLoading(false)
    }
  }

  const fetchAdvancedMetrics = async () => {
    try {
      // Simulate fetching open interest data (in production, replace with actual API)
      const openInterestData: OpenInterestData = {
        total: 18.7e9, // $18.7 billion
        change_24h: 3.2,
        exchanges: [
          { name: "Binance", value: 7.2e9, change_24h: 2.8 },
          { name: "OKX", value: 3.8e9, change_24h: 4.1 },
          { name: "Bybit", value: 2.9e9, change_24h: 1.7 },
          { name: "Deribit", value: 2.1e9, change_24h: -0.8 },
          { name: "BitMEX", value: 1.2e9, change_24h: -1.2 },
        ],
      }
      setOpenInterest(openInterestData)

      // Simulate fetching liquidation data
      const liquidationData: LiquidationData = {
        total_24h: 142.5e6, // $142.5 million
        longs_24h: 98.3e6,
        shorts_24h: 44.2e6,
        largest: {
          amount: 8.7e6,
          symbol: "BTC",
          type: "long",
        },
      }
      setLiquidations(liquidationData)

      // Simulate fetching funding rates
      const fundingRatesData: FundingRateData[] = [
        { symbol: "BTC", rate: 0.0012, exchange: "Binance" },
        { symbol: "ETH", rate: 0.0008, exchange: "Binance" },
        { symbol: "SOL", rate: 0.0021, exchange: "Bybit" },
        { symbol: "BNB", rate: -0.0005, exchange: "OKX" },
        { symbol: "XRP", rate: 0.0003, exchange: "Binance" },
      ]
      setFundingRates(fundingRatesData)

      // Simulate fetching long/short ratio
      const longShortRatioData: LongShortRatioData[] = [
        { symbol: "BTC", ratio: 1.27, longs_percentage: 56, shorts_percentage: 44 },
        { symbol: "ETH", ratio: 1.15, longs_percentage: 53.5, shorts_percentage: 46.5 },
        { symbol: "SOL", ratio: 1.42, longs_percentage: 58.7, shorts_percentage: 41.3 },
        { symbol: "BNB", ratio: 0.92, longs_percentage: 47.9, shorts_percentage: 52.1 },
        { symbol: "XRP", ratio: 1.08, longs_percentage: 51.9, shorts_percentage: 48.1 },
      ]
      setLongShortRatio(longShortRatioData)

      // Simulate fetching altcoin season index
      const altcoinSeasonData: AltcoinSeasonData = {
        index: 67,
        status: "Altcoin Season",
        btc_dominance: globalData?.market_cap_percentage.btc || 0,
      }
      setAltcoinSeason(altcoinSeasonData)
    } catch (err) {
      console.error("Failed to fetch advanced metrics", err)
    }
  }

  useEffect(() => {
    fetchMarketData()

    // Set up auto-refresh every 5 minutes
    const interval = setInterval(fetchMarketData, 5 * 60 * 1000)

    return () => clearInterval(interval)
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

  const formatFundingRate = (rate: number) => {
    const isPositive = rate >= 0
    return (
      <span className={`${isPositive ? "text-green-600" : "text-red-600"}`}>
        {isPositive ? "+" : ""}
        {(rate * 100).toFixed(4)}%
      </span>
    )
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
              Real-time market data and insights for the top cryptocurrencies. Updated every 5 minutes.
            </p>
            {lastUpdated && (
              <div className="flex items-center justify-center space-x-2 text-blue-100">
                <Activity className="h-4 w-4" />
                <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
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
                    <p className="text-2xl font-bold text-gray-900">
                      {formatMarketCap(globalData.total_market_cap.usd)}
                    </p>
                    {formatPercentage(globalData.market_cap_change_percentage_24h_usd)}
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
                    <p className="text-2xl font-bold text-gray-900">{formatMarketCap(globalData.total_volume.usd)}</p>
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
                    <p className="text-2xl font-bold text-gray-900">
                      {globalData.market_cap_percentage.btc.toFixed(1)}%
                    </p>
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

        {/* Altcoin Season Index */}
        {altcoinSeason && (
          <Card className="mb-8 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center mb-4 md:mb-0">
                  <div className="mr-6">
                    <LineChart className="h-12 w-12 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Altcoin Season Index</h3>
                    <p className="text-gray-600">
                      {altcoinSeason.index < 40
                        ? "Bitcoin Season"
                        : altcoinSeason.index < 60
                          ? "Neutral Market"
                          : "Altcoin Season"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-full md:w-64 bg-gray-200 rounded-full h-4 mr-4">
                    <div
                      className="h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                      style={{ width: `${altcoinSeason.index}%` }}
                    ></div>
                  </div>
                  <span className="text-xl font-bold">{altcoinSeason.index}/100</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Open Interest */}
        {openInterest && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <LineChart className="h-5 w-5 mr-2 text-blue-600" />
                Global Open Interest
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                  <p className="text-3xl font-bold text-gray-900">{formatMarketCap(openInterest.total)}</p>
                  <div className="flex items-center">
                    <span className="mr-2">24h Change:</span>
                    {formatPercentage(openInterest.change_24h)}
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <p className="text-sm text-gray-500 mb-1">
                    Open interest represents the total number of outstanding derivative contracts
                  </p>
                </div>
              </div>

              <h4 className="font-medium text-gray-700 mb-3">Top Exchanges by Open Interest</h4>
              <div className="space-y-3">
                {openInterest.exchanges.map((exchange, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="w-8 text-gray-500">{index + 1}.</span>
                      <span className="font-medium">{exchange.name}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-900 font-medium">{formatMarketCap(exchange.value)}</span>
                      <span className="w-20 text-right">{formatPercentage(exchange.change_24h)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Liquidations */}
        {liquidations && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Flame className="h-5 w-5 mr-2 text-red-500" />
                Liquidations (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Total Liquidations</p>
                  <p className="text-2xl font-bold text-gray-900">{formatMarketCap(liquidations.total_24h)}</p>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Long Liquidations</p>
                  <p className="text-2xl font-bold text-red-600">{formatMarketCap(liquidations.longs_24h)}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Short Liquidations</p>
                  <p className="text-2xl font-bold text-green-600">{formatMarketCap(liquidations.shorts_24h)}</p>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-100 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Largest Liquidation</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xl font-bold text-gray-900">{formatMarketCap(liquidations.largest.amount)}</p>
                    <p className="text-sm text-gray-600">
                      {liquidations.largest.symbol} {liquidations.largest.type}
                    </p>
                  </div>
                  <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    Liquidated
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Funding Rates */}
        {fundingRates.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Percent className="h-5 w-5 mr-2 text-blue-600" />
                Funding Rates (8h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-4">
                Funding rates are periodic payments either to traders that are long or short based on the difference
                between perpetual contract markets and spot prices.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Symbol</th>
                      <th className="text-right py-3 px-4">Funding Rate (8h)</th>
                      <th className="text-right py-3 px-4">Exchange</th>
                      <th className="text-right py-3 px-4">Annualized</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fundingRates.map((item, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium">{item.symbol}</td>
                        <td className="py-3 px-4 text-right">{formatFundingRate(item.rate)}</td>
                        <td className="py-3 px-4 text-right text-gray-600">{item.exchange}</td>
                        <td className="py-3 px-4 text-right">{formatFundingRate(item.rate * 3 * 365)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Long/Short Ratio */}
        {longShortRatio.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Scale className="h-5 w-5 mr-2 text-blue-600" />
                Long/Short Positions Ratio
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-4">
                The long/short ratio represents the amount of traders in long positions versus short positions.
              </p>

              <div className="space-y-6">
                {longShortRatio.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium">{item.symbol}</div>
                      <div className="text-right">
                        <span className="font-bold">{item.ratio.toFixed(2)}</span>
                        <span className="text-gray-500 text-sm ml-1">Long/Short Ratio</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="flex h-4 rounded-full overflow-hidden">
                        <div className="bg-green-500" style={{ width: `${item.longs_percentage}%` }}></div>
                        <div className="bg-red-500" style={{ width: `${item.shorts_percentage}%` }}></div>
                      </div>
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <div className="text-green-600">{item.longs_percentage}% Longs</div>
                      <div className="text-red-600">{item.shorts_percentage}% Shorts</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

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
                  <div key={crypto.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                      <img
                        src={crypto.image || "/placeholder.svg"}
                        alt={crypto.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <div>
                        <div className="font-medium">{crypto.name}</div>
                        <div className="text-sm text-gray-500">{formatPrice(crypto.current_price)}</div>
                      </div>
                    </div>
                    <div className="text-right">{formatPercentage(crypto.price_change_percentage_24h)}</div>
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
                  <div key={crypto.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                      <img
                        src={crypto.image || "/placeholder.svg"}
                        alt={crypto.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <div>
                        <div className="font-medium">{crypto.name}</div>
                        <div className="text-sm text-gray-500">{formatPrice(crypto.current_price)}</div>
                      </div>
                    </div>
                    <div className="text-right">{formatPercentage(crypto.price_change_percentage_24h)}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start Your Crypto Journey?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Use our professional tools to analyze the market, calculate your portfolio, and make informed investment
              decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/portfolio-calculator">Portfolio Calculator</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/todays-gem">Today's Gem</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
