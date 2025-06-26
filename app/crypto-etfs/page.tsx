"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, DollarSign, Users, Building2, ExternalLink } from "lucide-react"
import ETFDetailModal from "@/components/ETFDetailModal"
import Link from "next/link"

interface ETF {
  name: string
  ticker: string
  aum: string
  expenseRatio: string
  ytdReturn: string
  isPositive: boolean
  description: string
  holdings: string[]
  launchDate: string
}

interface InvestmentFund {
  name: string
  type: string
  aum: string
  minInvestment: string
  description: string
  strategy: string
  performance: string
  isPositive: boolean
}

const cryptoETFs: ETF[] = [
  {
    name: "ProShares Bitcoin Strategy ETF",
    ticker: "BITO",
    aum: "$1.2B",
    expenseRatio: "0.95%",
    ytdReturn: "+45.2%",
    isPositive: true,
    description: "First Bitcoin-linked ETF in the US, providing exposure to Bitcoin futures contracts.",
    holdings: ["Bitcoin Futures", "Cash Equivalents", "T-Bills"],
    launchDate: "Oct 2021",
  },
  {
    name: "Grayscale Bitcoin Trust",
    ticker: "GBTC",
    aum: "$8.1B",
    expenseRatio: "1.50%",
    ytdReturn: "+38.7%",
    isPositive: true,
    description: "The world's largest Bitcoin investment vehicle, providing exposure to Bitcoin price movements.",
    holdings: ["Bitcoin", "Cash"],
    launchDate: "Sep 2013",
  },
  {
    name: "VanEck Digital Transformation ETF",
    ticker: "DAPP",
    aum: "$45M",
    expenseRatio: "0.65%",
    ytdReturn: "+22.1%",
    isPositive: true,
    description: "Invests in companies involved in digital transformation and blockchain technology.",
    holdings: ["Coinbase", "MicroStrategy", "Block Inc", "Nvidia"],
    launchDate: "Apr 2021",
  },
  {
    name: "Amplify Transformational Data Sharing ETF",
    ticker: "BLOK",
    aum: "$180M",
    expenseRatio: "0.71%",
    ytdReturn: "+18.9%",
    isPositive: true,
    description: "Actively managed ETF investing in companies developing blockchain technology.",
    holdings: ["Marathon Digital", "Riot Platforms", "Coinbase", "MicroStrategy"],
    launchDate: "Jan 2018",
  },
  {
    name: "Global X Blockchain ETF",
    ticker: "BKCH",
    aum: "$25M",
    expenseRatio: "0.50%",
    ytdReturn: "+15.3%",
    isPositive: true,
    description: "Tracks companies positioned to benefit from blockchain technology adoption.",
    holdings: ["Canaan Inc", "Hut 8 Mining", "Bitfarms", "Core Scientific"],
    launchDate: "Jul 2021",
  },
  {
    name: "Fidelity Wise Origin Bitcoin Fund",
    ticker: "FBTC",
    aum: "$2.8B",
    expenseRatio: "0.25%",
    ytdReturn: "+52.1%",
    isPositive: true,
    description: "Low-cost Bitcoin ETF providing direct exposure to Bitcoin spot prices.",
    holdings: ["Bitcoin", "Cash Equivalents"],
    launchDate: "Jan 2024",
  },
]

const investmentFunds: InvestmentFund[] = [
  {
    name: "Pantera Capital",
    type: "Hedge Fund",
    aum: "$3.2B",
    minInvestment: "$1M",
    description: "First institutional investment firm focused exclusively on blockchain technology.",
    strategy: "Multi-strategy approach including venture capital, hedge fund, and early-stage token investments.",
    performance: "+28.5%",
    isPositive: true,
  },
  {
    name: "Galaxy Digital",
    type: "Investment Management",
    aum: "$2.1B",
    minInvestment: "$250K",
    description: "Diversified financial services and investment management company in the digital asset space.",
    strategy: "Trading, asset management, principal investing, and advisory services.",
    performance: "+31.2%",
    isPositive: true,
  },
  {
    name: "Bitwise Asset Management",
    type: "Asset Manager",
    aum: "$1.8B",
    minInvestment: "$25K",
    description: "Leading crypto asset manager offering index funds and actively managed strategies.",
    strategy: "Index-based and actively managed crypto investment products.",
    performance: "+24.7%",
    isPositive: true,
  },
  {
    name: "CoinShares",
    type: "Digital Asset Manager",
    aum: "$4.2B",
    minInvestment: "$50K",
    description: "Europe's largest digital asset investment firm providing institutional-grade products.",
    strategy: "Passive and active investment strategies across digital assets.",
    performance: "+19.8%",
    isPositive: true,
  },
]

