"use client"

import Link from "next/link"
import {
  Target,
  TrendingUp,
  Shield,
  Calculator,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  Info,
  Lightbulb,
  PieChart,
  Clock,
  Calendar,
  DollarSign,
  Percent,
  Users,
  Award,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState, useEffect } from "react"

/* ——————— Types ——————— */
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

export default function RetirementPlanningClient() {
  /* ——————— State ——————— */
  const [inputs, setInputs] = useState<RetirementInputs>({
    currentAge: 30,
    retirementAge: 65,
    currentSavings: 10_000,
    monthlyContribution: 500,
    targetAmount: 1_000_000,
    cryptoAllocation: 20,
    riskTolerance: "moderate",
    inflationRate: 3,
  })
  const [results, setResults] = useState<RetirementResults | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [activeStep, setActiveStep] = useState(0)

  /* ——————— Helpers ——————— */
  const getExpectedReturns = (risk: string, crypto: number) => {
    const base = {
      conservative: { traditional: 0.06, crypto: 0.12 },
      moderate: { traditional: 0.08, crypto: 0.15 },
      aggressive: { traditional: 0.1, crypto: 0.2 },
    } as const

    const r = base[risk as keyof typeof base]
    const wC = crypto / 100
    const wT = 1 - wC
    return r.traditional * wT + r.crypto * wC
  }

  const validateInputs = (i: RetirementInputs) => {
    const e: Record<string, string> = {}
    if (i.currentAge < 18 || i.currentAge > 100) e.currentAge = "Age must be between 18-100"
    if (i.retirementAge <= i.currentAge) e.retirementAge = "Must be greater than current age"
    if (i.retirementAge > 100) e.retirementAge = "Maximum age is 100"
    if (i.currentSavings < 0) e.currentSavings = "Cannot be negative"
    if (i.monthlyContribution < 0) e.monthlyContribution = "Cannot be negative"
    if (i.targetAmount <= 0) e.targetAmount = "Must be greater than 0"
    if (i.cryptoAllocation < 0 || i.cryptoAllocation > 100) e.cryptoAllocation = "Must be 0-100%"
    if (i.inflationRate < 0 || i.inflationRate > 20) e.inflationRate = "Must be 0-20%"
    return e
  }

  const calculateRetirement = (i: RetirementInputs): RetirementResults => {
    const yrs = i.retirementAge - i.currentAge
    const mos = yrs * 12
    const totContr = i.currentSavings + i.monthlyContribution * mos

    const scenarios = {
      conservative: getExpectedReturns("conservative", i.cryptoAllocation),
      moderate: getExpectedReturns("moderate", i.cryptoAllocation),
      aggressive: getExpectedReturns("aggressive", i.cryptoAllocation),
    }

    const selRate = getExpectedReturns(i.riskTolerance, i.cryptoAllocation)
    const mRate = selRate / 12

    const fvCurr = i.currentSavings * Math.pow(1 + selRate, yrs)
    const fvContr = i.monthlyContribution * ((Math.pow(1 + mRate, mos) - 1) / mRate)
    const projVal = fvCurr + fvContr
    const realVal = projVal / Math.pow(1 + i.inflationRate / 100, yrs)
    const mIncome = (projVal * 0.04) / 12
    const shortfall = Math.max(0, i.targetAmount - projVal)

    const reqFvContr = Math.max(0, i.targetAmount - fvCurr)
    const reqMonthly = mos > 0 ? (reqFvContr * mRate) / (Math.pow(1 + mRate, mos) - 1) : 0

    const scenarioProj = (
      Object.entries(scenarios) as Array<["conservative" | "moderate" | "aggressive", number]>
    ).reduce(
      (acc, [k, rate]) => {
        const mR = rate / 12
        acc[k] = i.currentSavings * Math.pow(1 + rate, yrs) + i.monthlyContribution * ((Math.pow(1 + mR, mos) - 1) / mR)
        return acc
      },
      { conservative: 0, moderate: 0, aggressive: 0 },
    )

    return {
      yearsToRetirement: yrs,
      totalContributions: totContr,
      projectedValue: projVal,
      monthlyRetirementIncome: mIncome,
      shortfall,
      requiredMonthlyContribution: Math.max(0, reqMonthly),
      realValue: realVal,
      scenarios: scenarioProj,
    }
  }

  const updateInput = (f: keyof RetirementInputs, v: any) => setInputs((p) => ({ ...p, [f]: v }))

  const fmtCurr = (a: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(a)

  const fmtPct = (r: number) => `${(r * 100).toFixed(1)}%`

  const getFormProgress = () => {
    const fields = [
      inputs.currentAge > 0,
      inputs.retirementAge > inputs.currentAge,
      inputs.currentSavings >= 0,
      inputs.monthlyContribution >= 0,
      inputs.targetAmount > 0,
      true, // risk tolerance always has default
      true, // crypto allocation always has default
      inputs.inflationRate >= 0,
    ]
    return (fields.filter(Boolean).length / fields.length) * 100
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "conservative":
        return "text-green-600 bg-green-50"
      case "moderate":
        return "text-yellow-600 bg-yellow-50"
      case "aggressive":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  /* ——————— Effects ——————— */
  useEffect(() => {
    const vErr = validateInputs(inputs)
    setErrors(vErr)
    if (Object.keys(vErr).length === 0) setResults(calculateRetirement(inputs))
    else setResults(null)
  }, [inputs])

  /* ——————— Render ——————— */
  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* ——— HEADER SECTION ——— */}
        <div className="bg-white border-b border-gray-200 py-6">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-purple-100 rounded-full mr-4">
                  <Calculator className="h-8 w-8 text-purple-600" />
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">Retirement Planning Calculator</h1>
              </div>
              <p className="text-lg text-gray-600 mb-6">
                Plan your crypto-enhanced retirement strategy with our advanced calculator
              </p>

              {/* Progress Bar */}
              <div className="max-w-md mx-auto">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Form Progress</span>
                  <span className="text-sm text-gray-500">{Math.round(getFormProgress())}%</span>
                </div>
                <Progress value={getFormProgress()} className="h-2" />
              </div>
            </div>
          </div>
        </div>

        {/* ——— MAIN CONTENT ——— */}
        <div className="py-6">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
              <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center">
                    <Clock className="h-8 w-8 mr-3" />
                    <div>
                      <p className="text-blue-100 text-sm">Time Horizon</p>
                      <p className="text-2xl font-bold">{inputs.retirementAge - inputs.currentAge} years</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center">
                    <DollarSign className="h-8 w-8 mr-3" />
                    <div>
                      <p className="text-green-100 text-sm">Monthly Savings</p>
                      <p className="text-2xl font-bold">{fmtCurr(inputs.monthlyContribution)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center">
                    <PieChart className="h-8 w-8 mr-3" />
                    <div>
                      <p className="text-purple-100 text-sm">Crypto Allocation</p>
                      <p className="text-2xl font-bold">{inputs.cryptoAllocation}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center">
                    <Target className="h-8 w-8 mr-3" />
                    <div>
                      <p className="text-orange-100 text-sm">Target Goal</p>
                      <p className="text-2xl font-bold">{fmtCurr(inputs.targetAmount)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* ——— INPUT FORM + MARKETING (8/12 width) ——— */}
              <div className="xl:col-span-8 space-y-6">
                <Card className="shadow-lg">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
                    <CardTitle className="flex items-center text-2xl">
                      <Calculator className="h-6 w-6 mr-3 text-blue-600" />
                      Planning Inputs
                      <Badge variant="secondary" className="ml-auto">
                        Step-by-Step
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <Tabs defaultValue="basic" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="basic">Basic Info</TabsTrigger>
                        <TabsTrigger value="financial">Financial</TabsTrigger>
                        <TabsTrigger value="strategy">Strategy</TabsTrigger>
                      </TabsList>

                      <TabsContent value="basic" className="space-y-6 mt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <div className="flex items-center">
                              <Label htmlFor="currentAge">Current Age</Label>
                              <Tooltip>
                                <TooltipTrigger>
                                  <HelpCircle className="h-4 w-4 ml-2 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Your current age affects your investment timeline</p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <Input
                              id="currentAge"
                              type="number"
                              min={18}
                              max={100}
                              value={inputs.currentAge}
                              onChange={(e) => updateInput("currentAge", Number.parseInt(e.target.value) || 0)}
                              className={`${errors.currentAge ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500`}
                              placeholder="e.g., 30"
                            />
                            {errors.currentAge && (
                              <p className="text-sm text-red-500 flex items-center">
                                <AlertTriangle className="h-4 w-4 mr-1" />
                                {errors.currentAge}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center">
                              <Label htmlFor="retirementAge">Retirement Age</Label>
                              <Tooltip>
                                <TooltipTrigger>
                                  <HelpCircle className="h-4 w-4 ml-2 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>When you plan to retire (typically 60-70)</p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <Input
                              id="retirementAge"
                              type="number"
                              min={50}
                              max={100}
                              value={inputs.retirementAge}
                              onChange={(e) => updateInput("retirementAge", Number.parseInt(e.target.value) || 0)}
                              className={`${errors.retirementAge ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500`}
                              placeholder="e.g., 65"
                            />
                            {errors.retirementAge && (
                              <p className="text-sm text-red-500 flex items-center">
                                <AlertTriangle className="h-4 w-4 mr-1" />
                                {errors.retirementAge}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center mb-2">
                            <Info className="h-5 w-5 text-blue-600 mr-2" />
                            <span className="font-medium text-blue-800">Time Horizon Impact</span>
                          </div>
                          <p className="text-sm text-blue-700">
                            You have <strong>{inputs.retirementAge - inputs.currentAge} years</strong> to build your
                            retirement fund. Longer time horizons allow for more aggressive investment strategies.
                          </p>
                        </div>
                      </TabsContent>

                      <TabsContent value="financial" className="space-y-6 mt-6">
                        <div className="space-y-6">
                          <div className="space-y-2">
                            <div className="flex items-center">
                              <Label htmlFor="currentSavings">Current Savings</Label>
                              <Tooltip>
                                <TooltipTrigger>
                                  <HelpCircle className="h-4 w-4 ml-2 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Total amount you currently have saved for retirement</p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input
                                id="currentSavings"
                                type="number"
                                min={0}
                                step={1000}
                                value={inputs.currentSavings}
                                onChange={(e) => updateInput("currentSavings", Number.parseInt(e.target.value) || 0)}
                                className={`pl-10 ${errors.currentSavings ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500`}
                                placeholder="10,000"
                              />
                            </div>
                            {errors.currentSavings && (
                              <p className="text-sm text-red-500 flex items-center">
                                <AlertTriangle className="h-4 w-4 mr-1" />
                                {errors.currentSavings}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center">
                              <Label htmlFor="monthlyContribution">Monthly Contribution</Label>
                              <Tooltip>
                                <TooltipTrigger>
                                  <HelpCircle className="h-4 w-4 ml-2 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>How much you plan to save each month</p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input
                                id="monthlyContribution"
                                type="number"
                                min={0}
                                step={50}
                                value={inputs.monthlyContribution}
                                onChange={(e) =>
                                  updateInput("monthlyContribution", Number.parseInt(e.target.value) || 0)
                                }
                                className={`pl-10 ${errors.monthlyContribution ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500`}
                                placeholder="500"
                              />
                            </div>
                            {errors.monthlyContribution && (
                              <p className="text-sm text-red-500 flex items-center">
                                <AlertTriangle className="h-4 w-4 mr-1" />
                                {errors.monthlyContribution}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center">
                              <Label htmlFor="targetAmount">Retirement Goal</Label>
                              <Tooltip>
                                <TooltipTrigger>
                                  <HelpCircle className="h-4 w-4 ml-2 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Total amount you want to have at retirement</p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input
                                id="targetAmount"
                                type="number"
                                min={1}
                                step={10_000}
                                value={inputs.targetAmount}
                                onChange={(e) => updateInput("targetAmount", Number.parseInt(e.target.value) || 0)}
                                className={`pl-10 ${errors.targetAmount ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500`}
                                placeholder="1,000,000"
                              />
                            </div>
                            {errors.targetAmount && (
                              <p className="text-sm text-red-500 flex items-center">
                                <AlertTriangle className="h-4 w-4 mr-1" />
                                {errors.targetAmount}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-center mb-2">
                            <Lightbulb className="h-5 w-5 text-green-600 mr-2" />
                            <span className="font-medium text-green-800">Savings Tip</span>
                          </div>
                          <p className="text-sm text-green-700">
                            Try to save at least 10-15% of your income for retirement. Even small increases in monthly
                            contributions can have a big impact over time.
                          </p>
                        </div>
                      </TabsContent>

                      <TabsContent value="strategy" className="space-y-6 mt-6">
                        <div className="space-y-6">
                          <div className="space-y-4">
                            <div className="flex items-center">
                              <Label>Risk Tolerance</Label>
                              <Tooltip>
                                <TooltipTrigger>
                                  <HelpCircle className="h-4 w-4 ml-2 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>How comfortable are you with investment volatility?</p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <Select
                              value={inputs.riskTolerance}
                              onValueChange={(v) => updateInput("riskTolerance", v as any)}
                            >
                              <SelectTrigger className="focus:ring-2 focus:ring-blue-500">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="conservative">
                                  <div className="flex items-center">
                                    <Shield className="h-4 w-4 mr-2 text-green-600" />
                                    Conservative - Lower risk, stable returns
                                  </div>
                                </SelectItem>
                                <SelectItem value="moderate">
                                  <div className="flex items-center">
                                    <BarChart3 className="h-4 w-4 mr-2 text-yellow-600" />
                                    Moderate - Balanced risk and returns
                                  </div>
                                </SelectItem>
                                <SelectItem value="aggressive">
                                  <div className="flex items-center">
                                    <TrendingUp className="h-4 w-4 mr-2 text-red-600" />
                                    Aggressive - Higher risk, higher potential
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <Badge className={getRiskColor(inputs.riskTolerance)}>
                              Expected Return:{" "}
                              {fmtPct(getExpectedReturns(inputs.riskTolerance, inputs.cryptoAllocation))}
                            </Badge>
                          </div>

                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <Label>Cryptocurrency Allocation</Label>
                                <Tooltip>
                                  <TooltipTrigger>
                                    <HelpCircle className="h-4 w-4 ml-2 text-gray-400" />
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>Percentage of portfolio allocated to crypto assets</p>
                                  </TooltipContent>
                                </Tooltip>
                              </div>
                              <Badge variant="outline" className="font-bold">
                                {inputs.cryptoAllocation}%
                              </Badge>
                            </div>
                            <Slider
                              value={[inputs.cryptoAllocation]}
                              onValueChange={(v) => updateInput("cryptoAllocation", v[0])}
                              max={100}
                              step={5}
                              className="w-full"
                            />
                            <div className="flex justify-between text-sm text-gray-500">
                              <span>0% Traditional Only</span>
                              <span>50% Balanced</span>
                              <span>100% Crypto Only</span>
                            </div>
                            {errors.cryptoAllocation && (
                              <p className="text-sm text-red-500 flex items-center">
                                <AlertTriangle className="h-4 w-4 mr-1" />
                                {errors.cryptoAllocation}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center">
                              <Label htmlFor="inflationRate">Expected Inflation Rate</Label>
                              <Tooltip>
                                <TooltipTrigger>
                                  <HelpCircle className="h-4 w-4 ml-2 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Annual inflation rate assumption (typically 2-4%)</p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <div className="relative">
                              <Percent className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input
                                id="inflationRate"
                                type="number"
                                min={0}
                                max={20}
                                step={0.1}
                                value={inputs.inflationRate}
                                onChange={(e) => updateInput("inflationRate", Number.parseFloat(e.target.value) || 0)}
                                className={`pl-10 ${errors.inflationRate ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500`}
                                placeholder="3.0"
                              />
                            </div>
                            {errors.inflationRate && (
                              <p className="text-sm text-red-500 flex items-center">
                                <AlertTriangle className="h-4 w-4 mr-1" />
                                {errors.inflationRate}
                              </p>
                            )}
                          </div>
                        </div>

                        {inputs.cryptoAllocation > 50 && (
                          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                            <div className="flex items-center mb-2">
                              <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
                              <span className="font-medium text-yellow-800">High Crypto Allocation Warning</span>
                            </div>
                            <p className="text-sm text-yellow-700">
                              Consider reducing crypto allocation for retirement planning. A 20-30% allocation may
                              provide better risk-adjusted returns.
                            </p>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>

                {/* Marketing Content Sections */}
                <div className="space-y-6">
                  {/* Investment Services Hero */}
                  <Card className="shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
                    <CardContent className="p-6 relative">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
                      <div className="relative z-10">
                        <div className="flex items-center mb-4">
                          <div className="p-3 bg-white/20 rounded-full mr-4">
                            <TrendingUp className="h-8 w-8" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold">VP Investment Services</h3>
                            <p className="text-blue-100">Professional crypto portfolio management</p>
                          </div>
                        </div>
                        <p className="text-lg mb-6 text-blue-50">
                          Let our experts manage your retirement portfolio with advanced crypto strategies and
                          institutional-grade security.
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <Badge className="bg-white/20 text-white border-white/30">24/7 Monitoring</Badge>
                          <Badge className="bg-white/20 text-white border-white/30">Risk Management</Badge>
                          <Badge className="bg-white/20 text-white border-white/30">Tax Optimization</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Service Features Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="shadow-lg hover:shadow-xl transition-shadow">
                      <CardHeader className="pb-4">
                        <div className="flex items-center">
                          <div className="p-2 bg-green-100 rounded-lg mr-3">
                            <Shield className="h-6 w-6 text-green-600" />
                          </div>
                          <CardTitle className="text-lg">Secure Custody</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">
                          Your crypto assets are protected with institutional-grade security, multi-signature wallets,
                          and cold storage solutions.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            Multi-signature security
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            Insurance coverage
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            Regulatory compliance
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="shadow-lg hover:shadow-xl transition-shadow">
                      <CardHeader className="pb-4">
                        <div className="flex items-center">
                          <div className="p-2 bg-blue-100 rounded-lg mr-3">
                            <BarChart3 className="h-6 w-6 text-blue-600" />
                          </div>
                          <CardTitle className="text-lg">Smart Rebalancing</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">
                          Automated portfolio rebalancing based on market conditions and your risk tolerance to optimize
                          returns.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-blue-500 mr-2" />
                            AI-powered algorithms
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-blue-500 mr-2" />
                            Tax-loss harvesting
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-blue-500 mr-2" />
                            Real-time monitoring
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="shadow-lg hover:shadow-xl transition-shadow">
                      <CardHeader className="pb-4">
                        <div className="flex items-center">
                          <div className="p-2 bg-purple-100 rounded-lg mr-3">
                            <Users className="h-6 w-6 text-purple-600" />
                          </div>
                          <CardTitle className="text-lg">Expert Advisory</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">
                          Access to certified financial advisors specializing in cryptocurrency and retirement planning
                          strategies.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-purple-500 mr-2" />
                            1-on-1 consultations
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-purple-500 mr-2" />
                            Custom strategies
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-purple-500 mr-2" />
                            Quarterly reviews
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="shadow-lg hover:shadow-xl transition-shadow">
                      <CardHeader className="pb-4">
                        <div className="flex items-center">
                          <div className="p-2 bg-orange-100 rounded-lg mr-3">
                            <Target className="h-6 w-6 text-orange-600" />
                          </div>
                          <CardTitle className="text-lg">Goal Tracking</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">
                          Advanced analytics and reporting to track your progress toward retirement goals with detailed
                          insights.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-orange-500 mr-2" />
                            Performance analytics
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-orange-500 mr-2" />
                            Monthly reports
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-orange-500 mr-2" />
                            Goal projections
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Pricing Plans */}
                  <Card className="shadow-lg">
                    <CardHeader className="text-center pb-6">
                      <CardTitle className="text-2xl mb-2">Choose Your Investment Plan</CardTitle>
                      <p className="text-gray-600">Professional management tailored to your retirement goals</p>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Starter Plan */}
                        <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors">
                          <div className="text-center mb-6">
                            <h3 className="text-xl font-bold mb-2">Starter</h3>
                            <div className="text-3xl font-bold text-blue-600 mb-1">0.75%</div>
                            <p className="text-sm text-gray-600">Annual management fee</p>
                          </div>
                          <ul className="space-y-3 mb-6">
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Portfolio management
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Quarterly rebalancing
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Basic reporting
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Email support
                            </li>
                          </ul>
                          <p className="text-xs text-gray-500 text-center">Minimum: $10,000</p>
                        </div>

                        {/* Professional Plan */}
                        <div className="border-2 border-blue-500 rounded-lg p-6 relative bg-blue-50">
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                            <Badge className="bg-blue-500 text-white">Most Popular</Badge>
                          </div>
                          <div className="text-center mb-6">
                            <h3 className="text-xl font-bold mb-2">Professional</h3>
                            <div className="text-3xl font-bold text-blue-600 mb-1">0.50%</div>
                            <p className="text-sm text-gray-600">Annual management fee</p>
                          </div>
                          <ul className="space-y-3 mb-6">
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Everything in Starter
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Monthly rebalancing
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Tax optimization
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Advisor consultations
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Priority support
                            </li>
                          </ul>
                          <p className="text-xs text-gray-500 text-center">Minimum: $50,000</p>
                        </div>

                        {/* Premium Plan */}
                        <div className="border border-gray-200 rounded-lg p-6 hover:border-purple-300 transition-colors">
                          <div className="text-center mb-6">
                            <h3 className="text-xl font-bold mb-2">Premium</h3>
                            <div className="text-3xl font-bold text-purple-600 mb-1">0.35%</div>
                            <p className="text-sm text-gray-600">Annual management fee</p>
                          </div>
                          <ul className="space-y-3 mb-6">
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Everything in Professional
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Weekly rebalancing
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Custom strategies
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              Dedicated advisor
                            </li>
                            <li className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              White-glove service
                            </li>
                          </ul>
                          <p className="text-xs text-gray-500 text-center">Minimum: $250,000</p>
                        </div>
                      </div>

                      <div className="text-center mt-8">
                        <div className="inline-flex items-center space-x-4">
                          <a
                            href="https://cryptosignals.ro/register"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                          >
                            Start Your Journey
                          </a>
                          <Link href="/customer-service" className="text-blue-600 hover:text-blue-700 font-semibold">
                            Schedule Consultation
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Trust Indicators */}
                  <Card className="shadow-lg bg-gray-50">
                    <CardContent className="p-6">
                      <div className="text-center mb-6">
                        <h3 className="text-2xl font-bold mb-2">Trusted by Thousands</h3>
                        <p className="text-gray-600">Join investors who trust VP Investments with their retirement</p>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                        <div>
                          <div className="text-3xl font-bold text-blue-600 mb-2">$2.5B+</div>
                          <p className="text-sm text-gray-600">Assets Under Management</p>
                        </div>
                        <div>
                          <div className="text-3xl font-bold text-green-600 mb-2">15,000+</div>
                          <p className="text-sm text-gray-600">Active Clients</p>
                        </div>
                        <div>
                          <div className="text-3xl font-bold text-purple-600 mb-2">8 Years</div>
                          <p className="text-sm text-gray-600">Market Experience</p>
                        </div>
                        <div>
                          <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                          <p className="text-sm text-gray-600">Security Monitoring</p>
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="flex flex-wrap justify-center items-center gap-4 opacity-60">
                          <div className="text-sm font-semibold text-gray-500">REGULATED BY</div>
                          <Badge variant="outline" className="text-xs">
                            SEC Registered
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            FINRA Member
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            SIPC Protected
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            SOC 2 Compliant
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* ——— RESULTS SIDEBAR (4/12 width) ——— */}
              <div className="xl:col-span-4 space-y-6">
                {results ? (
                  <>
                    {/* Quick Results */}
                    <Card className="shadow-lg border-l-4 border-l-green-500 sticky top-6">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center text-lg">
                          <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                          Quick Results
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                          <div className="text-3xl font-bold text-green-600">{fmtCurr(results.projectedValue)}</div>
                          <div className="text-sm text-gray-600">Projected Value</div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Monthly Income</span>
                            <span className="font-semibold text-blue-600">
                              {fmtCurr(results.monthlyRetirementIncome)}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Real Value</span>
                            <span className="font-semibold">{fmtCurr(results.realValue)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Total Growth</span>
                            <span className="font-semibold text-green-600">
                              {fmtCurr(results.projectedValue - results.totalContributions)}
                            </span>
                          </div>
                        </div>

                        {results.shortfall > 0 ? (
                          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                            <div className="flex items-center mb-1">
                              <AlertTriangle className="h-4 w-4 text-red-600 mr-2" />
                              <span className="font-medium text-red-800 text-sm">Shortfall</span>
                            </div>
                            <p className="text-sm text-red-700">{fmtCurr(results.shortfall)} short of goal</p>
                            <p className="text-xs text-red-600 mt-1">
                              Increase monthly to {fmtCurr(results.requiredMonthlyContribution)}
                            </p>
                          </div>
                        ) : (
                          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-center mb-1">
                              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                              <span className="font-medium text-green-800 text-sm">On Track!</span>
                            </div>
                            <p className="text-sm text-green-700">
                              Exceeding goal by {fmtCurr(results.projectedValue - inputs.targetAmount)}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Scenario Comparison */}
                    <Card className="shadow-lg">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center text-lg">
                          <BarChart3 className="h-5 w-5 mr-2 text-purple-600" />
                          Scenarios
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {(
                            [
                              ["conservative", "Conservative", "green"],
                              ["moderate", "Moderate", "yellow"],
                              ["aggressive", "Aggressive", "red"],
                            ] as const
                          ).map(([k, label, color]) => (
                            <div key={k} className={`p-3 bg-${color}-50 rounded-lg border border-${color}-200`}>
                              <div className="flex justify-between items-center">
                                <span className="font-medium text-sm">{label}</span>
                                <span className="font-bold text-sm">
                                  {fmtCurr(results.scenarios[k as keyof typeof results.scenarios])}
                                </span>
                              </div>
                              <div className="text-xs text-gray-600 mt-1">
                                {fmtPct(getExpectedReturns(k, inputs.cryptoAllocation))} return
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  <Card className="shadow-lg sticky top-6">
                    <CardContent className="p-8 text-center">
                      <Calculator className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-600 mb-2">Complete the Form</h3>
                      <p className="text-gray-500 text-sm">
                        Fill in your information to see personalized retirement projections
                      </p>
                      {Object.keys(errors).length > 0 && (
                        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-sm text-red-600">
                            Please fix {Object.keys(errors).length} error(s) in the form
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Tips Card */}
                <Card className="shadow-lg bg-gradient-to-br from-blue-50 to-purple-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center text-lg">
                      <Lightbulb className="h-5 w-5 mr-2 text-yellow-600" />
                      Pro Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start">
                        <Award className="h-4 w-4 mr-2 text-blue-600 mt-0.5 flex-shrink-0" />
                        <p>Start early - compound interest is your best friend</p>
                      </div>
                      <div className="flex items-start">
                        <Users className="h-4 w-4 mr-2 text-green-600 mt-0.5 flex-shrink-0" />
                        <p>Diversify across traditional and crypto assets</p>
                      </div>
                      <div className="flex items-start">
                        <Calendar className="h-4 w-4 mr-2 text-purple-600 mt-0.5 flex-shrink-0" />
                        <p>Review and adjust your plan annually</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* ——— FOOTER ——— */}
        <footer className="bg-gray-900 text-white py-8">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-4">VP INVESTMENTS</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Professional cryptocurrency trading and investment solutions with cutting-edge blockchain technology.
                </p>
              </div>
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
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white mb-4">Tools</h4>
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
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
                <div className="text-gray-300 text-sm space-y-1">
                  <p>support@vp-investments.eu</p>
                  <p>+40 750 228 948</p>
                  <p>Mon-Fri: 9:00 AM - 6:00 PM EST</p>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center">
              <div className="text-gray-400 text-sm">© 2024 VP Investments. All rights reserved.</div>
            </div>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  )
}
