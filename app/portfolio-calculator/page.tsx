"use client"

import { useState } from "react"
import {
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { Slider } from "@/components/ui/slider"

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
  strategy?: string
  marketOutlook?: string
  rebalanceFreq?: string
  taxSituation?: string
  geoFocus?: string
  esgPreference?: string
}

export default function PortfolioCalculatorPage() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    investmentAmount: 10000,
    riskTolerance: 5,
    investmentGoal: "",
    timeHorizon: "",
    experience: "",
    monthlyContribution: 500,
    strategy: "",
    marketOutlook: "",
    rebalanceFreq: "",
    taxSituation: "",
    geoFocus: "",
    esgPreference: "",
  })
  const [portfolio, setPortfolio] = useState<PortfolioAllocation[]>([])
  const [showResults, setShowResults] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 5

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

    // Scroll to results section after a brief delay
    setTimeout(() => {
      const resultsSection = document.querySelector("[data-results-section]")
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 100)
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
    <div className="min-h-screen bg-gray-900">
      {/* Simple Header */}
      <div className="py-8 bg-gray-800 border-b">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-100 mb-2">Crypto Portfolio Calculator</h1>
            <p className="text-lg text-gray-400">
              Calculate your optimal cryptocurrency portfolio allocation with advanced parameters
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-12">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12">
            {/* Step-by-Step Form */}
            <div className="col-span-full">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Settings className="h-5 w-5" />
                      <span>
                        Portfolio Calculator - Step {currentStep} of {totalSteps}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      {Array.from({ length: totalSteps }, (_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${i + 1 <= currentStep ? "bg-blue-600" : "bg-gray-300"}`}
                        />
                      ))}
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Step 1: Basic Investment Details */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-gray-100">Basic Investment Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Initial Investment Amount</label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                            <Input
                              type="number"
                              value={inputs.investmentAmount}
                              onChange={(e) => setInputs({ ...inputs, investmentAmount: Number(e.target.value) })}
                              className="pl-8 bg-gray-700 border-gray-600 text-gray-100"
                              min="100"
                              step="100"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Monthly Contribution (Optional)</label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                            <Input
                              type="number"
                              value={inputs.monthlyContribution}
                              onChange={(e) => setInputs({ ...inputs, monthlyContribution: Number(e.target.value) })}
                              className="pl-8 bg-gray-700 border-gray-600 text-gray-100"
                              min="0"
                              step="50"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Investment Goal</label>
                          <Select
                            value={inputs.investmentGoal}
                            onValueChange={(value) => setInputs({ ...inputs, investmentGoal: value })}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Select your primary goal" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-gray-100">
                              <SelectItem value="preservation">Capital Preservation</SelectItem>
                              <SelectItem value="income">Generate Income</SelectItem>
                              <SelectItem value="growth">Long-term Growth</SelectItem>
                              <SelectItem value="speculation">High-risk Speculation</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Investment Time Horizon</label>
                          <Select
                            value={inputs.timeHorizon}
                            onValueChange={(value) => setInputs({ ...inputs, timeHorizon: value })}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-100">
                              <SelectValue placeholder="How long do you plan to invest?" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-gray-100">
                              <SelectItem value="short">Short-term (&lt; 1 year)</SelectItem>
                              <SelectItem value="medium">Medium-term (1-5 years)</SelectItem>
                              <SelectItem value="long">Long-term (5+ years)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Risk & Experience */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-gray-100">Risk Profile & Experience</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3 md:col-span-2">
                          <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-gray-300">Risk Tolerance</label>
                            <Badge className={getRiskColor(inputs.riskTolerance)}>
                              {getRiskLabel(inputs.riskTolerance)}
                            </Badge>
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
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Cryptocurrency Experience</label>
                          <Select
                            value={inputs.experience}
                            onValueChange={(value) => setInputs({ ...inputs, experience: value })}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Select your experience level" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-gray-100">
                              <SelectItem value="beginner">Beginner (New to crypto)</SelectItem>
                              <SelectItem value="intermediate">Intermediate (Some experience)</SelectItem>
                              <SelectItem value="expert">Expert (Experienced trader)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Market Outlook</label>
                          <Select
                            value={inputs.marketOutlook || ""}
                            onValueChange={(value) => setInputs({ ...inputs, marketOutlook: value })}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Your market outlook" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-gray-100">
                              <SelectItem value="bullish">Bullish (Expecting growth)</SelectItem>
                              <SelectItem value="neutral">Neutral (Balanced view)</SelectItem>
                              <SelectItem value="bearish">Bearish (Expecting decline)</SelectItem>
                              <SelectItem value="volatile">Volatile (Expecting high volatility)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Investment Strategy */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-gray-100">Investment Strategy</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Investment Strategy</label>
                          <Select
                            value={inputs.strategy || ""}
                            onValueChange={(value) => setInputs({ ...inputs, strategy: value })}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Select your investment strategy" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-gray-100">
                              <SelectItem value="dca">Dollar Cost Averaging</SelectItem>
                              <SelectItem value="lump-sum">Lump Sum Investment</SelectItem>
                              <SelectItem value="value-averaging">Value Averaging</SelectItem>
                              <SelectItem value="momentum">Momentum Investing</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Rebalancing Frequency</label>
                          <Select
                            value={inputs.rebalanceFreq || ""}
                            onValueChange={(value) => setInputs({ ...inputs, rebalanceFreq: value })}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-100">
                              <SelectValue placeholder="How often to rebalance" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-gray-100">
                              <SelectItem value="monthly">Monthly</SelectItem>
                              <SelectItem value="quarterly">Quarterly</SelectItem>
                              <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                              <SelectItem value="annual">Annual</SelectItem>
                              <SelectItem value="threshold">Threshold-based (5%+ deviation)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Geographic Focus</label>
                          <Select
                            value={inputs.geoFocus || ""}
                            onValueChange={(value) => setInputs({ ...inputs, geoFocus: value })}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Geographic preference" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-gray-100">
                              <SelectItem value="global">Global (No preference)</SelectItem>
                              <SelectItem value="us-focused">US-Focused Projects</SelectItem>
                              <SelectItem value="eu-focused">EU-Focused Projects</SelectItem>
                              <SelectItem value="asia-focused">Asia-Focused Projects</SelectItem>
                              <SelectItem value="emerging">Emerging Markets</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">ESG Preferences</label>
                          <Select
                            value={inputs.esgPreference || ""}
                            onValueChange={(value) => setInputs({ ...inputs, esgPreference: value })}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Environmental/Social preferences" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-gray-100">
                              <SelectItem value="none">No ESG preference</SelectItem>
                              <SelectItem value="eco-friendly">Eco-friendly (Proof of Stake)</SelectItem>
                              <SelectItem value="social-impact">Social Impact Focus</SelectItem>
                              <SelectItem value="governance">Strong Governance</SelectItem>
                              <SelectItem value="all-esg">All ESG Factors</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Tax & Legal */}
                  {currentStep === 4 && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-gray-100">Tax & Legal Considerations</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Tax Situation</label>
                          <Select
                            value={inputs.taxSituation || ""}
                            onValueChange={(value) => setInputs({ ...inputs, taxSituation: value })}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Your tax situation" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-gray-100">
                              <SelectItem value="tax-deferred">Tax-Deferred Account</SelectItem>
                              <SelectItem value="taxable">Taxable Account</SelectItem>
                              <SelectItem value="tax-free">Tax-Free Account</SelectItem>
                              <SelectItem value="mixed">Mixed Accounts</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-gray-300">Additional Preferences</label>
                          <div className="text-sm text-gray-400 p-4 bg-gray-700 rounded-lg">
                            <p>
                              Review your selections and proceed to calculate your personalized portfolio allocation.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 5: Review & Calculate */}
                  {currentStep === 5 && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-gray-100">Review & Calculate</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h4 className="font-medium text-gray-100">Investment Details</h4>
                          <div className="text-sm text-gray-400 space-y-1">
                            <p>Initial Amount: ${inputs.investmentAmount.toLocaleString()}</p>
                            <p>Monthly Contribution: ${inputs.monthlyContribution.toLocaleString()}</p>
                            <p>Goal: {inputs.investmentGoal || "Not selected"}</p>
                            <p>Time Horizon: {inputs.timeHorizon || "Not selected"}</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <h4 className="font-medium text-gray-100">Risk Profile</h4>
                          <div className="text-sm text-gray-400 space-y-1">
                            <p>
                              Risk Tolerance: {getRiskLabel(inputs.riskTolerance)} ({inputs.riskTolerance}/10)
                            </p>
                            <p>Experience: {inputs.experience || "Not selected"}</p>
                            <p>Market Outlook: {inputs.marketOutlook || "Not selected"}</p>
                          </div>
                        </div>
                      </div>
                      <div className="pt-4">
                        <Button onClick={calculatePortfolio} className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                          Calculate My Portfolio
                          <Calculator className="ml-2 h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-6 border-t">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                      disabled={currentStep === 1}
                    >
                      Previous
                    </Button>
                    {currentStep < totalSteps && (
                      <Button
                        onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}
                        disabled={currentStep === totalSteps}
                      >
                        Next
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Risk Disclaimer */}
            <div className="p-4 bg-yellow-900/20 border border-yellow-700 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-yellow-200">Important Disclaimer</h5>
                  <p className="text-sm text-yellow-300 mt-1">
                    This calculator provides educational guidance only and should not be considered as financial advice.
                    Cryptocurrency investments carry significant risk. Always conduct your own research and consider
                    consulting with a financial advisor before making investment decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-8" data-results-section>
            {showResults ? (
              <>
                {/* Portfolio Allocation */}
                <Card className="bg-gray-800 border-gray-700">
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
                            const startAngle = portfolio.slice(0, index).reduce((sum, p) => sum + p.percentage * 3.6, 0)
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
                        <div key={item.symbol} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <div>
                              <div className="font-semibold text-gray-100">
                                {item.name} ({item.symbol})
                              </div>
                              <div className="text-sm text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-100">{item.percentage}%</div>
                            <div className="text-sm text-gray-400">${item.dollarAmount.toLocaleString()}</div>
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
                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5" />
                      <span>Projected Annual Returns</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(calculateProjectedReturns()).map(([scenario, percentage]) => {
                        // Define colors for each strategy type
                        const getStrategyColors = (scenario: string) => {
                          switch (scenario) {
                            case "conservative":
                              return {
                                bg: "bg-gradient-to-br from-green-600 to-green-700",
                                text: "text-white",
                                accent: "text-green-100",
                                icon: "🛡️",
                              }
                            case "moderate":
                              return {
                                bg: "bg-gradient-to-br from-yellow-600 to-orange-600",
                                text: "text-white",
                                accent: "text-yellow-100",
                                icon: "⚖️",
                              }
                            case "aggressive":
                              return {
                                bg: "bg-gradient-to-br from-red-600 to-red-700",
                                text: "text-white",
                                accent: "text-red-100",
                                icon: "🚀",
                              }
                            default:
                              return {
                                bg: "bg-gray-700",
                                text: "text-gray-100",
                                accent: "text-gray-400",
                                icon: "📊",
                              }
                          }
                        }

                        const colors = getStrategyColors(scenario)

                        return (
                          <div
                            key={scenario}
                            className={`text-center p-6 rounded-lg ${colors.bg} shadow-lg transform hover:scale-105 transition-transform duration-200`}
                          >
                            <div className="text-3xl mb-2">{colors.icon}</div>
                            <div className={`text-3xl font-bold ${colors.text} mb-1`}>{percentage}%</div>
                            <div className={`text-sm ${colors.accent} capitalize font-medium mb-2`}>{scenario}</div>
                            <div className={`text-xs ${colors.accent} font-semibold`}>
                              ${((inputs.investmentAmount * percentage) / 100).toLocaleString()}
                            </div>
                            <div className={`text-xs ${colors.accent} mt-1 opacity-75`}>Annual Return</div>
                          </div>
                        )
                      })}
                    </div>
                    <div className="mt-4 p-3 bg-blue-900/20 border border-blue-700 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Info className="h-4 w-4 text-blue-400 mt-0.5" />
                        <p className="text-sm text-blue-300">
                          Projected returns are estimates based on historical data and market analysis. Actual returns
                          may vary significantly due to market volatility.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* DCA Projection */}
                {inputs.monthlyContribution > 0 && (
                  <Card className="bg-gray-800 border-gray-700">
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
                        <p className="text-sm text-gray-400">
                          With monthly contributions of ${inputs.monthlyContribution.toLocaleString()}, your portfolio
                          could grow significantly through dollar-cost averaging.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Next Steps */}
                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle>Next Steps</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                          1
                        </div>
                        <span className="text-gray-300">Review and adjust your portfolio allocation</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                          2
                        </div>
                        <span className="text-gray-300">Consider our VP Vault managed portfolio service</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                          3
                        </div>
                        <span className="text-gray-300">Schedule a consultation with our experts</span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 mt-6">
                      <Button asChild className="bg-green-600 hover:bg-green-700">
                        <Link href="/register">
                          Start Investing
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link href="/customer-service">Schedule Consultation</Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link href="/vp-vault">Learn About VP Vault</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="text-center py-12">
                  <Calculator className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-100 mb-2">Ready to Calculate Your Portfolio?</h3>
                  <p className="text-gray-400 mb-6">
                    Fill out the form on the left to get your personalized cryptocurrency portfolio recommendation.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4" />
                        <span>Risk&#45;adjusted</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4" />
                        <span>Goal&#45;oriented</span>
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
      </div>
    </div>
  )
}
