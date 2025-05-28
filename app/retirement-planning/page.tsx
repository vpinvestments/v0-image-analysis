"use client"
import Link from "next/link"
import {
  Search,
  Menu,
  X,
  Target,
  TrendingUp,
  Shield,
  Calculator,
  Clock,
  ArrowLeft,
  PieChart,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"

interface RetirementInputs {
  currentAge: number
  retirementAge: number
  currentSavings: number
  monthlyContribution: number
  targetAmount: number
  cryptoAllocation: number
  riskTolerance: "conservative" | "moderate" | "aggressive"
  inflationRate: number
}

interface RetirementResults {
  yearsToRetirement: number
  totalContributions: number
  projectedValue: number
  monthlyRetirementIncome: number
  shortfall: number
  requiredMonthlyContribution: number
  realValue: number
  scenarios: {
    conservative: number
    moderate: number
    aggressive: number
  }
}

export default function RetirementPlanningPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [inputs, setInputs] = useState<RetirementInputs>({
    currentAge: 30,
    retirementAge: 65,
    currentSavings: 10000,
    monthlyContribution: 500,
    targetAmount: 1000000,
    cryptoAllocation: 20,
    riskTolerance: "moderate",
    inflationRate: 3,
  })
  const [results, setResults] = useState<RetirementResults | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Return rates based on risk tolerance and crypto allocation
  const getExpectedReturns = (riskTolerance: string, cryptoAllocation: number) => {
    const baseReturns = {
      conservative: { traditional: 0.06, crypto: 0.12 },
      moderate: { traditional: 0.08, crypto: 0.15 },
      aggressive: { traditional: 0.1, crypto: 0.2 },
    }

    const rates = baseReturns[riskTolerance as keyof typeof baseReturns]
    const cryptoWeight = cryptoAllocation / 100
    const traditionalWeight = 1 - cryptoWeight

    return rates.traditional * traditionalWeight + rates.crypto * cryptoWeight
  }

  // Validate inputs
  const validateInputs = (inputs: RetirementInputs): Record<string, string> => {
    const errors: Record<string, string> = {}

    if (inputs.currentAge < 18 || inputs.currentAge > 100) {
      errors.currentAge = "Current age must be between 18 and 100"
    }
    if (inputs.retirementAge <= inputs.currentAge) {
      errors.retirementAge = "Retirement age must be greater than current age"
    }
    if (inputs.retirementAge > 100) {
      errors.retirementAge = "Retirement age must be 100 or less"
    }
    if (inputs.currentSavings < 0) {
      errors.currentSavings = "Current savings cannot be negative"
    }
    if (inputs.monthlyContribution < 0) {
      errors.monthlyContribution = "Monthly contribution cannot be negative"
    }
    if (inputs.targetAmount <= 0) {
      errors.targetAmount = "Target amount must be greater than 0"
    }
    if (inputs.cryptoAllocation < 0 || inputs.cryptoAllocation > 100) {
      errors.cryptoAllocation = "Crypto allocation must be between 0% and 100%"
    }
    if (inputs.inflationRate < 0 || inputs.inflationRate > 20) {
      errors.inflationRate = "Inflation rate must be between 0% and 20%"
    }

    return errors
  }

  // Calculate retirement projections
  const calculateRetirement = (inputs: RetirementInputs): RetirementResults => {
    const yearsToRetirement = inputs.retirementAge - inputs.currentAge
    const monthsToRetirement = yearsToRetirement * 12
    const totalContributions = inputs.currentSavings + inputs.monthlyContribution * monthsToRetirement

    // Calculate different scenarios
    const scenarios = {
      conservative: getExpectedReturns("conservative", inputs.cryptoAllocation),
      moderate: getExpectedReturns("moderate", inputs.cryptoAllocation),
      aggressive: getExpectedReturns("aggressive", inputs.cryptoAllocation),
    }

    const selectedReturn = getExpectedReturns(inputs.riskTolerance, inputs.cryptoAllocation)
    const monthlyReturn = selectedReturn / 12

    // Future value calculation with compound interest
    const futureValueCurrentSavings = inputs.currentSavings * Math.pow(1 + selectedReturn, yearsToRetirement)
    const futureValueContributions =
      inputs.monthlyContribution * ((Math.pow(1 + monthlyReturn, monthsToRetirement) - 1) / monthlyReturn)

    const projectedValue = futureValueCurrentSavings + futureValueContributions

    // Calculate real value (inflation-adjusted)
    const realValue = projectedValue / Math.pow(1 + inputs.inflationRate / 100, yearsToRetirement)

    // Calculate monthly retirement income (4% withdrawal rule)
    const monthlyRetirementIncome = (projectedValue * 0.04) / 12

    // Calculate shortfall
    const shortfall = Math.max(0, inputs.targetAmount - projectedValue)

    // Calculate required monthly contribution to reach target
    const requiredFutureValueContributions = Math.max(0, inputs.targetAmount - futureValueCurrentSavings)
    const requiredMonthlyContribution =
      monthsToRetirement > 0
        ? (requiredFutureValueContributions * monthlyReturn) / (Math.pow(1 + monthlyReturn, monthsToRetirement) - 1)
        : 0

    // Calculate scenario projections
    const scenarioProjections = Object.entries(scenarios).reduce(
      (acc, [key, rate]) => {
        const monthlyRate = rate / 12
        const futureValueCurrent = inputs.currentSavings * Math.pow(1 + rate, yearsToRetirement)
        const futureValueMonthly =
          inputs.monthlyContribution * ((Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate)
        acc[key as keyof typeof scenarios] = futureValueCurrent + futureValueMonthly
        return acc
      },
      {} as typeof scenarios,
    )

    return {
      yearsToRetirement,
      totalContributions,
      projectedValue,
      monthlyRetirementIncome,
      shortfall,
      requiredMonthlyContribution: Math.max(0, requiredMonthlyContribution),
      realValue,
      scenarios: scenarioProjections,
    }
  }

  // Update calculations when inputs change
  useEffect(() => {
    const validationErrors = validateInputs(inputs)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      try {
        const calculatedResults = calculateRetirement(inputs)
        setResults(calculatedResults)
      } catch (error) {
        console.error("Calculation error:", error)
        setResults(null)
      }
    } else {
      setResults(null)
    }
  }, [inputs])

  const updateInput = (field: keyof RetirementInputs, value: any) => {
    setInputs((prev) => ({ ...prev, [field]: value }))
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatPercentage = (rate: number) => {
    return `${(rate * 100).toFixed(1)}%`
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
                  placeholder="Need help?"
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
              <Link href="/planning-advice" className="hover:text-green-200 font-medium">
                <ArrowLeft className="h-4 w-4 inline mr-2" />
                Back to Planning & Advice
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
              <a href="#" className="hover:text-green-200 font-medium">
                Products
              </a>
              <Link href="/planning-advice" className="text-green-200 font-medium">
                Planning & Advice
              </Link>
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
                <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                  Products
                </a>
                <Link href="/planning-advice" className="block py-2 px-4 bg-green-600 rounded-md font-medium">
                  Planning & Advice
                </Link>
              </div>
            </div>
          )}
        </FluidContainer>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
        <FluidContainer>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Retirement Crypto Planning</h1>
            <p className="text-xl lg:text-2xl text-purple-100 mb-8">
              Plan your long-term cryptocurrency investment strategy for a secure retirement. Calculate projections,
              optimize allocations, and achieve your financial goals.
            </p>
            <div className="flex items-center justify-center space-x-4 text-purple-100">
              <Target className="h-6 w-6" />
              <span>Goal-Based Planning</span>
              <span>•</span>
              <Calculator className="h-6 w-6" />
              <span>Advanced Calculations</span>
              <span>•</span>
              <Shield className="h-6 w-6" />
              <span>Risk Management</span>
            </div>
          </div>
        </FluidContainer>
      </div>

      {/* Main Content */}
      <div className="py-12">
        <FluidContainer>
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Input Form */}
              <div className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-2xl">
                      <Calculator className="h-6 w-6 mr-3 text-blue-600" />
                      Retirement Planning Inputs
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Age Inputs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="currentAge">Current Age</Label>
                        <Input
                          id="currentAge"
                          type="number"
                          min="18"
                          max="100"
                          value={inputs.currentAge}
                          onChange={(e) => updateInput("currentAge", Number.parseInt(e.target.value) || 0)}
                          className={errors.currentAge ? "border-red-500" : ""}
                        />
                        {errors.currentAge && <p className="text-sm text-red-500">{errors.currentAge}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="retirementAge">Retirement Age</Label>
                        <Input
                          id="retirementAge"
                          type="number"
                          min="50"
                          max="100"
                          value={inputs.retirementAge}
                          onChange={(e) => updateInput("retirementAge", Number.parseInt(e.target.value) || 0)}
                          className={errors.retirementAge ? "border-red-500" : ""}
                        />
                        {errors.retirementAge && <p className="text-sm text-red-500">{errors.retirementAge}</p>}
                      </div>
                    </div>

                    {/* Financial Inputs */}
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="currentSavings">Current Savings ($)</Label>
                        <Input
                          id="currentSavings"
                          type="number"
                          min="0"
                          step="1000"
                          value={inputs.currentSavings}
                          onChange={(e) => updateInput("currentSavings", Number.parseInt(e.target.value) || 0)}
                          className={errors.currentSavings ? "border-red-500" : ""}
                        />
                        {errors.currentSavings && <p className="text-sm text-red-500">{errors.currentSavings}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="monthlyContribution">Monthly Contribution ($)</Label>
                        <Input
                          id="monthlyContribution"
                          type="number"
                          min="0"
                          step="50"
                          value={inputs.monthlyContribution}
                          onChange={(e) => updateInput("monthlyContribution", Number.parseInt(e.target.value) || 0)}
                          className={errors.monthlyContribution ? "border-red-500" : ""}
                        />
                        {errors.monthlyContribution && (
                          <p className="text-sm text-red-500">{errors.monthlyContribution}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="targetAmount">Target Retirement Amount ($)</Label>
                        <Input
                          id="targetAmount"
                          type="number"
                          min="1"
                          step="10000"
                          value={inputs.targetAmount}
                          onChange={(e) => updateInput("targetAmount", Number.parseInt(e.target.value) || 0)}
                          className={errors.targetAmount ? "border-red-500" : ""}
                        />
                        {errors.targetAmount && <p className="text-sm text-red-500">{errors.targetAmount}</p>}
                      </div>
                    </div>

                    {/* Risk Tolerance */}
                    <div className="space-y-2">
                      <Label htmlFor="riskTolerance">Risk Tolerance</Label>
                      <Select
                        value={inputs.riskTolerance}
                        onValueChange={(value) => updateInput("riskTolerance", value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="conservative">Conservative (Lower risk, stable returns)</SelectItem>
                          <SelectItem value="moderate">Moderate (Balanced risk and returns)</SelectItem>
                          <SelectItem value="aggressive">Aggressive (Higher risk, higher potential returns)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Crypto Allocation */}
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Cryptocurrency Allocation: {inputs.cryptoAllocation}%</Label>
                        <Slider
                          value={[inputs.cryptoAllocation]}
                          onValueChange={(value) => updateInput("cryptoAllocation", value[0])}
                          max={100}
                          step={5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-gray-500">
                          <span>0% (Traditional only)</span>
                          <span>100% (Crypto only)</span>
                        </div>
                        {errors.cryptoAllocation && <p className="text-sm text-red-500">{errors.cryptoAllocation}</p>}
                      </div>
                    </div>

                    {/* Inflation Rate */}
                    <div className="space-y-2">
                      <Label htmlFor="inflationRate">Expected Inflation Rate (%)</Label>
                      <Input
                        id="inflationRate"
                        type="number"
                        min="0"
                        max="20"
                        step="0.1"
                        value={inputs.inflationRate}
                        onChange={(e) => updateInput("inflationRate", Number.parseFloat(e.target.value) || 0)}
                        className={errors.inflationRate ? "border-red-500" : ""}
                      />
                      {errors.inflationRate && <p className="text-sm text-red-500">{errors.inflationRate}</p>}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Results */}
              <div className="space-y-8">
                {results ? (
                  <>
                    {/* Key Metrics */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center text-2xl">
                          <TrendingUp className="h-6 w-6 mr-3 text-green-600" />
                          Retirement Projections
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="text-3xl font-bold text-blue-600">{results.yearsToRetirement}</div>
                            <div className="text-sm text-gray-600">Years to Retirement</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-3xl font-bold text-green-600">
                              {formatCurrency(results.projectedValue)}
                            </div>
                            <div className="text-sm text-gray-600">Projected Value</div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium">Total Contributions</span>
                            <span className="font-bold">{formatCurrency(results.totalContributions)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium">Investment Growth</span>
                            <span className="font-bold text-green-600">
                              {formatCurrency(results.projectedValue - results.totalContributions)}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium">Real Value (Inflation-Adjusted)</span>
                            <span className="font-bold">{formatCurrency(results.realValue)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium">Monthly Retirement Income</span>
                            <span className="font-bold text-blue-600">
                              {formatCurrency(results.monthlyRetirementIncome)}
                            </span>
                          </div>
                        </div>

                        {/* Goal Achievement */}
                        {results.shortfall > 0 ? (
                          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                            <div className="flex items-center mb-2">
                              <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                              <span className="font-semibold text-red-800">Shortfall Detected</span>
                            </div>
                            <p className="text-red-700 mb-3">
                              You're projected to be {formatCurrency(results.shortfall)} short of your target.
                            </p>
                            <p className="text-sm text-red-600">
                              Consider increasing your monthly contribution to{" "}
                              <strong>{formatCurrency(results.requiredMonthlyContribution)}</strong> to reach your goal.
                            </p>
                          </div>
                        ) : (
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-center mb-2">
                              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                              <span className="font-semibold text-green-800">Goal Achievable</span>
                            </div>
                            <p className="text-green-700">
                              You're on track to exceed your retirement target by{" "}
                              {formatCurrency(results.projectedValue - inputs.targetAmount)}!
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Scenario Analysis */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center text-xl">
                          <BarChart3 className="h-5 w-5 mr-3 text-purple-600" />
                          Scenario Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                            <div>
                              <div className="font-medium">Conservative Scenario</div>
                              <div className="text-sm text-gray-600">Lower risk, stable returns</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold">{formatCurrency(results.scenarios.conservative)}</div>
                              <div className="text-sm text-gray-600">
                                {formatPercentage(getExpectedReturns("conservative", inputs.cryptoAllocation))} annual
                                return
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                            <div>
                              <div className="font-medium">Moderate Scenario</div>
                              <div className="text-sm text-gray-600">Balanced risk and returns</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold">{formatCurrency(results.scenarios.moderate)}</div>
                              <div className="text-sm text-gray-600">
                                {formatPercentage(getExpectedReturns("moderate", inputs.cryptoAllocation))} annual
                                return
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <div>
                              <div className="font-medium">Aggressive Scenario</div>
                              <div className="text-sm text-gray-600">Higher risk, higher potential returns</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold">{formatCurrency(results.scenarios.aggressive)}</div>
                              <div className="text-sm text-gray-600">
                                {formatPercentage(getExpectedReturns("aggressive", inputs.cryptoAllocation))} annual
                                return
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Recommendations */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center text-xl">
                          <Target className="h-5 w-5 mr-3 text-blue-600" />
                          Recommendations
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {inputs.cryptoAllocation > 50 && (
                            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                              <div className="flex items-center mb-1">
                                <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                                <span className="font-medium text-yellow-800">High Crypto Allocation</span>
                              </div>
                              <p className="text-sm text-yellow-700">
                                Consider reducing crypto allocation for retirement planning. A 20-30% allocation may
                                provide better risk-adjusted returns for long-term goals.
                              </p>
                            </div>
                          )}

                          {results.yearsToRetirement < 10 && inputs.riskTolerance === "aggressive" && (
                            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                              <div className="flex items-center mb-1">
                                <Clock className="h-4 w-4 text-orange-600 mr-2" />
                                <span className="font-medium text-orange-800">Time Horizon Warning</span>
                              </div>
                              <p className="text-sm text-orange-700">
                                With less than 10 years to retirement, consider a more conservative approach to protect
                                your accumulated wealth.
                              </p>
                            </div>
                          )}

                          {results.shortfall === 0 && (
                            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                              <div className="flex items-center mb-1">
                                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                                <span className="font-medium text-green-800">On Track</span>
                              </div>
                              <p className="text-sm text-green-700">
                                Your current plan is projected to meet your retirement goals. Consider periodic reviews
                                to ensure you stay on track.
                              </p>
                            </div>
                          )}

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-center mb-1">
                              <PieChart className="h-4 w-4 text-blue-600 mr-2" />
                              <span className="font-medium text-blue-800">Diversification Tip</span>
                            </div>
                            <p className="text-sm text-blue-700">
                              Consider diversifying across different cryptocurrencies and traditional assets to reduce
                              overall portfolio risk while maintaining growth potential.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Calculator className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-gray-600 mb-2">Enter Your Information</h3>
                      <p className="text-gray-500">
                        Fill in the form on the left to see your retirement projections and recommendations.
                      </p>
                      {Object.keys(errors).length > 0 && (
                        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-sm text-red-600">
                            Please correct the errors in the form to see your results.
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>

      {/* Risk Disclaimer */}
      <section className="py-12 bg-gray-100">
        <FluidContainer>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-xl text-red-600">
                  <AlertTriangle className="h-5 w-5 mr-3" />
                  Important Disclaimers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-700">
                <p>
                  <strong>Investment Risk:</strong> All investments, including cryptocurrencies, carry risk of loss.
                  Past performance does not guarantee future results. Cryptocurrency investments are particularly
                  volatile and speculative.
                </p>
                <p>
                  <strong>Projections:</strong> The calculations provided are estimates based on assumed rates of return
                  and do not account for market volatility, economic changes, or other factors that may significantly
                  impact actual results.
                </p>
                <p>
                  <strong>Professional Advice:</strong> This tool is for educational purposes only and should not
                  replace professional financial advice. Consult with a qualified financial advisor before making
                  investment decisions.
                </p>
                <p>
                  <strong>Regulatory Risk:</strong> Cryptocurrency regulations may change, potentially affecting the
                  value and accessibility of crypto investments in retirement accounts.
                </p>
              </CardContent>
            </Card>
          </div>
        </FluidContainer>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <FluidContainer>
          <div className="text-center space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">Ready to Start Your Retirement Planning?</h2>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Get personalized advice from our retirement planning experts and optimize your crypto investment strategy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Schedule Consultation
                <Calendar className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4 text-lg font-semibold"
              >
                Download Planning Guide
                <Target className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </FluidContainer>
      </section>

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
                  <Link href="/risk-assessment" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Risk Assessment
                  </Link>
                </li>
                <li>
                  <Link href="/dca-planner" className="text-gray-300 hover:text-white transition-colors text-sm">
                    DCA Planner
                  </Link>
                </li>
                <li>
                  <Link
                    href="/retirement-planning"
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    Retirement Planning
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
              <div className="text-gray-300 text-sm space-y-1">
                <p>support@vp-investments.eu</p>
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
