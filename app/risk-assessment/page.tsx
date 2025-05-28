"use client"
import Link from "next/link"
import {
  Search,
  Menu,
  X,
  Shield,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  PieChart,
  ArrowRight,
  Target,
  DollarSign,
  Brain,
  Heart,
  Calculator,
  BarChart3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"
import { FluidContainer } from "@/components/fluid-container"

interface Question {
  id: string
  category: "financial" | "psychological" | "experience" | "goals"
  question: string
  options: {
    value: string
    label: string
    score: number
  }[]
}

interface RiskProfile {
  overall: "Conservative" | "Moderate" | "Aggressive" | "Very Aggressive"
  score: number
  breakdown: {
    financial: number
    psychological: number
    experience: number
    goals: number
  }
  recommendations: {
    allocation: {
      bitcoin: number
      ethereum: number
      altcoins: number
      stablecoins: number
    }
    strategies: string[]
    warnings: string[]
  }
}

export default function RiskAssessmentPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)
  const [riskProfile, setRiskProfile] = useState<RiskProfile | null>(null)

  const questions: Question[] = [
    // Financial Capacity Questions
    {
      id: "income_stability",
      category: "financial",
      question: "How stable is your current income?",
      options: [
        { value: "very_stable", label: "Very stable (government job, tenured position)", score: 1 },
        { value: "stable", label: "Stable (regular salary, established business)", score: 2 },
        { value: "somewhat_stable", label: "Somewhat stable (commission-based, freelance)", score: 3 },
        { value: "unstable", label: "Unstable (irregular income, startup)", score: 4 },
      ],
    },
    {
      id: "emergency_fund",
      category: "financial",
      question: "Do you have an emergency fund covering 3-6 months of expenses?",
      options: [
        { value: "yes_6plus", label: "Yes, 6+ months covered", score: 1 },
        { value: "yes_3to6", label: "Yes, 3-6 months covered", score: 2 },
        { value: "partial", label: "Partially, 1-3 months covered", score: 3 },
        { value: "no", label: "No emergency fund", score: 4 },
      ],
    },
    {
      id: "debt_situation",
      category: "financial",
      question: "What is your current debt situation?",
      options: [
        { value: "no_debt", label: "No debt or only mortgage", score: 1 },
        { value: "low_debt", label: "Low debt (manageable credit cards, car loan)", score: 2 },
        { value: "moderate_debt", label: "Moderate debt (multiple loans, higher payments)", score: 3 },
        { value: "high_debt", label: "High debt (struggling with payments)", score: 4 },
      ],
    },
    {
      id: "investment_percentage",
      category: "financial",
      question: "What percentage of your total investable assets would you allocate to crypto?",
      options: [
        { value: "under_5", label: "Less than 5%", score: 1 },
        { value: "5_to_15", label: "5% to 15%", score: 2 },
        { value: "15_to_30", label: "15% to 30%", score: 3 },
        { value: "over_30", label: "More than 30%", score: 4 },
      ],
    },

    // Psychological Risk Tolerance
    {
      id: "market_volatility",
      category: "psychological",
      question: "How would you react if your crypto portfolio dropped 50% in a month?",
      options: [
        { value: "panic_sell", label: "Panic and sell immediately", score: 1 },
        { value: "very_concerned", label: "Be very concerned and consider selling", score: 2 },
        { value: "hold_steady", label: "Hold steady and wait for recovery", score: 3 },
        { value: "buy_more", label: "See it as a buying opportunity", score: 4 },
      ],
    },
    {
      id: "sleep_test",
      category: "psychological",
      question: "Which investment scenario would let you sleep better at night?",
      options: [
        { value: "guaranteed_5", label: "Guaranteed 5% annual return", score: 1 },
        { value: "likely_8", label: "Likely 8% return with small chance of loss", score: 2 },
        { value: "possible_15", label: "Possible 15% return with moderate risk of loss", score: 3 },
        { value: "potential_30", label: "Potential 30%+ return with high risk of loss", score: 4 },
      ],
    },
    {
      id: "loss_tolerance",
      category: "psychological",
      question: "What's the maximum loss you could tolerate in a year without major lifestyle changes?",
      options: [
        { value: "under_10", label: "Less than 10%", score: 1 },
        { value: "10_to_25", label: "10% to 25%", score: 2 },
        { value: "25_to_50", label: "25% to 50%", score: 3 },
        { value: "over_50", label: "More than 50%", score: 4 },
      ],
    },

    // Experience Level
    {
      id: "crypto_experience",
      category: "experience",
      question: "How long have you been investing in cryptocurrencies?",
      options: [
        { value: "never", label: "Never invested in crypto", score: 1 },
        { value: "under_1_year", label: "Less than 1 year", score: 2 },
        { value: "1_to_3_years", label: "1 to 3 years", score: 3 },
        { value: "over_3_years", label: "More than 3 years", score: 4 },
      ],
    },
    {
      id: "trading_knowledge",
      category: "experience",
      question: "How would you rate your understanding of cryptocurrency markets?",
      options: [
        { value: "beginner", label: "Beginner - basic understanding", score: 1 },
        { value: "intermediate", label: "Intermediate - good understanding", score: 2 },
        { value: "advanced", label: "Advanced - strong technical knowledge", score: 3 },
        { value: "expert", label: "Expert - professional level", score: 4 },
      ],
    },
    {
      id: "investment_experience",
      category: "experience",
      question: "What's your experience with traditional investments (stocks, bonds, etc.)?",
      options: [
        { value: "none", label: "No experience", score: 1 },
        { value: "basic", label: "Basic experience (index funds, savings)", score: 2 },
        { value: "moderate", label: "Moderate experience (individual stocks, ETFs)", score: 3 },
        { value: "extensive", label: "Extensive experience (options, derivatives)", score: 4 },
      ],
    },

    // Investment Goals
    {
      id: "time_horizon",
      category: "goals",
      question: "What is your primary investment time horizon?",
      options: [
        { value: "under_1_year", label: "Less than 1 year", score: 1 },
        { value: "1_to_3_years", label: "1 to 3 years", score: 2 },
        { value: "3_to_10_years", label: "3 to 10 years", score: 3 },
        { value: "over_10_years", label: "More than 10 years", score: 4 },
      ],
    },
    {
      id: "primary_goal",
      category: "goals",
      question: "What is your primary investment goal?",
      options: [
        { value: "preservation", label: "Capital preservation", score: 1 },
        { value: "income", label: "Generate steady income", score: 2 },
        { value: "growth", label: "Long-term wealth building", score: 3 },
        { value: "speculation", label: "High-risk, high-reward speculation", score: 4 },
      ],
    },
    {
      id: "liquidity_needs",
      category: "goals",
      question: "How soon might you need access to your crypto investments?",
      options: [
        { value: "within_6_months", label: "Within 6 months", score: 1 },
        { value: "6_months_to_2_years", label: "6 months to 2 years", score: 2 },
        { value: "2_to_5_years", label: "2 to 5 years", score: 3 },
        { value: "over_5_years", label: "More than 5 years", score: 4 },
      ],
    },
  ]

  const calculateRiskProfile = (): RiskProfile => {
    const breakdown = {
      financial: 0,
      psychological: 0,
      experience: 0,
      goals: 0,
    }

    const totalQuestions = {
      financial: 0,
      psychological: 0,
      experience: 0,
      goals: 0,
    }

    // Calculate scores for each category
    questions.forEach((question) => {
      const answer = answers[question.id]
      if (answer) {
        const option = question.options.find((opt) => opt.value === answer)
        if (option) {
          breakdown[question.category] += option.score
          totalQuestions[question.category]++
        }
      }
    })

    // Normalize scores to 1-4 scale
    Object.keys(breakdown).forEach((category) => {
      const cat = category as keyof typeof breakdown
      if (totalQuestions[cat] > 0) {
        breakdown[cat] = breakdown[cat] / totalQuestions[cat]
      }
    })

    // Calculate overall score
    const overallScore = (breakdown.financial + breakdown.psychological + breakdown.experience + breakdown.goals) / 4

    // Determine risk profile
    let overall: RiskProfile["overall"]
    if (overallScore <= 1.5) overall = "Conservative"
    else if (overallScore <= 2.5) overall = "Moderate"
    else if (overallScore <= 3.5) overall = "Aggressive"
    else overall = "Very Aggressive"

    // Generate recommendations based on profile
    const recommendations = generateRecommendations(overall, breakdown)

    return {
      overall,
      score: Math.round(overallScore * 100) / 100,
      breakdown,
      recommendations,
    }
  }

  const generateRecommendations = (
    profile: RiskProfile["overall"],
    breakdown: RiskProfile["breakdown"],
  ): RiskProfile["recommendations"] => {
    let allocation = { bitcoin: 0, ethereum: 0, altcoins: 0, stablecoins: 0 }
    let strategies: string[] = []
    let warnings: string[] = []

    switch (profile) {
      case "Conservative":
        allocation = { bitcoin: 30, ethereum: 20, altcoins: 10, stablecoins: 40 }
        strategies = [
          "Focus on dollar-cost averaging (DCA) strategy",
          "Prioritize established cryptocurrencies (Bitcoin, Ethereum)",
          "Maintain significant stablecoin allocation for stability",
          "Consider VP Vault for professional management",
          "Avoid leverage and high-risk trading",
        ]
        warnings = [
          "Even conservative crypto portfolios carry significant risk",
          "Consider limiting crypto to 5-10% of total portfolio",
          "Ensure you have adequate emergency funds before investing",
        ]
        break

      case "Moderate":
        allocation = { bitcoin: 40, ethereum: 30, altcoins: 25, stablecoins: 5 }
        strategies = [
          "Implement systematic DCA with periodic rebalancing",
          "Diversify across top-tier cryptocurrencies",
          "Consider staking opportunities for passive income",
          "Use VP Crypto Control for professional trading",
          "Set clear profit-taking and stop-loss levels",
        ]
        warnings = [
          "Monitor portfolio regularly but avoid emotional decisions",
          "Be prepared for significant volatility periods",
          "Don't invest more than you can afford to lose",
        ]
        break

      case "Aggressive":
        allocation = { bitcoin: 35, ethereum: 25, altcoins: 40, stablecoins: 0 }
        strategies = [
          "Active portfolio management with tactical allocation",
          "Explore emerging altcoins with strong fundamentals",
          "Consider DeFi opportunities and yield farming",
          "Use technical analysis for entry/exit timing",
          "Leverage VP Investments' premium signals",
        ]
        warnings = [
          "High potential for significant losses",
          "Requires active monitoring and management",
          "Market timing risks are substantial",
        ]
        break

      case "Very Aggressive":
        allocation = { bitcoin: 25, ethereum: 20, altcoins: 55, stablecoins: 0 }
        strategies = [
          "High-conviction bets on emerging technologies",
          "Active trading with leverage (use caution)",
          "Participate in new token launches and ICOs",
          "Explore advanced DeFi strategies",
          "Consider options and derivatives trading",
        ]
        warnings = [
          "Extremely high risk of total loss",
          "Only suitable for experienced traders",
          "Requires significant time and expertise",
          "Consider professional risk management tools",
        ]
        break
    }

    // Adjust based on specific category scores
    if (breakdown.financial < 2) {
      warnings.push("Your financial situation suggests limiting crypto exposure")
      allocation.stablecoins += 20
      allocation.altcoins = Math.max(0, allocation.altcoins - 20)
    }

    if (breakdown.experience < 2) {
      warnings.push("Consider educational resources before investing")
      strategies.push("Start with small amounts to gain experience")
    }

    return { allocation, strategies, warnings }
  }

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers({ ...answers, [questionId]: value })
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Calculate and show results
      const profile = calculateRiskProfile()
      setRiskProfile(profile)
      setShowResults(true)
    }
  }

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const restartAssessment = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
    setRiskProfile(null)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Conservative":
        return "text-green-600 bg-green-100"
      case "Moderate":
        return "text-blue-600 bg-blue-100"
      case "Aggressive":
        return "text-orange-600 bg-orange-100"
      case "Very Aggressive":
        return "text-red-600 bg-red-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "financial":
        return <DollarSign className="h-5 w-5" />
      case "psychological":
        return <Heart className="h-5 w-5" />
      case "experience":
        return <Brain className="h-5 w-5" />
      case "goals":
        return <Target className="h-5 w-5" />
      default:
        return <Shield className="h-5 w-5" />
    }
  }

  const getCategoryName = (category: string) => {
    switch (category) {
      case "financial":
        return "Financial Capacity"
      case "psychological":
        return "Risk Tolerance"
      case "experience":
        return "Experience Level"
      case "goals":
        return "Investment Goals"
      default:
        return category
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
              <Link href="/planning-advice" className="hover:text-green-200 font-medium">
                ← Back to Planning & Advice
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
              <Link href="/planning-advice" className="hover:text-green-200 font-medium">
                Planning & Advice
              </Link>
              <span className="text-green-200 font-medium">Risk Assessment</span>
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
                <Link
                  href="/planning-advice"
                  className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors"
                >
                  Planning & Advice
                </Link>
                <span className="block py-2 px-4 bg-green-600 rounded-md font-medium">Risk Assessment</span>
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
              <Shield className="h-12 w-12 mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold">Risk Assessment Tool</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Evaluate your risk profile and get personalized cryptocurrency investment recommendations based on your
              financial situation, experience, and goals.
            </p>
          </div>
        </FluidContainer>
      </div>

      {/* Main Content */}
      <div className="py-12">
        <FluidContainer>
          {!showResults ? (
            /* Assessment Questions */
            <div className="max-w-4xl mx-auto">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Question {currentQuestion + 1} of {questions.length}
                  </span>
                  <span className="text-sm font-medium text-gray-700">{Math.round(progress)}% Complete</span>
                </div>
                <Progress value={progress} className="w-full" />
              </div>

              {/* Current Question */}
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      {getCategoryIcon(questions[currentQuestion].category)}
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-2">
                        {getCategoryName(questions[currentQuestion].category)}
                      </Badge>
                      <CardTitle className="text-2xl">{questions[currentQuestion].question}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={answers[questions[currentQuestion].id] || ""}
                    onValueChange={(value) => handleAnswer(questions[currentQuestion].id, value)}
                  >
                    <div className="space-y-4">
                      {questions[currentQuestion].options.map((option) => (
                        <div key={option.value} className="flex items-center space-x-3">
                          <RadioGroupItem value={option.value} id={option.value} />
                          <Label
                            htmlFor={option.value}
                            className="flex-1 cursor-pointer p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                          >
                            {option.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Navigation Buttons */}
              <div className="flex justify-between">
                <Button variant="outline" onClick={previousQuestion} disabled={currentQuestion === 0} className="px-8">
                  Previous
                </Button>
                <Button
                  onClick={nextQuestion}
                  disabled={!answers[questions[currentQuestion].id]}
                  className="bg-blue-600 hover:bg-blue-700 px-8"
                >
                  {currentQuestion === questions.length - 1 ? "Get Results" : "Next"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            /* Results */
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Risk Profile Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-6 w-6" />
                    <span>Your Risk Profile</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="mb-6">
                        <Badge className={`text-2xl px-6 py-3 ${getRiskColor(riskProfile!.overall)}`}>
                          {riskProfile!.overall}
                        </Badge>
                      </div>
                      <div className="text-4xl font-bold text-gray-900 mb-2">{riskProfile!.score.toFixed(1)}/4.0</div>
                      <p className="text-gray-600">Overall Risk Score</p>
                    </div>

                    <div className="space-y-4">
                      {Object.entries(riskProfile!.breakdown).map(([category, score]) => (
                        <div key={category} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {getCategoryIcon(category)}
                            <span className="font-medium">{getCategoryName(category)}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${(score / 4) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium w-12">{score.toFixed(1)}/4</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Portfolio Allocation */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <PieChart className="h-6 w-6" />
                    <span>Recommended Portfolio Allocation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      {Object.entries(riskProfile!.recommendations.allocation).map(([asset, percentage]) => {
                        if (percentage === 0) return null
                        const colors = {
                          bitcoin: "#F7931A",
                          ethereum: "#627EEA",
                          altcoins: "#8B5CF6",
                          stablecoins: "#10B981",
                        }
                        return (
                          <div key={asset} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: colors[asset as keyof typeof colors] }}
                              ></div>
                              <span className="font-medium capitalize">{asset}</span>
                            </div>
                            <span className="text-xl font-bold">{percentage}%</span>
                          </div>
                        )
                      })}
                    </div>

                    <div className="flex items-center justify-center">
                      <div className="w-48 h-48">
                        <svg viewBox="0 0 200 200" className="w-full h-full">
                          {Object.entries(riskProfile!.recommendations.allocation)
                            .filter(([, percentage]) => percentage > 0)
                            .map(([asset, percentage], index, filteredArray) => {
                              const colors = {
                                bitcoin: "#F7931A",
                                ethereum: "#627EEA",
                                altcoins: "#8B5CF6",
                                stablecoins: "#10B981",
                              }
                              const startAngle = filteredArray.slice(0, index).reduce((sum, [, p]) => sum + p * 3.6, 0)
                              const endAngle = startAngle + percentage * 3.6
                              const x1 = 100 + 80 * Math.cos(((startAngle - 90) * Math.PI) / 180)
                              const y1 = 100 + 80 * Math.sin(((startAngle - 90) * Math.PI) / 180)
                              const x2 = 100 + 80 * Math.cos(((endAngle - 90) * Math.PI) / 180)
                              const y2 = 100 + 80 * Math.sin(((endAngle - 90) * Math.PI) / 180)
                              const largeArc = percentage > 50 ? 1 : 0

                              return (
                                <path
                                  key={asset}
                                  d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`}
                                  fill={colors[asset as keyof typeof colors]}
                                  stroke="white"
                                  strokeWidth="2"
                                />
                              )
                            })}
                        </svg>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Investment Strategies */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-6 w-6" />
                    <span>Recommended Investment Strategies</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {riskProfile!.recommendations.strategies.map((strategy, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{strategy}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Risk Warnings */}
              {riskProfile!.recommendations.warnings.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <AlertTriangle className="h-6 w-6 text-yellow-600" />
                      <span>Important Considerations</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {riskProfile!.recommendations.warnings.map((warning, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{warning}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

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
                    {/* Next Steps */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Next Steps</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <h4 className="font-semibold text-gray-900">Recommended Actions:</h4>
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                                  1
                                </div>
                                <span className="text-gray-700">
                                  Use our Portfolio Calculator with your risk profile
                                </span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                                  2
                                </div>
                                <span className="text-gray-700">Consider VP Vault for professional management</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                                  3
                                </div>
                                <span className="text-gray-700">Schedule a consultation with our experts</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-semibold text-gray-900">Educational Resources:</h4>
                            <div className="space-y-2">
                              <a href="#" className="block text-blue-600 hover:underline text-sm">
                                → Risk Management Guide
                              </a>
                              <a href="#" className="block text-blue-600 hover:underline text-sm">
                                → Cryptocurrency Basics Course
                              </a>
                              <a href="#" className="block text-blue-600 hover:underline text-sm">
                                → Portfolio Diversification Strategies
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                          <Button asChild className="bg-green-600 hover:bg-green-700">
                            <Link href="/portfolio-calculator">
                              Use Portfolio Calculator
                              <Calculator className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="outline" onClick={restartAssessment}>
                            Retake Assessment
                          </Button>
                          <Button variant="outline" asChild>
                            <Link href="/customer-service">Schedule Consultation</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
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
              <h4 className="text-lg font-semibold text-white mb-4">Assessment Tools</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/risk-assessment" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Risk Assessment
                  </Link>
                </li>
                <li>
                  <Link
                    href="/portfolio-calculator"
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    Portfolio Calculator
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Investment Planner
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