export default function CryptoETFsPage() {
  const [selectedETF, setSelectedETF] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleETFClick = (ticker: string) => {
    setSelectedETF(ticker)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedETF(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Breadcrumb Navigation */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 pt-6 pb-2">
        <nav className="flex items-center space-x-2 text-sm text-gray-300">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <span>-</span>
          <span className="text-gray-400">Market Data</span>
          <span>-</span>
          <span className="text-white font-medium">Crypto ETFs</span>
        </nav>
      </div>
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        {/* Simple Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-white mb-2">Crypto ETFs & Investment Funds</h1>
          <p className="text-gray-100">Professional cryptocurrency investment vehicles and institutional-grade funds</p>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          <Card className="text-center backdrop-blur-md bg-white/10 border border-white/20">
            <CardContent className="pt-6">
              <DollarSign className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">$25.8B</h3>
              <p className="text-gray-100">Total Crypto ETF AUM</p>
            </CardContent>
          </Card>
          <Card className="text-center backdrop-blur-md bg-white/10 border border-white/20">
            <CardContent className="pt-6">
              <Building2 className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">47</h3>
              <p className="text-gray-100">Active Crypto ETFs</p>
            </CardContent>
          </Card>
          <Card className="text-center backdrop-blur-md bg-white/10 border border-white/20">
            <CardContent className="pt-6">
              <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">2.1M</h3>
              <p className="text-gray-100">Institutional Investors</p>
            </CardContent>
          </Card>
        </div>

        {/* Crypto ETFs Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8">Cryptocurrency ETFs</h2>
          <p className="text-gray-100 mb-8">
            Click any ETF card to view detailed information, real-time pricing, and comprehensive analysis.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {cryptoETFs.map((etf) => (
              <Card
                key={etf.ticker}
                className="hover:shadow-lg transition-all cursor-pointer hover:scale-105 backdrop-blur-md bg-white/10 border border-white/20"
                onClick={() => handleETFClick(etf.ticker)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg text-white">{etf.name}</CardTitle>
                      <CardDescription className="font-mono text-sm text-gray-100">{etf.ticker}</CardDescription>
                    </div>
                    <Badge variant={etf.isPositive ? "default" : "destructive"} className="flex items-center gap-1">
                      {etf.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {etf.ytdReturn}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-100 mb-4">{etf.description}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-300">AUM:</span>
                      <span className="font-medium text-white">{etf.aum}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Expense Ratio:</span>
                      <span className="font-medium text-white">{etf.expenseRatio}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Launch Date:</span>
                      <span className="font-medium text-white">{etf.launchDate}</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs text-gray-300 mb-2">Top Holdings:</p>
                    <div className="flex flex-wrap gap-1">
                      {etf.holdings.slice(0, 3).map((holding) => (
                        <Badge key={holding} variant="outline" className="text-xs">
                          {holding}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-blue-600 font-medium">Click for detailed analysis →</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Investment Funds Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8">Crypto Investment Funds</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {investmentFunds.map((fund) => (
              <Card
                key={fund.name}
                className="hover:shadow-lg transition-shadow backdrop-blur-md bg-white/10 border border-white/20"
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg text-white">{fund.name}</CardTitle>
                      <CardDescription className="text-gray-100">{fund.type}</CardDescription>
                    </div>
                    <Badge variant={fund.isPositive ? "default" : "destructive"} className="flex items-center gap-1">
                      {fund.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {fund.performance}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-100 mb-4">{fund.description}</p>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-300">AUM:</span>
                      <span className="font-medium text-white">{fund.aum}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Min Investment:</span>
                      <span className="font-medium text-white">{fund.minInvestment}</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-xs text-gray-300 mb-1">Investment Strategy:</p>
                    <p className="text-sm text-gray-200">{fund.strategy}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Ready to Invest in Crypto ETFs?</h2>
          <p className="text-lg text-blue-100 mb-6">
            Get professional guidance on cryptocurrency investment strategies and portfolio allocation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="/portfolio-calculator">Calculate Portfolio</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <a href="/planning-advice">
                Get Investment Advice
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
          <p className="text-sm text-yellow-200">
            <strong>Disclaimer:</strong> The information provided is for educational purposes only and should not be
            considered as investment advice. Past performance does not guarantee future results. Cryptocurrency
            investments are subject to high volatility and risk. Please consult with a qualified financial advisor
            before making investment decisions. Data updates every 5 minutes during market hours.
          </p>
        </div>
      </div>

      {/* ETF Detail Modal */}
      {selectedETF && <ETFDetailModal isOpen={isModalOpen} onClose={handleCloseModal} ticker={selectedETF} />}
    </div>
  )
}
