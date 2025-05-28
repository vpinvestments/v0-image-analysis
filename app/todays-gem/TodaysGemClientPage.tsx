"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  TrendingUp,
  BarChart2,
  DollarSign,
  Percent,
  AlertTriangle,
  Star,
  Activity,
  Users,
  MessageSquare,
  TrendingDown,
  Zap,
  Award,
  Shield,
  ExternalLink,
} from "lucide-react"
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
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      const data = await getGemData()
      setGemDataState(data)
      setIsLoaded(true)
    }

    fetchData()
  }, [])

  if (!gemDataState) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-indigo-900">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white mb-4"></div>
          <h2 className="text-xl text-white font-medium">Discovering today's gem...</h2>
        </div>
      </div>
    )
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

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-24 relative overflow-hidden">
          {/* Abstract background elements */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute top-0 left-0 w-full h-full">
              <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="b" gradientTransform="rotate(45 0.5 0.5)">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,1000 C200,800 350,50 500,100 C650,150 700,300 800,400 C900,500 1000,600 1000,1000 Z"
                  fill="url(#b)"
                />
              </svg>
            </div>
          </div>

          <FluidContainer className="relative z-10">
            <motion.div
              className="flex flex-col items-start space-y-6"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.2,
                  },
                },
              }}
            >
              <motion.div variants={fadeIn} custom={0}>
                <Link
                  href="/"
                  className="flex items-center text-sm font-medium text-blue-100 hover:text-white transition-colors bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Link>
              </motion.div>

              <motion.div variants={fadeIn} custom={1} className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                  <Star className="h-8 w-8 text-yellow-300" />
                </div>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold">Today's Gem</h1>
              </motion.div>

              <motion.div
                variants={fadeIn}
                custom={2}
                className="flex flex-col md:flex-row md:items-center md:space-x-6 space-y-4 md:space-y-0"
              >
                <div className="flex items-center space-x-4">
                  <div className="relative h-16 w-16 rounded-full overflow-hidden bg-white/20 p-1">
                    <Image
                      src="/placeholder.svg?height=60&width=60&query=solana logo"
                      alt="Solana Logo"
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">
                      {gemData.name} ({gemData.symbol})
                    </h2>
                    <div className="flex items-center mt-1">
                      <span className="text-xl font-semibold">{formatCurrency(gemData.currentPrice)}</span>
                      <span
                        className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${
                          gemData.priceChange24h >= 0 ? "bg-green-500/20 text-green-100" : "bg-red-500/20 text-red-100"
                        }`}
                      >
                        {gemData.priceChange24h >= 0 ? "+" : ""}
                        {gemData.priceChange24h}%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="h-12 w-px bg-white/20 hidden md:block"></div>

                <div className="flex items-center space-x-2 text-blue-100 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Clock className="h-4 w-4 text-blue-200" />
                  <span className="text-sm">
                    Updated: {formatDate(gemData.lastUpdated)} • Next update in{" "}
                    <span className="font-medium text-white">
                      <UpdateCountdown nextUpdateTime={gemData.nextUpdate} />
                    </span>
                  </span>
                </div>
              </motion.div>

              <motion.div variants={fadeIn} custom={3} className="w-full pt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-blue-200 uppercase tracking-wider">Market Cap</p>
                    <p className="font-semibold text-lg">{formatCurrency(gemData.marketCap)}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-blue-200 uppercase tracking-wider">24h Volume</p>
                    <p className="font-semibold text-lg">{formatCurrency(gemData.volume24h)}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-blue-200 uppercase tracking-wider">All-Time High</p>
                    <p className="font-semibold text-lg">{formatCurrency(gemData.allTimeHigh)}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-blue-200 uppercase tracking-wider">Market Rank</p>
                    <p className="font-semibold text-lg">#5</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </FluidContainer>
        </div>

        <FluidContainer className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <motion.div
              className="lg:col-span-2 space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* TradingView Chart - Moved to top for prominence */}
              <motion.div
                className="bg-white rounded-2xl shadow-xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
                  <h2 className="text-xl font-bold flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Live Price Chart
                  </h2>
                </div>
                <div style={{ height: "400px" }}>
                  <iframe
                    src="https://s.tradingview.com/widgetembed/?frameElementId=tradingview_76d87&symbol=BINANCE%3ASOLUSD&interval=4H&hidesidetoolbar=0&hidetoptoolbar=0&symboledit=1&saveimage=1&toolbarbg=F1F3F6&studies=[]&hideideas=1&theme=Light&style=1&timezone=Etc%2FUTC&studies_overrides={}&overrides={}&enabled_features=[]&disabled_features=[]&locale=en&utm_source=localhost&utm_medium=widget&utm_campaign=chart&utm_term=BINANCE%3ASOLUSD"
                    style={{ width: "100%", height: "100%", border: "none" }}
                    title="TradingView Chart"
                  />
                </div>
              </motion.div>

              {/* Technical Analysis */}
              <motion.div
                className="bg-white rounded-2xl shadow-xl p-6 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <BarChart2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Technical Analysis</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Technical Indicators */}
                  <div>
                    <h3 className="font-semibold mb-4 text-gray-700 flex items-center">
                      <Activity className="h-4 w-4 mr-2 text-blue-500" />
                      Technical Indicators
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-blue-100">
                        <span className="text-sm font-medium text-gray-700">RSI (14)</span>
                        <div className="flex items-center">
                          <span className="text-sm mr-2 font-mono">58.3</span>
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-lg text-xs font-semibold">
                            Neutral
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-blue-100">
                        <span className="text-sm font-medium text-gray-700">MACD</span>
                        <div className="flex items-center">
                          <span className="text-sm mr-2 font-mono">+2.14</span>
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-lg text-xs font-semibold">
                            Bullish
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-blue-100">
                        <span className="text-sm font-medium text-gray-700">Bollinger Bands</span>
                        <div className="flex items-center">
                          <span className="text-sm mr-2 font-mono">Mid-Band</span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-lg text-xs font-semibold">
                            Consolidating
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-blue-100">
                        <span className="text-sm font-medium text-gray-700">Moving Average (50)</span>
                        <div className="flex items-center">
                          <span className="text-sm mr-2 font-mono">$138.45</span>
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-lg text-xs font-semibold">
                            Above
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-blue-100">
                        <span className="text-sm font-medium text-gray-700">Volume Profile</span>
                        <div className="flex items-center">
                          <span className="text-sm mr-2 font-mono">High</span>
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-lg text-xs font-semibold">
                            Strong
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chart Patterns */}
                  <div>
                    <h3 className="font-semibold mb-4 text-gray-700 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2 text-blue-500" />
                      Chart Patterns & Signals
                    </h3>
                    <div className="space-y-4">
                      <div className="p-4 border border-green-200 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                        <h4 className="font-medium text-green-800 mb-2 flex items-center">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Ascending Triangle
                        </h4>
                        <p className="text-sm text-green-700">
                          Price is forming an ascending triangle pattern with higher lows and consistent resistance at
                          $150. Breakout above this level could target $175-$180.
                        </p>
                      </div>
                      <div className="p-4 border border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                        <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                          <BarChart2 className="h-4 w-4 mr-2" />
                          Volume Confirmation
                        </h4>
                        <p className="text-sm text-blue-700">
                          Recent price movements are supported by above-average volume, indicating strong institutional
                          interest and conviction in the current trend.
                        </p>
                      </div>
                      <div className="p-4 border border-purple-200 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl">
                        <h4 className="font-medium text-purple-800 mb-2 flex items-center">
                          <Activity className="h-4 w-4 mr-2" />
                          Fibonacci Levels
                        </h4>
                        <p className="text-sm text-purple-700">
                          Price is currently testing the 61.8% Fibonacci retracement level from the recent high. This
                          level often acts as strong support in uptrends.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Price Levels */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <h3 className="font-semibold mb-4 text-gray-700">Key Price Levels</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm text-gray-500 mb-3 flex items-center">
                        <TrendingUp className="h-4 w-4 mr-2 text-red-500" />
                        Resistance Levels
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {gemData.analysis.keyResistanceLevels.map((level, index) => (
                          <div
                            key={`resistance-${index}`}
                            className="px-4 py-2 bg-gradient-to-r from-red-50 to-red-100 text-red-700 rounded-xl text-sm font-medium border border-red-200 shadow-sm"
                          >
                            ${level}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-500 mb-3 flex items-center">
                        <TrendingDown className="h-4 w-4 mr-2 text-green-500" />
                        Support Levels
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {gemData.analysis.keySupportLevels.map((level, index) => (
                          <div
                            key={`support-${index}`}
                            className="px-4 py-2 bg-gradient-to-r from-green-50 to-green-100 text-green-700 rounded-xl text-sm font-medium border border-green-200 shadow-sm"
                          >
                            ${level}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Social Media Metrics */}
              <motion.div
                className="bg-white rounded-2xl shadow-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <div className="flex items-center mb-6">
                  <div className="bg-purple-100 p-2 rounded-lg mr-3">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Social Media Sentiment</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 shadow-sm">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-200 mb-4">
                      <MessageSquare className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-blue-600">847K</div>
                    <div className="text-sm text-gray-600">Twitter Followers</div>
                    <div className="text-xs text-green-600 mt-1 flex items-center justify-center">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +2.3% (24h)
                    </div>
                  </div>
                  <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 shadow-sm">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-200 mb-4">
                      <Users className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-purple-600">92.4K</div>
                    <div className="text-sm text-gray-600">Reddit Members</div>
                    <div className="text-xs text-green-600 mt-1 flex items-center justify-center">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +1.8% (24h)
                    </div>
                  </div>
                  <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 shadow-sm">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-200 mb-4">
                      <Percent className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">78%</div>
                    <div className="text-sm text-gray-600">Positive Sentiment</div>
                    <div className="text-xs text-green-600 mt-1 flex items-center justify-center">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +5% (24h)
                    </div>
                  </div>
                  <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200 shadow-sm">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-200 mb-4">
                      <Zap className="h-6 w-6 text-orange-600" />
                    </div>
                    <div className="text-2xl font-bold text-orange-600">156</div>
                    <div className="text-sm text-gray-600">Social Volume Score</div>
                    <div className="text-xs text-green-600 mt-1 flex items-center justify-center">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +12% (24h)
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3 text-gray-700 flex items-center">
                      <MessageSquare className="h-4 w-4 mr-2 text-blue-500" />
                      Trending Topics
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-2 bg-blue-100 text-blue-800 rounded-xl text-sm font-medium border border-blue-200 shadow-sm">
                        #SolanaUpgrade
                      </span>
                      <span className="px-3 py-2 bg-blue-100 text-blue-800 rounded-xl text-sm font-medium border border-blue-200 shadow-sm">
                        #DeFiGrowth
                      </span>
                      <span className="px-3 py-2 bg-blue-100 text-blue-800 rounded-xl text-sm font-medium border border-blue-200 shadow-sm">
                        #NFTMarketplace
                      </span>
                      <span className="px-3 py-2 bg-blue-100 text-blue-800 rounded-xl text-sm font-medium border border-blue-200 shadow-sm">
                        #InstitutionalAdoption
                      </span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3 text-gray-700 flex items-center">
                      <Award className="h-4 w-4 mr-2 text-blue-500" />
                      Key Influencer Mentions
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                            <Users className="h-4 w-4 text-blue-600" />
                          </div>
                          <span className="font-medium">@crypto_analyst</span>
                        </div>
                        <span className="text-green-600 font-medium">Bullish</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                            <Users className="h-4 w-4 text-blue-600" />
                          </div>
                          <span className="font-medium">@blockchain_expert</span>
                        </div>
                        <span className="text-green-600 font-medium">Positive</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                            <Users className="h-4 w-4 text-blue-600" />
                          </div>
                          <span className="font-medium">@defi_researcher</span>
                        </div>
                        <span className="text-yellow-600 font-medium">Neutral</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Catalysts and Risks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  className="bg-white rounded-2xl shadow-xl p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <div className="flex items-center mb-6">
                    <div className="bg-green-100 p-2 rounded-lg mr-3">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800">Growth Catalysts</h2>
                  </div>
                  <ul className="space-y-4">
                    {gemData.analysis.catalysts.map((catalyst, index) => (
                      <li key={`catalyst-${index}`} className="flex items-start">
                        <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5">
                          <ArrowRight className="h-3 w-3 text-green-600" />
                        </div>
                        <span className="text-gray-700">{catalyst}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div
                  className="bg-white rounded-2xl shadow-xl p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <div className="flex items-center mb-6">
                    <div className="bg-amber-100 p-2 rounded-lg mr-3">
                      <AlertTriangle className="h-6 w-6 text-amber-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800">Risk Factors</h2>
                  </div>
                  <ul className="space-y-4">
                    {gemData.analysis.risks.map((risk, index) => (
                      <li key={`risk-${index}`} className="flex items-start">
                        <div className="flex-shrink-0 h-6 w-6 rounded-full bg-amber-100 flex items-center justify-center mr-3 mt-0.5">
                          <AlertTriangle className="h-3 w-3 text-amber-600" />
                        </div>
                        <span className="text-gray-700">{risk}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              {/* Why this gem */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border-t-4 border-blue-600">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Star className="h-6 w-6 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">Why {gemData.name} Is Today's Gem</h2>
                </div>
                <div className="prose prose-blue">
                  <p className="text-gray-700 mb-4">
                    Solana has shown remarkable resilience and growth potential in the current market conditions. With
                    its high-performance blockchain capable of processing thousands of transactions per second at
                    minimal cost, it continues to attract developers and users alike.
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
              </div>

              {/* Key metrics */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center mb-6">
                  <div className="bg-indigo-100 p-2 rounded-lg mr-3">
                    <BarChart2 className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">Key Metrics</h2>
                </div>
                <div className="space-y-5">
                  <div className="flex items-center p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-blue-100">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mr-4">
                      <BarChart2 className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Market Rank</p>
                      <p className="font-bold text-xl text-gray-800">#5</p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-blue-100">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mr-4">
                      <DollarSign className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Price to ATH Ratio</p>
                      <p className="font-bold text-xl text-gray-800">-45.04%</p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-blue-100">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mr-4">
                      <Percent className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Market Dominance</p>
                      <p className="font-bold text-xl text-gray-800">2.8%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related services */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center mb-6">
                  <div className="bg-purple-100 p-2 rounded-lg mr-3">
                    <Shield className="h-6 w-6 text-purple-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">Our Services</h2>
                </div>
                <div className="space-y-4">
                  <Link
                    href="/vp-vault"
                    className="block p-5 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-300 border border-blue-200 shadow-sm group"
                  >
                    <div className="flex items-center">
                      <h3 className="font-semibold text-blue-700 group-hover:text-blue-800">VP Vault</h3>
                      <ExternalLink className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      Secure multi-signature custody solution for your crypto assets
                    </p>
                  </Link>
                  <Link
                    href="/vp-crypto-control"
                    className="block p-5 bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-xl hover:from-indigo-100 hover:to-indigo-200 transition-all duration-300 border border-indigo-200 shadow-sm group"
                  >
                    <div className="flex items-center">
                      <h3 className="font-semibold text-indigo-700 group-hover:text-indigo-800">VP Crypto Control</h3>
                      <ExternalLink className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-600" />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">Professional trading service with API integration</p>
                  </Link>
                  <Link
                    href="/market-analysis"
                    className="block p-5 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl hover:from-purple-100 hover:to-purple-200 transition-all duration-300 border border-purple-200 shadow-sm group"
                  >
                    <div className="flex items-center">
                      <h3 className="font-semibold text-purple-700 group-hover:text-purple-800">Market Analysis</h3>
                      <ExternalLink className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-purple-600" />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">In-depth market analysis and cryptocurrency insights</p>
                  </Link>
                </div>
              </div>
            </motion.div>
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
