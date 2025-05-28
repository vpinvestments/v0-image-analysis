"use client"
import Link from "next/link"
import { Search, Menu, X, ArrowUp, ArrowDown, Activity, RefreshCw, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"

interface CryptoCurrency {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  fully_diluted_valuation: number | null
  total_volume: number
  high_24h: number
  low_24h: number
  price_change_24h: number
  price_change_percentage_24h: number
  market_cap_change_24h: number
  market_cap_change_percentage_24h: number
  circulating_supply: number
  total_supply: number | null
  max_supply: number | null
  ath: number
  ath_change_percentage: number
  ath_date: string
  atl: number
  atl_change_percentage: number
  atl_date: string
  last_updated: string
}

export default function CryptoRankingsPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [cryptoData, setCryptoData] = useState<CryptoCurrency[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [filteredData, setFilteredData] = useState<CryptoCurrency[]>([])

  // Fetch cryptocurrency data from CoinGecko API
  const fetchCryptoData = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false&price_change_percentage=24h",
      )

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: CryptoCurrency[] = await response.json()
      setCryptoData(data)
      setFilteredData(data)
      setLastUpdated(new Date())
    } catch (err) {
      console.error("Error fetching crypto data:", err)
      setError("Failed to fetch cryptocurrency data. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  // Filter data based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredData(cryptoData)
    } else {
      const filtered = cryptoData.filter(
        (crypto) =>
          crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
      )
      setFilteredData(filtered)
    }
  }, [searchQuery, cryptoData])

  // Fetch data on component mount
  useEffect(() => {
    fetchCryptoData()

    // Refresh data every 5 minutes
    const interval = setInterval(fetchCryptoData, 5 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  const formatPrice = (price: number) => {
    if (price < 0.01) {
      return `$${price.toFixed(6)}`
    } else if (price < 1) {
      return `$${price.toFixed(4)}`
    } else if (price < 100) {
      return `$${price.toFixed(2)}`
    } else {
      return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }
  }

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`
    } else {
      return `$${marketCap.toLocaleString()}`
    }
  }

  const formatVolume = (volume: number) => {
    if (volume >= 1e9) {
      return `$${(volume / 1e9).toFixed(2)}B`
    } else if (volume >= 1e6) {
      return `$${(volume / 1e6).toFixed(2)}M`
    } else if (volume >= 1e3) {
      return `$${(volume / 1e3).toFixed(2)}K`
    } else {
      return `$${volume.toLocaleString()}`
    }
  }

  const getPriceChangeColor = (change: number) => {
    if (change > 0) return "text-green-600"
    if (change < 0) return "text-red-600"
    return "text-gray-600"
  }

  const getPriceChangeIcon = (change: number) => {
    if (change > 0) return <ArrowUp className="h-4 w-4" />
    if (change < 0) return <ArrowDown className="h-4 w-4" />
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-blue-700 text-white text-sm">
        <FluidContainer>
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center space-x-4">
              <span className="text-xl font-bold">VP INVESTMENTS</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/customer-service" className="hover:underline">
                CUSTOMER SERVICE
              </Link>
              <span>|</span>
              <a href="#" className="hover:underline">
                PROFILE
              </a>
              <span>|</span>
              <a href="https://cryptosignals.ro/register" className="hover:underline">
                Deschide Cont
              </a>
              <span>|</span>
              <a href="#" className="hover:underline">
                VP ASSISTANT
              </a>
              <span>|</span>
              <a href="#" className="hover:underline">
                LOG IN
              </a>
            </div>
            <div className="hidden md:flex items-center">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search cryptocurrencies..."
                  className="w-64 pl-4 pr-10 py-1 rounded-full text-black"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>

      {/* Main Navigation */}
      <nav className="text-white shadow-lg" style={{ backgroundColor: "#27ae60" }}>
        <FluidContainer>
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Link href="/" className="hover:text-green-200 font-medium">
                ← Back to Home
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md hover:bg-green-600 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="hover:text-green-200 font-medium">
                Home
              </Link>
              <Link href="/market-analysis" className="hover:text-green-200 font-medium">
                Market Analysis
              </Link>
              <span className="text-green-200 font-medium">Crypto Rankings</span>
              <a href="#" className="hover:text-green-200 font-medium">
                Products
              </a>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-green-600 py-4">
              <div className="space-y-4">
                <Link href="/" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                  Home
                </Link>
                <Link
                  href="/market-analysis"
                  className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors"
                >
                  Market Analysis
                </Link>
                <span className="block py-2 px-4 bg-green-600 rounded-md font-medium">Crypto Rankings</span>
                <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                  Products
                </a>
              </div>
            </div>
          )}
        </FluidContainer>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-16">
        <FluidContainer>
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Top 50 Cryptocurrencies</h1>
            <p className="text-xl text-blue-100 mb-6">
              Real-time market data for the top cryptocurrencies by market capitalization
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Activity className="h-4 w-4 mr-2" />
                Live Data
              </Badge>
              {lastUpdated && (
                <span className="text-blue-100 text-sm">Last updated: {lastUpdated.toLocaleTimeString()}</span>
              )}
            </div>
          </div>
        </FluidContainer>
      </div>

      {/* Search and Refresh */}
      <div className="bg-white py-6 border-b">
        <FluidContainer>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="relative md:hidden">
                <Input
                  type="text"
                  placeholder="Search cryptocurrencies..."
                  className="w-64 pl-4 pr-10 py-2 rounded-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              </div>
              <div className="text-sm text-gray-600">
                Showing {filteredData.length} of {cryptoData.length} cryptocurrencies
              </div>
            </div>
            <Button onClick={fetchCryptoData} disabled={loading} className="bg-blue-600 hover:bg-blue-700">
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh Data
            </Button>
          </div>
        </FluidContainer>
      </div>

      {/* Main Content */}
      <div className="py-8">
        <FluidContainer>
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading cryptocurrency data...</p>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden lg:block bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Rank
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Price
                        </th>
                        <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          24h Change
                        </th>
                        <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Market Cap
                        </th>
                        <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Volume (24h)
                        </th>
                        <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Circulating Supply
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredData.map((crypto) => (
                        <tr key={crypto.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-gray-300 mr-2 cursor-pointer hover:text-yellow-400" />
                              <span className="text-sm font-medium text-gray-900">{crypto.market_cap_rank}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img
                                src={crypto.image || "/placeholder.svg"}
                                alt={crypto.name}
                                className="h-8 w-8 rounded-full mr-3"
                              />
                              <div>
                                <div className="text-sm font-medium text-gray-900">{crypto.name}</div>
                                <div className="text-sm text-gray-500 uppercase">{crypto.symbol}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            <div className="text-sm font-medium text-gray-900">{formatPrice(crypto.current_price)}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            <div
                              className={`flex items-center justify-end space-x-1 ${getPriceChangeColor(crypto.price_change_percentage_24h)}`}
                            >
                              {getPriceChangeIcon(crypto.price_change_percentage_24h)}
                              <span className="text-sm font-medium">
                                {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            <div className="text-sm font-medium text-gray-900">
                              {formatMarketCap(crypto.market_cap)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            <div className="text-sm text-gray-900">{formatVolume(crypto.total_volume)}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            <div className="text-sm text-gray-900">
                              {crypto.circulating_supply.toLocaleString(undefined, { maximumFractionDigits: 0 })}{" "}
                              {crypto.symbol.toUpperCase()}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {filteredData.map((crypto) => (
                  <Card key={crypto.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-gray-500">#{crypto.market_cap_rank}</span>
                          <img
                            src={crypto.image || "/placeholder.svg"}
                            alt={crypto.name}
                            className="h-8 w-8 rounded-full"
                          />
                          <div>
                            <div className="font-semibold text-gray-900">{crypto.name}</div>
                            <div className="text-sm text-gray-500 uppercase">{crypto.symbol}</div>
                          </div>
                        </div>
                        <Star className="h-5 w-5 text-gray-300 cursor-pointer hover:text-yellow-400" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-gray-500">Price</div>
                          <div className="text-lg font-semibold text-gray-900">{formatPrice(crypto.current_price)}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">24h Change</div>
                          <div
                            className={`flex items-center space-x-1 ${getPriceChangeColor(crypto.price_change_percentage_24h)}`}
                          >
                            {getPriceChangeIcon(crypto.price_change_percentage_24h)}
                            <span className="font-semibold">
                              {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Market Cap</div>
                          <div className="font-semibold text-gray-900">{formatMarketCap(crypto.market_cap)}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Volume (24h)</div>
                          <div className="font-semibold text-gray-900">{formatVolume(crypto.total_volume)}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </FluidContainer>
      </div>

      {/* Data Source Info */}
      <div className="bg-white py-8 border-t">
        <FluidContainer>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Live data from CoinGecko API</span>
              </div>
              <div className="flex items-center space-x-2">
                <RefreshCw className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">Updates every 5 minutes</span>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              Data provided by CoinGecko. Prices and market data are for informational purposes only and should not be
              considered as financial advice.
            </p>
          </div>
        </FluidContainer>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <FluidContainer>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">VP INVESTMENTS</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Professional cryptocurrency trading and investment solutions with cutting-edge blockchain technology and
                expert portfolio management.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/market-analysis" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Market Analysis
                  </Link>
                </li>
                <li>
                  <Link href="/crypto-rankings" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Crypto Rankings
                  </Link>
                </li>
                <li>
                  <Link href="/customer-service" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Customer Service
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Trading Guides
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    API Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Security Center
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
              <div className="text-gray-300 text-sm space-y-1">
                <p>support@vpinvestments.com</p>
                <p>+40 750 228 948</p>
                <p>Mon-Fri: 9:00 AM - 6:00 PM EST</p>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="text-center">
              <div className="text-gray-400 text-sm">© 2024 VP Investments. All rights reserved.</div>
            </div>
          </div>
        </FluidContainer>
      </footer>
    </div>
  )
}
