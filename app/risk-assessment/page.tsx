"use client"
import Link from "next/link"
import {
  Shield,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  PieChart,
  Target,
  DollarSign,
  Brain,
  Heart,
  Calculator,
  ArrowRight,
  ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"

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
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)
  const [riskProfile, setRiskProfile] = useState<RiskProfile | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")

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
    setSelectedAnswer(value)
    setAnswers({ ...answers, [questionId]: value })
    setIsAnimating(true)

    // Auto-advance after a short delay
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer("")
      } else {
        // Calculate and show results
        const profile = calculateRiskProfile()
        setRiskProfile(profile)
        setShowResults(true)
      }
      setIsAnimating(false)
    }, 800)
  }

  const nextQuestion = () => {
    setIsAnimating(true)
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        // Calculate and show results
        const profile = calculateRiskProfile()
        setRiskProfile(profile)
        setShowResults(true)
      }
      setIsAnimating(false)
    }, 300)
  }

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentQuestion(currentQuestion - 1)
        setIsAnimating(false)
      }, 300)
    }
  }

  const restartAssessment = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
    setRiskProfile(null)
    setSelectedAnswer("")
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

  // Group questions by category for step display
  const getStepInfo = () => {
    const categories = ["financial", "psychological", "experience", "goals"]
    const categoryNames = {
      financial: "Financial",
      psychological: "Risk Tolerance",
      experience: "Experience",
      goals: "Goals",
    }

    const currentCategory = questions[currentQuestion]?.category
    const currentStep = categories.indexOf(currentCategory) + 1

    return {
      currentStep,
      totalSteps: 4,
      stepName: categoryNames[currentCategory as keyof typeof categoryNames] || "",
      categories,
      categoryNames,
    }
  }

  const stepInfo = getStepInfo()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Risk Assessment</h1>
                <p className="text-gray-600 dark:text-gray-300">Find your perfect investment style</p>
              </div>
            </div>
            <Link
              href="/planning-advice"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
            >
              ← Back to Planning
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showResults ? (
          /* Assessment Flow */
          <div className="space-y-8">
            {/* Horizontal Steps */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                {stepInfo.categories.map((category, index) => {
                  const stepNumber = index + 1
                  const isActive = stepNumber === stepInfo.currentStep
                  const isCompleted = stepNumber < stepInfo.currentStep
                  const categoryName = stepInfo.categoryNames[category as keyof typeof stepInfo.categoryNames]

                  return (
                    <div key={category} className="flex items-center flex-1">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-500 ${
                            isCompleted
                              ? "bg-green-500 text-white"
                              : isActive
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-gray-500 dark:text-gray-400"
                          }`}
                        >
                          {isCompleted ? <CheckCircle className="h-5 w-5" /> : stepNumber}
                        </div>
                        <div className="hidden sm:block">
                          <div
                            className={`font-medium transition-colors duration-300 ${isActive ? "text-blue-600 dark:text-blue-400" : isCompleted ? "text-green-600 dark:text-green-400" : "text-gray-500 dark:text-gray-400"}`}
                          >
                            {categoryName}
                          </div>
                          <div className="text-sm text-gray-400 dark:text-gray-500">Step {stepNumber}</div>
                        </div>
                      </div>
                      {index < stepInfo.categories.length - 1 && (
                        <div className="flex-1 mx-4">
                          <div
                            className={`h-1 rounded-full transition-all duration-500 ${isCompleted ? "bg-green-500" : "bg-gray-200"}`}
                          ></div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-300">
                    Question {currentQuestion + 1} of {questions.length}
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">{Math.round(progress)}% Complete</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </div>

            {/* Question Card */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
              {/* Question */}
              <div className="xl:col-span-3">
                <Card
                  className={`h-full transition-all duration-500 bg-white dark:bg-gray-800 border dark:border-gray-700 ${isAnimating ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        {getCategoryIcon(questions[currentQuestion].category)}
                      </div>
                      <div>
                        <Badge variant="outline" className="mb-2">
                          {getCategoryName(questions[currentQuestion].category)}
                        </Badge>
                        <CardTitle className="text-xl text-gray-800 dark:text-white">
                          {questions[currentQuestion].question}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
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
                              className={`flex-1 cursor-pointer p-4 rounded-lg border transition-all duration-300 ${
                                selectedAnswer === option.value
                                  ? "border-green-500 dark:border-green-400 bg-green-50 dark:bg-green-900/20 scale-105"
                                  : answers[questions[currentQuestion].id] === option.value
                                    ? "border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20"
                                    : "border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-blue-300 dark:hover:border-blue-500"
                              }`}
                            >
                              {option.label}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>

                    {/* Navigation Buttons - Moved Higher */}
                    <div className="flex justify-between items-center pt-6 border-t">
                      <Button
                        variant="outline"
                        onClick={previousQuestion}
                        disabled={currentQuestion === 0}
                        className="px-6"
                      >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Previous
                      </Button>

                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {currentQuestion + 1} / {questions.length}
                      </div>

                      <Button
                        onClick={nextQuestion}
                        disabled={!answers[questions[currentQuestion].id]}
                        className="bg-blue-600 hover:bg-blue-700 px-6 transition-all duration-300"
                      >
                        {currentQuestion === questions.length - 1 ? (
                          <>
                            Show Results
                            <CheckCircle className="ml-2 h-4 w-4" />
                          </>
                        ) : (
                          <>
                            Next
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>

                    {/* Auto-advance indicator */}
                    {selectedAnswer && (
                      <div className="text-center">
                        <div className="inline-flex items-center space-x-2 text-green-600 bg-green-50 px-4 py-2 rounded-full animate-pulse">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-sm font-medium">Moving to next question...</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Side Panel */}
              <div className="space-y-6">
                {/* Current Step Info */}
                <Card className="transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-gray-800 dark:text-white">Current Step</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                        {getCategoryIcon(questions[currentQuestion].category)}
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {getCategoryName(questions[currentQuestion].category)}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Step {stepInfo.currentStep} of {stepInfo.totalSteps}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Encouragement */}
                <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200 transition-all duration-300 dark:bg-gradient-to-r dark:from-gray-800 dark:to-gray-900 dark:border-gray-700">
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl mb-2">🎯</div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">You're doing great!</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {currentQuestion < questions.length / 2
                          ? "Keep going - we're learning about your investment style!"
                          : "Almost there! Just a few more questions to go."}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Tips */}
                <Card className="transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">💡 Quick Tip</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {questions[currentQuestion].category === "financial" &&
                        "Be honest about your financial situation - this helps us recommend the safest approach for you."}
                      {questions[currentQuestion].category === "psychological" &&
                        "Think about how you've reacted to market changes in the past - your gut feeling is important."}
                      {questions[currentQuestion].category === "experience" &&
                        "Your experience level helps us tailor recommendations to your knowledge."}
                      {questions[currentQuestion].category === "goals" &&
                        "Clear goals help us suggest the best investment timeline and strategy."}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        ) : (
          /* Results */
          <div className="space-y-6 animate-in fade-in duration-1000">
            {/* Congratulations Header */}
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4 animate-bounce">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Congratulations! 🎉</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                We've analyzed your responses and created your personalized investment profile.
              </p>
            </div>

            {/* Risk Profile Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {/* Overall Risk Score */}
              <Card className="text-center transform hover:scale-105 transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    Your Risk Profile
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge className={`text-lg px-4 py-2 mb-3 ${getRiskColor(riskProfile!.overall)}`}>
                    {riskProfile!.overall}
                  </Badge>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {riskProfile!.score.toFixed(1)}/4.0
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Overall Score</p>
                </CardContent>
              </Card>

              {/* Category Breakdown Cards */}
              {Object.entries(riskProfile!.breakdown).map(([category, score], index) => (
                <Card
                  key={category}
                  className="text-center transform hover:scale-105 transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300 flex items-center justify-center space-x-2">
                      {getCategoryIcon(category)}
                      <span>{getCategoryName(category)}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{score.toFixed(1)}/4</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${(score / 4) * 100}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Portfolio Allocation Section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Allocation Breakdown */}
              <Card className="transform hover:scale-105 transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <PieChart className="h-5 w-5 text-blue-600" />
                    <span>Recommended Portfolio Mix</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(riskProfile!.recommendations.allocation).map(([asset, percentage], index) => {
                    if (percentage === 0) return null
                    const colors = {
                      bitcoin: "#F7931A",
                      ethereum: "#627EEA",
                      altcoins: "#8B5CF6",
                      stablecoins: "#10B981",
                    }
                    return (
                      <div
                        key={asset}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg transform hover:scale-105 transition-all duration-300"
                        style={{ animationDelay: `${index * 200}ms` }}
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: colors[asset as keyof typeof colors] }}
                          ></div>
                          <span className="font-medium capitalize">{asset}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold">{percentage}%</span>
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full transition-all duration-1000 ease-out"
                              style={{
                                width: `${percentage}%`,
                                backgroundColor: colors[asset as keyof typeof colors],
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Visual Chart */}
              <Card className="transform hover:scale-105 transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-gray-800 dark:text-white">Portfolio Visualization</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-center">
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
                              className="transition-all duration-300 hover:opacity-80"
                            />
                          )
                        })}
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Strategies and Warnings Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Investment Strategies */}
              <Card className="transform hover:scale-105 transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    <span>Your Investment Strategies</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {riskProfile!.recommendations.strategies.map((strategy, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg transform hover:scale-105 transition-all duration-300"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300 text-sm">{strategy}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Important Considerations */}
              {riskProfile!.recommendations.warnings.length > 0 && (
                <Card className="transform hover:scale-105 transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      <span>Important Considerations</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {riskProfile!.recommendations.warnings.map((warning, index) => (
                        <div
                          key={index}
                          className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg transform hover:scale-105 transition-all duration-300"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300 text-sm">{warning}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Next Steps Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* Recommended Actions */}
              <Card className="transform hover:scale-105 transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="h-5 w-5 text-blue-600" />
                    <span>Recommended Next Steps</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg transform hover:scale-105 transition-all duration-300">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                        1
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 text-sm">
                        Use our Portfolio Calculator with your risk profile
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg transform hover:scale-105 transition-all duration-300">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                        2
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 text-sm">
                        Consider VP Vault for professional management
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg transform hover:scale-105 transition-all duration-300">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold">
                        3
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 text-sm">
                        Schedule a consultation with our experts
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Educational Resources */}
              <Card className="transform hover:scale-105 transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="h-5 w-5 text-purple-600" />
                    <span>Educational Resources</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <a
                      href="#"
                      className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-all duration-300 transform hover:scale-105"
                    >
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-purple-700 dark:text-purple-300 text-sm font-medium">
                        Risk Management Guide
                      </span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-all duration-300 transform hover:scale-105"
                    >
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-purple-700 dark:text-purple-300 text-sm font-medium">
                        Cryptocurrency Basics Course
                      </span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-all duration-300 transform hover:scale-105"
                    >
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-purple-700 dark:text-purple-300 text-sm font-medium">
                        Portfolio Diversification Strategies
                      </span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <Card className="transform hover:scale-105 transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    asChild
                    className="bg-green-600 hover:bg-green-700 transform hover:scale-105 transition-all duration-300"
                  >
                    <Link href="/portfolio-calculator">
                      <Calculator className="mr-2 h-4 w-4" />
                      Use Portfolio Calculator
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={restartAssessment}
                    className="transform hover:scale-105 transition-all duration-300"
                  >
                    Retake Assessment
                  </Button>
                  <Button variant="outline" asChild className="transform hover:scale-105 transition-all duration-300">
                    <Link href="/customer-service">Schedule Consultation</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
