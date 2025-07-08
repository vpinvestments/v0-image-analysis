import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import {
  PiggyBank,
  Clock,
  BookOpen,
  Play,
  ArrowLeft,
  TrendingUp,
  Shield,
  Target,
  BarChart3,
  DollarSign,
  Calendar,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

const courses = [
  {
    id: 1,
    title: "Investment Fundamentals",
    description: "Learn the basics of cryptocurrency investing, market cycles, and long-term strategies",
    duration: "3 hours",
    lessons: 12,
    level: "Beginner",
    progress: 0,
    topics: ["Investment Basics", "Market Cycles", "HODL Strategy", "Dollar-Cost Averaging"],
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    id: 2,
    title: "Portfolio Construction",
    description: "Build a diversified cryptocurrency portfolio that matches your risk tolerance and goals",
    duration: "4 hours",
    lessons: 15,
    level: "Beginner",
    progress: 0,
    topics: ["Asset Allocation", "Diversification", "Risk Assessment", "Rebalancing"],
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    id: 3,
    title: "Fundamental Analysis",
    description: "Evaluate cryptocurrencies based on technology, team, adoption, and market potential",
    duration: "5 hours",
    lessons: 18,
    level: "Intermediate",
    progress: 0,
    topics: ["Project Analysis", "Tokenomics", "Team Evaluation", "Market Research"],
    icon: <Target className="h-5 w-5" />,
  },
  {
    id: 4,
    title: "Risk Management for Investors",
    description: "Protect your investments with proper risk management and security practices",
    duration: "3 hours",
    lessons: 11,
    level: "Intermediate",
    progress: 0,
    topics: ["Risk Assessment", "Security Practices", "Insurance", "Exit Strategies"],
    icon: <Shield className="h-5 w-5" />,
  },
  {
    id: 5,
    title: "Advanced Investment Strategies",
    description: "Learn sophisticated strategies including DeFi investing, yield farming, and staking",
    duration: "6 hours",
    lessons: 20,
    level: "Advanced",
    progress: 0,
    topics: ["DeFi Investing", "Yield Farming", "Staking", "Liquidity Providing"],
    icon: <TrendingUp className="h-5 w-5" />,
  },
  {
    id: 6,
    title: "Tax-Efficient Investing",
    description: "Optimize your crypto investments for tax efficiency and regulatory compliance",
    duration: "4 hours",
    lessons: 14,
    level: "Advanced",
    progress: 0,
    topics: ["Tax Strategies", "Record Keeping", "Regulatory Compliance", "Tax-Loss Harvesting"],
    icon: <DollarSign className="h-5 w-5" />,
  },
]

const investmentTips = [
  {
    title: "Start with Bitcoin & Ethereum",
    description: "Begin your crypto journey with the most established and liquid cryptocurrencies",
    icon: <Target className="h-5 w-5 text-blue-600" />,
  },
  {
    title: "Dollar-Cost Average",
    description: "Invest a fixed amount regularly to reduce the impact of market volatility",
    icon: <Calendar className="h-5 w-5 text-green-600" />,
  },
  {
    title: "Never Invest More Than You Can Lose",
    description: "Only invest money you can afford to lose completely without affecting your lifestyle",
    icon: <Shield className="h-5 w-5 text-red-600" />,
  },
  {
    title: "Do Your Own Research",
    description: "Always research projects thoroughly before investing and never follow hype blindly",
    icon: <BookOpen className="h-5 w-5 text-purple-600" />,
  },
]

const investmentStrategies = [
  {
    name: "HODL Strategy",
    description: "Buy and hold for long-term appreciation",
    riskLevel: "Low",
    timeHorizon: "3-10 years",
    suitableFor: "Conservative investors",
  },
  {
    name: "Dollar-Cost Averaging",
    description: "Regular purchases regardless of price",
    riskLevel: "Low-Medium",
    timeHorizon: "1-5 years",
    suitableFor: "All investor types",
  },
  {
    name: "Value Investing",
    description: "Buy undervalued projects with strong fundamentals",
    riskLevel: "Medium",
    timeHorizon: "1-3 years",
    suitableFor: "Research-oriented investors",
  },
  {
    name: "Growth Investing",
    description: "Invest in high-potential emerging projects",
    riskLevel: "High",
    timeHorizon: "6 months - 2 years",
    suitableFor: "Risk-tolerant investors",
  },
  {
    name: "DeFi Yield Farming",
    description: "Earn yield through decentralized finance protocols",
    riskLevel: "Very High",
    timeHorizon: "Weeks to months",
    suitableFor: "Experienced DeFi users",
  },
  {
    name: "Staking",
    description: "Earn rewards by validating network transactions",
    riskLevel: "Low-Medium",
    timeHorizon: "Months to years",
    suitableFor: "Long-term holders",
  },
]

export default function InvestingEducation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-500 text-white py-16">
        <FluidContainer>
          <div className="max-w-4xl mx-auto">
            <Button variant="ghost" className="text-white hover:bg-white/10 mb-6" asChild>
              <Link href="/education">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Education Center
              </Link>
            </Button>
            <div className="flex items-center mb-6">
              <div className="p-3 bg-white/10 rounded-lg mr-4">
                <PiggyBank className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Crypto Investment Mastery</h1>
                <p className="text-xl text-green-100">
                  Build long-term wealth through strategic cryptocurrency investment approaches
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Clock className="h-4 w-4 mr-1" />
                25 Total Hours
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <BookOpen className="h-4 w-4 mr-1" />
                90 Lessons
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                All Levels
              </Badge>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Investment Tips */}
      <section className="py-12 bg-white">
        <FluidContainer>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Essential Investment Tips</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {investmentTips.map((tip, index) => (
              <Card key={index} className="border-l-4 border-l-green-500 h-full flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center space-x-2">
                    {tip.icon}
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-gray-600 text-sm">{tip.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Investment Strategies */}
      <section className="py-12 bg-gray-50">
        <FluidContainer>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Investment Strategies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {investmentStrategies.map((strategy, index) => (
              <Card key={index} className="h-full flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <CardTitle className="text-lg">{strategy.name}</CardTitle>
                  <CardDescription>{strategy.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Risk Level:</span>
                    <Badge
                      variant={
                        strategy.riskLevel.includes("Low")
                          ? "default"
                          : strategy.riskLevel.includes("Medium")
                            ? "secondary"
                            : "destructive"
                      }
                      className="text-xs"
                    >
                      {strategy.riskLevel}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Time Horizon:</span>
                    <span className="font-medium text-xs">{strategy.timeHorizon}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">Suitable for:</span>
                    <p className="font-medium text-xs mt-1">{strategy.suitableFor}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Courses */}
      <section className="py-16">
        <FluidContainer>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Investment Courses</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Build your cryptocurrency investment knowledge from fundamentals to advanced strategies
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {courses.map((course) => (
              <Card key={course.id} className="group hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-100 text-green-600 rounded-lg">{course.icon}</div>
                      <div>
                        <CardTitle className="group-hover:text-green-600 transition-colors">{course.title}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {course.duration}
                          </span>
                          <span className="flex items-center">
                            <BookOpen className="h-4 w-4 mr-1" />
                            {course.lessons} lessons
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        course.level === "Beginner"
                          ? "default"
                          : course.level === "Advanced"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {course.level}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 flex-1 flex flex-col">
                  <p className="text-gray-600">{course.description}</p>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="text-gray-600">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>

                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-medium text-gray-700">What you'll learn:</p>
                    <div className="flex flex-wrap gap-2">
                      {course.topics.map((topic, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full group-hover:bg-green-600 transition-colors mt-auto">
                    <Play className="h-4 w-4 mr-2" />
                    Start Course
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>
    </div>
  )
}
