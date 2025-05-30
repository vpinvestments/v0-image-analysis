"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, DollarSign, Users, Building2, ExternalLink } from "lucide-react"
import ETFDetailModal from "@/components/ETFDetailModal"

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Crypto ETFs & Investment Funds</h1>
          <p className="text-xl text-gray-600 mb-4 max-w-3xl mx-auto">
            Discover institutional-grade cryptocurrency investment vehicles. Compare ETFs, mutual funds, and hedge funds
            that provide exposure to digital assets.
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            From Bitcoin ETFs to blockchain technology funds, explore professional investment options in the crypto
            space. Click any ETF for detailed analysis and real-time data.
          </p>
        </div>
      </section>

      {/* Market Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center">
              <CardContent className="pt-6">
                <DollarSign className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">$25.8B</h3>
                <p className="text-gray-600">Total Crypto ETF AUM</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Building2 className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">47</h3>
                <p className="text-gray-600">Active Crypto ETFs</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">2.1M</h3>
                <p className="text-gray-600">Institutional Investors</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Crypto ETFs Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Cryptocurrency ETFs</h2>
          <p className="text-gray-600 mb-8">
            Click any ETF card to view detailed information, real-time pricing, and comprehensive analysis.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {cryptoETFs.map((etf) => (
              <Card
                key={etf.ticker}
                className="hover:shadow-lg transition-all cursor-pointer hover:scale-105"
                onClick={() => handleETFClick(etf.ticker)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{etf.name}</CardTitle>
                      <CardDescription className="font-mono text-sm">{etf.ticker}</CardDescription>
                    </div>
                    <Badge variant={etf.isPositive ? "default" : "destructive"} className="flex items-center gap-1">
                      {etf.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {etf.ytdReturn}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{etf.description}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">AUM:</span>
                      <span className="font-medium">{etf.aum}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Expense Ratio:</span>
                      <span className="font-medium">{etf.expenseRatio}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Launch Date:</span>
                      <span className="font-medium">{etf.launchDate}</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs text-gray-500 mb-2">Top Holdings:</p>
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
      </section>

      {/* Investment Funds Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Crypto Investment Funds</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {investmentFunds.map((fund) => (
              <Card key={fund.name} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{fund.name}</CardTitle>
                      <CardDescription>{fund.type}</CardDescription>
                    </div>
                    <Badge variant={fund.isPositive ? "default" : "destructive"} className="flex items-center gap-1">
                      {fund.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {fund.performance}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{fund.description}</p>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-500">AUM:</span>
                      <span className="font-medium">{fund.aum}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Min Investment:</span>
                      <span className="font-medium">{fund.minInvestment}</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-xs text-gray-500 mb-1">Investment Strategy:</p>
                    <p className="text-sm text-gray-700">{fund.strategy}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Invest in Crypto ETFs?</h2>
          <p className="text-xl text-blue-100 mb-8">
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
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">
              <strong>Disclaimer:</strong> The information provided is for educational purposes only and should not be
              considered as investment advice.
            </p>
            <p>
              Past performance does not guarantee future results. Cryptocurrency investments are subject to high
              volatility and risk. Please consult with a qualified financial advisor before making investment decisions.
              Data updates every 5 minutes during market hours.
            </p>
          </div>
        </div>
      </section>

      {/* ETF Detail Modal */}
      {selectedETF && <ETFDetailModal isOpen={isModalOpen} onClose={handleCloseModal} ticker={selectedETF} />}
    </div>
  )
}
