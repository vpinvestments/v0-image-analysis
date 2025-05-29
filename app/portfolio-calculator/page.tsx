"use client"
import Link from "next/link"
import {
  Search,
  Menu,
  X,
  Calculator,
  PieChart,
  TrendingUp,
  Shield,
  AlertTriangle,
  Info,
  ArrowRight,
  BarChart3,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { FluidContainer } from "@/components/fluid-container"

interface PortfolioAllocation {
  name: string
  symbol: string
  percentage: number
  color: string
  description: string
  riskLevel: "Low" | "Medium" | "High"
}

interface CalculatorInputs {
  investmentAmount: number
  riskTolerance: number
  investmentGoal: string
  timeHorizon: string
  experience: string
  monthlyContribution: number
}

export default function PortfolioCalculatorPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [inputs, setInputs] = useState<CalculatorInputs>({
    investmentAmount: 10000,
    riskTolerance: 5,
    investmentGoal: "",
    timeHorizon: "",
    experience: "",
    monthlyContribution: 500,
  })
  const [portfolio, setPortfolio] = useState<PortfolioAllocation[]>([])
  const [showResults, setShowResults] = useState(false)

  const calculatePortfolio = () => {
    const { riskTolerance, investmentGoal, timeHorizon, experience } = inputs

    // Base allocations based on risk tolerance
    let btcAllocation = 0
    let ethAllocation = 0
    let altcoinAllocation = 0
    let stablecoinAllocation = 0

    // Adjust based on risk tolerance (1-10 scale)
    if (riskTolerance <= 3) {
      // Conservative
      btcAllocation = 40
      ethAllocation = 25
      altcoinAllocation = 15
      stablecoinAllocation = 20
    } else if (riskTolerance <= 6) {
      // Moderate
      btcAllocation = 50
      ethAllocation = 30
      altcoinAllocation = 15
      stablecoinAllocation = 5
    } else {
      // Aggressive
      btcAllocation = 45
      ethAllocation = 25
      altcoinAllocation = 30
      stablecoinAllocation = 0
    }

    // Adjust based on time horizon
    if (timeHorizon && timeHorizon === "short") {
      stablecoinAllocation += 10
      altcoinAllocation -= 10
    } else if (timeHorizon && timeHorizon === "long") {
      altcoinAllocation += 5
      stablecoinAllocation = Math.max(0, stablecoinAllocation - 5)
    }

    // Adjust based on experience
    if (experience && experience === "beginner") {
      btcAllocation += 10
      altcoinAllocation -= 10
      stablecoinAllocation += 5
    } else if (experience && experience === "expert") {
      altcoinAllocation += 10
      btcAllocation -= 5
      stablecoinAllocation = Math.max(0, stablecoinAllocation - 5)
    }

    // Adjust based on investment goal
    if (investmentGoal && investmentGoal === "preservation") {
      stablecoinAllocation += 15
      altcoinAllocation -= 15
    } else if (investmentGoal && investmentGoal === "growth") {
      altcoinAllocation += 10
      stablecoinAllocation = Math.max(0, stablecoinAllocation - 10)
    }

    // Normalize to 100%
    const total = btcAllocation + ethAllocation + altcoinAllocation + stablecoinAllocation
    btcAllocation = Math.round((btcAllocation / total) * 100)
    ethAllocation = Math.round((ethAllocation / total) * 100)
    altcoinAllocation = Math.round((altcoinAllocation / total) * 100)
    stablecoinAllocation = 100 - btcAllocation - ethAllocation - altcoinAllocation

    const newPortfolio: PortfolioAllocation[] = [
      {
        name: "Bitcoin",
        symbol: "BTC",
        percentage: btcAllocation,
        color: "#F7931A",
        description: "Digital gold and store of value",
        riskLevel: "Medium",
      },
      {
        name: "Ethereum",
        symbol: "ETH",
        percentage: ethAllocation,
        color: "#627EEA",
        description: "Smart contract platform and DeFi ecosystem",
        riskLevel: "Medium",
      },
      {
        name: "Altcoins",
        symbol: "ALT",
        percentage: altcoinAllocation,
        color: "#8B5CF6",
        description: "Diversified selection of alternative cryptocurrencies",
        riskLevel: "High",
      },
    ]

    if (stablecoinAllocation > 0) {
      newPortfolio.push({
        name: "Stablecoins",
        symbol: "STABLE",
        percentage: stablecoinAllocation,
        color: "#10B981",
        description: "USD-pegged cryptocurrencies for stability",
        riskLevel: "Low",
      })
    }

    setPortfolio(newPortfolio.filter((item) => item.percentage > 0))
    setShowResults(true)
  }

  const getRiskLabel = (risk: number) => {
    if (risk <= 3) return "Conservative"
    if (risk <= 6) return "Moderate"
    return "Aggressive"
  }

  const getRiskColor = (risk: number) => {
    if (risk <= 3) return "text-green-600"
    if (risk <= 6) return "text-yellow-600"
    return "text-red-600"
  }

  const calculateDollarAmounts = () => {
    return portfolio.map((item) => ({
      ...item,
      dollarAmount: (inputs.investmentAmount * item.percentage) / 100,
    }))
  }

  const calculateProjectedReturns = () => {
    const riskMultiplier = inputs.riskTolerance / 10
    const timeMultiplier = inputs.timeHorizon === "long" ? 1.2 : inputs.timeHorizon === "medium" ? 1.0 : 0.8

    const conservativeReturn = (8 + riskMultiplier * 12) * timeMultiplier
    const moderateReturn = (15 + riskMultiplier * 20) * timeMultiplier
    const aggressiveReturn = (25 + riskMultiplier * 35) * timeMultiplier

    return {
      conservative: Math.round(conservativeReturn),
      moderate: Math.round(moderateReturn),
      aggressive: Math.round(aggressiveReturn),
    }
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
                  placeholder="Cum te putem ajuta?"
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
              <Link href="/" className="text-xl font-bold text-white hover:text-green-200">
                VP INVESTMENTS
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
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="hover:text-green-200 font-medium">
                Home
              </Link>
              <Link href="/todays-gem" className="hover:text-green-200 font-medium">
                Today's Gem
              </Link>
              <Link href="/market-analysis" className="hover:text-green-200 font-medium">
                Market Analysis
              </Link>
              <Link href="/planning-advice" className="hover:text-green-200 font-medium">
                Planning & Advice
              </Link>
              <span className="text-green-200 font-medium">Portfolio Calculator</span>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-green-600 py-4">
              <div className="space-y-4">
                <Link href="/" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                  Home
                </Link>
                <Link href="/todays-gem" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                  Today's Gem
                </Link>
                <Link
                  href="/market-analysis"
                  className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors"
                >
                  Market Analysis
                </Link>
                <Link
                  href="/planning-advice"
                  className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors"
                >
                  Planning & Advice
                </Link>
                <span className="block py-2 px-4 bg-green-600 rounded-md font-medium">Portfolio Calculator</span>
              </div>
            </div>
          )}
        </FluidContainer>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-16">
        <FluidContainer>
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Calculator className="h-12 w-12 mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold">Crypto Portfolio Calculator</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Calculate your optimal cryptocurrency portfolio allocation based on your risk tolerance, investment goals,
              and experience level.
            </p>
          </div>
        </FluidContainer>
      </div>

      {/* Main Content */}

      <div className="py-12">
        <FluidContainer>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Calculator Form */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="h-5 w-5" />
                    <span>Investment Parameters</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Investment Amount */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-700">Initial Investment Amount</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                      <Input
                        type="number"
                        value={inputs.investmentAmount}
                        onChange={(e) => setInputs({ ...inputs, investmentAmount: Number(e.target.value) })}
                        className="pl-8"
                        min="100"
                        step="100"
                      />
                    </div>
                  </div>

                  {/* Monthly Contribution */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-700">Monthly Contribution (Optional)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                      <Input
                        type="number"
                        value={inputs.monthlyContribution}
                        onChange={(e) => setInputs({ ...inputs, monthlyContribution: Number(e.target.value) })}
                        className="pl-8"
                        min="0"
                        step="50"
                      />
                    </div>
                  </div>

                  {/* Risk Tolerance */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">Risk Tolerance</label>
                      <Badge className={getRiskColor(inputs.riskTolerance)}>{getRiskLabel(inputs.riskTolerance)}</Badge>
                    </div>
                    <Slider
                      value={[inputs.riskTolerance]}
                      onValueChange={(value) => setInputs({ ...inputs, riskTolerance: value[0] })}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Conservative (1)</span>
                      <span>Moderate (5)</span>
                      <span>Aggressive (10)</span>
                    </div>
                  </div>

                  {/* Investment Goal */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-700">Investment Goal</label>
                    <Select
                      value={inputs.investmentGoal}
                      onValueChange={(value) => setInputs({ ...inputs, investmentGoal: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your primary goal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="preservation">Capital Preservation</SelectItem>
                        <SelectItem value="income">Generate Income</SelectItem>
                        <SelectItem value="growth">Long-term Growth</SelectItem>
                        <SelectItem value="speculation">High-risk Speculation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Time Horizon */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-700">Investment Time Horizon</label>
                    <Select
                      value={inputs.timeHorizon}
                      onValueChange={(value) => setInputs({ ...inputs, timeHorizon: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="How long do you plan to invest?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">Short-term (&lt; 1 year)</SelectItem>
                        <SelectItem value="medium">Medium-term (1-5 years)</SelectItem>
                        <SelectItem value="long">Long-term (5+ years)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Experience Level */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-700">Cryptocurrency Experience</label>
                    <Select
                      value={inputs.experience}
                      onValueChange={(value) => setInputs({ ...inputs, experience: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner (New to crypto)</SelectItem>
                        <SelectItem value="intermediate">Intermediate (Some experience)</SelectItem>
                        <SelectItem value="expert">Expert (Experienced trader)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={calculatePortfolio}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    disabled={!inputs.investmentGoal || !inputs.timeHorizon || !inputs.experience}
                  >
                    Calculate Portfolio
                    <Calculator className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>

              {/* Risk Disclaimer */}
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-yellow-800">Important Disclaimer</h5>
                    <p className="text-sm text-yellow-700 mt-1">
                      This calculator provides educational guidance only and should not be considered as financial
                      advice. Cryptocurrency investments carry significant risk. Always conduct your own research and
                      consider consulting with a financial advisor before making investment decisions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-8">
              {showResults ? (
                <>
                  {/* Portfolio Allocation */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <PieChart className="h-5 w-5" />
                        <span>Recommended Portfolio Allocation</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Portfolio Pie Chart Visualization */}
                      <div className="relative">
                        <div className="w-48 h-48 mx-auto">
                          <svg viewBox="0 0 200 200" className="w-full h-full">
                            {portfolio.map((item, index) => {
                              const startAngle = portfolio
                                .slice(0, index)
                                .reduce((sum, p) => sum + p.percentage * 3.6, 0)
                              const endAngle = startAngle + item.percentage * 3.6
                              const x1 = 100 + 80 * Math.cos(((startAngle - 90) * Math.PI) / 180)
                              const y1 = 100 + 80 * Math.sin(((startAngle - 90) * Math.PI) / 180)
                              const x2 = 100 + 80 * Math.cos(((endAngle - 90) * Math.PI) / 180)
                              const y2 = 100 + 80 * Math.sin(((endAngle - 90) * Math.PI) / 180)
                              const largeArc = item.percentage > 50 ? 1 : 0

                              return (
                                <path
                                  key={item.symbol}
                                  d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`}
                                  fill={item.color}
                                  stroke="white"
                                  strokeWidth="2"
                                />
                              )
                            })}
                          </svg>
                        </div>
                      </div>

                      {/* Portfolio Breakdown */}
                      <div className="space-y-4">
                        {calculateDollarAmounts().map((item) => (
                          <div
                            key={item.symbol}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                              <div>
                                <div className="font-semibold text-gray-900">
                                  {item.name} ({item.symbol})
                                </div>
                                <div className="text-sm text-gray-600">{item.description}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-gray-900">{item.percentage}%</div>
                              <div className="text-sm text-gray-600">${item.dollarAmount.toLocaleString()}</div>
                              <Badge
                                variant={
                                  item.riskLevel === "Low"
                                    ? "default"
                                    : item.riskLevel === "Medium"
                                      ? "secondary"
                                      : "destructive"
                                }
                                className="text-xs"
                              >
                                {item.riskLevel} Risk
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Projected Returns */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5" />
                        <span>Projected Annual Returns</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-4">
                        {Object.entries(calculateProjectedReturns()).map(([scenario, percentage]) => (
                          <div key={scenario} className="text-center p-4 bg-gray-50 rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">{percentage}%</div>
                            <div className="text-sm text-gray-600 capitalize">{scenario}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              ${((inputs.investmentAmount * percentage) / 100).toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-start space-x-2">
                          <Info className="h-4 w-4 text-blue-600 mt-0.5" />
                          <p className="text-sm text-blue-700">
                            Projected returns are estimates based on historical data and market analysis. Actual returns
                            may vary significantly due to market volatility.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* DCA Projection */}
                  {inputs.monthlyContribution > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <BarChart3 className="h-5 w-5" />
                          <span>Dollar-Cost Averaging Projection</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-green-50 rounded-lg">
                              <div className="text-2xl font-bold text-green-600">
                                ${(inputs.investmentAmount + inputs.monthlyContribution * 12).toLocaleString()}
                              </div>
                              <div className="text-sm text-gray-600">Total Investment (1 Year)</div>
                            </div>
                            <div className="text-center p-4 bg-blue-50 rounded-lg">
                              <div className="text-2xl font-bold text-blue-600">
                                $
                                {(
                                  (inputs.investmentAmount + inputs.monthlyContribution * 12) *
                                  (1 + calculateProjectedReturns().moderate / 100)
                                ).toLocaleString()}
                              </div>
                              <div className="text-sm text-gray-600">Projected Value (1 Year)</div>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">
                            With monthly contributions of ${inputs.monthlyContribution.toLocaleString()}, your portfolio
                            could grow significantly through dollar-cost averaging.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Next Steps */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Next Steps</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                            1
                          </div>
                          <span className="text-gray-700">Review and adjust your portfolio allocation</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                            2
                          </div>
                          <span className="text-gray-700">Consider our VP Vault managed portfolio service</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                            3
                          </div>
                          <span className="text-gray-700">Schedule a consultation with our experts</span>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 mt-6">
                        <Button asChild className="bg-green-600 hover:bg-green-700">
                          <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                            Start Investing
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                        <Button variant="outline" asChild>
                          <Link href="/customer-service">Schedule Consultation</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <Card>
                  <CardContent className="text-center py-12">
                    <Calculator className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Calculate Your Portfolio?</h3>
                    <p className="text-gray-600 mb-6">
                      Fill out the form on the left to get your personalized cryptocurrency portfolio recommendation.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-2">
                          <Shield className="h-4 w-4" />
                          <span>Risk-adjusted</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="h-4 w-4" />
                          <span>Goal-oriented</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <PieChart className="h-4 w-4" />
                          <span>Diversified</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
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
                  <Link href="/planning-advice" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Planning & Advice
                  </Link>
                </li>
                <li>
                  <Link href="/customer-service" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Customer Service
                  </Link>
                </li>
              </ul>
            </div>

            {/* Tools */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Planning Tools</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/portfolio-calculator"
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    Portfolio Calculator
                  </Link>
                </li>
                <li>
                  <a href="/risk-assessment" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Risk Assessment
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    DCA Planner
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
