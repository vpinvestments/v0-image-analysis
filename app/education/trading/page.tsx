import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import {
  TrendingUp,
  Clock,
  BookOpen,
  Play,
  ArrowLeft,
  BarChart3,
  Brain,
  Shield,
  Target,
  Zap,
  AlertTriangle,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

const courses = [
  {
    id: 1,
    title: "Trading Fundamentals",
    description: "Learn the basics of cryptocurrency trading, market mechanics, and essential terminology",
    duration: "2 hours",
    lessons: 8,
    level: "Beginner",
    progress: 0,
    topics: ["Market Basics", "Order Types", "Trading Pairs", "Market Psychology"],
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    id: 2,
    title: "Technical Analysis Mastery",
    description: "Master chart patterns, indicators, and technical analysis tools for better trading decisions",
    duration: "4 hours",
    lessons: 12,
    level: "Intermediate",
    progress: 0,
    topics: ["Chart Patterns", "RSI & MACD", "Support & Resistance", "Fibonacci Retracements"],
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    id: 3,
    title: "Risk Management Strategies",
    description: "Protect your capital with proven risk management techniques and position sizing",
    duration: "3 hours",
    lessons: 10,
    level: "Intermediate",
    progress: 0,
    topics: ["Position Sizing", "Stop Losses", "Risk-Reward Ratios", "Portfolio Management"],
    icon: <Shield className="h-5 w-5" />,
  },
  {
    id: 4,
    title: "Trading Psychology",
    description: "Develop the mental discipline and emotional control needed for successful trading",
    duration: "2.5 hours",
    lessons: 9,
    level: "All Levels",
    progress: 0,
    topics: ["Emotional Control", "FOMO & Fear", "Discipline", "Trading Journal"],
    icon: <Brain className="h-5 w-5" />,
  },
  {
    id: 5,
    title: "Advanced Trading Strategies",
    description: "Learn sophisticated trading strategies including scalping, swing trading, and arbitrage",
    duration: "5 hours",
    lessons: 15,
    level: "Advanced",
    progress: 0,
    topics: ["Scalping", "Swing Trading", "Arbitrage", "DeFi Trading"],
    icon: <Target className="h-5 w-5" />,
  },
  {
    id: 6,
    title: "Algorithmic Trading",
    description: "Automate your trading with bots, APIs, and algorithmic strategies",
    duration: "6 hours",
    lessons: 18,
    level: "Expert",
    progress: 0,
    topics: ["Trading Bots", "API Integration", "Backtesting", "Strategy Automation"],
    icon: <Zap className="h-5 w-5" />,
  },
]

const quickTips = [
  {
    title: "Never Risk More Than 2%",
    description: "Limit each trade to 2% of your total portfolio to preserve capital",
    icon: <Shield className="h-5 w-5 text-green-600" />,
  },
  {
    title: "Use Stop Losses",
    description: "Always set stop losses to limit potential losses on every trade",
    icon: <AlertTriangle className="h-5 w-5 text-yellow-600" />,
  },
  {
    title: "Keep a Trading Journal",
    description: "Document every trade to learn from both wins and losses",
    icon: <BookOpen className="h-5 w-5 text-blue-600" />,
  },
  {
    title: "Start Small",
    description: "Begin with small positions while you're learning and building confidence",
    icon: <Target className="h-5 w-5 text-purple-600" />,
  },
]

export default function TradingEducation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-16">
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
                <TrendingUp className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Crypto Trading Mastery</h1>
                <p className="text-xl text-blue-100">
                  Learn to trade cryptocurrencies like a professional with our comprehensive trading course
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Clock className="h-4 w-4 mr-1" />
                24 Total Hours
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <BookOpen className="h-4 w-4 mr-1" />
                72 Lessons
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                Beginner to Expert
              </Badge>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Quick Tips */}
      <section className="py-12 bg-white">
        <FluidContainer>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Essential Trading Tips</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickTips.map((tip, index) => (
              <Card key={index} className="border-l-4 border-l-blue-500 h-full flex flex-col">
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

      {/* Courses */}
      <section className="py-16">
        <FluidContainer>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Trading Courses</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Progress through our structured curriculum from basic concepts to advanced trading strategies
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {courses.map((course) => (
              <Card key={course.id} className="group hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">{course.icon}</div>
                      <div>
                        <CardTitle className="group-hover:text-blue-600 transition-colors">{course.title}</CardTitle>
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
                          : course.level === "Expert"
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

                  <Button className="w-full group-hover:bg-blue-600 transition-colors mt-auto">
                    <Play className="h-4 w-4 mr-2" />
                    Start Course
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Learning Path */}
      <section className="py-16 bg-white">
        <FluidContainer>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Recommended Learning Path</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow this structured path to maximize your learning and trading success
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                { step: 1, title: "Trading Fundamentals", description: "Start with the basics", time: "Week 1-2" },
                { step: 2, title: "Technical Analysis", description: "Learn to read charts", time: "Week 3-4" },
                { step: 3, title: "Risk Management", description: "Protect your capital", time: "Week 5" },
                { step: 4, title: "Trading Psychology", description: "Master your emotions", time: "Week 6" },
                { step: 5, title: "Advanced Strategies", description: "Sophisticated techniques", time: "Week 7-8" },
                { step: 6, title: "Algorithmic Trading", description: "Automate your success", time: "Week 9-10" },
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                  <div className="text-sm text-gray-500">{item.time}</div>
                </div>
              ))}
            </div>
          </div>
        </FluidContainer>
      </section>
    </div>
  )
}
