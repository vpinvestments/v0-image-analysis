import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import {
  Pickaxe,
  Clock,
  BookOpen,
  Play,
  ArrowLeft,
  Cpu,
  Zap,
  DollarSign,
  Settings,
  Users,
  Thermometer,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

const courses = [
  {
    id: 1,
    title: "Mining Basics",
    description: "Understanding cryptocurrency mining, consensus mechanisms, and how miners secure networks",
    duration: "2 hours",
    lessons: 8,
    level: "Beginner",
    progress: 0,
    topics: ["Proof of Work", "Mining Process", "Block Rewards", "Network Security"],
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    id: 2,
    title: "Mining Hardware Guide",
    description: "Complete guide to ASIC miners, GPUs, and choosing the right hardware for your needs",
    duration: "3 hours",
    lessons: 12,
    level: "Beginner",
    progress: 0,
    topics: ["ASIC vs GPU", "Hardware Comparison", "ROI Calculations", "Maintenance"],
    icon: <Cpu className="h-5 w-5" />,
  },
  {
    id: 3,
    title: "Mining Pool Strategies",
    description: "Learn about mining pools, how to choose the best one, and maximize your earnings",
    duration: "2 hours",
    lessons: 7,
    level: "Intermediate",
    progress: 0,
    topics: ["Pool Selection", "Fee Structures", "Payout Methods", "Pool Hopping"],
    icon: <Users className="h-5 w-5" />,
  },
  {
    id: 4,
    title: "Profitability & Economics",
    description: "Master mining profitability calculations, electricity costs, and market dynamics",
    duration: "3 hours",
    lessons: 10,
    level: "Intermediate",
    progress: 0,
    topics: ["Profit Calculations", "Electricity Costs", "Market Analysis", "Break-even Points"],
    icon: <DollarSign className="h-5 w-5" />,
  },
  {
    id: 5,
    title: "Mining Setup & Optimization",
    description: "Set up your mining operation and optimize for maximum efficiency and profitability",
    duration: "4 hours",
    lessons: 14,
    level: "Advanced",
    progress: 0,
    topics: ["Rig Building", "Cooling Solutions", "Overclocking", "Monitoring"],
    icon: <Settings className="h-5 w-5" />,
  },
  {
    id: 6,
    title: "Advanced Mining Operations",
    description: "Scale your mining operation with industrial setups, renewable energy, and automation",
    duration: "5 hours",
    lessons: 16,
    level: "Expert",
    progress: 0,
    topics: ["Industrial Mining", "Renewable Energy", "Automation", "Facility Management"],
    icon: <Zap className="h-5 w-5" />,
  },
]

const miningTips = [
  {
    title: "Calculate Before You Buy",
    description: "Always calculate ROI and break-even points before purchasing mining hardware",
    icon: <DollarSign className="h-5 w-5 text-green-600" />,
  },
  {
    title: "Monitor Temperature",
    description: "Keep your mining rigs cool to prevent damage and maintain optimal performance",
    icon: <Thermometer className="h-5 w-5 text-red-600" />,
  },
  {
    title: "Choose Reliable Pools",
    description: "Select mining pools with good reputation, low fees, and consistent payouts",
    icon: <Users className="h-5 w-5 text-blue-600" />,
  },
  {
    title: "Plan for Maintenance",
    description: "Budget for regular maintenance, repairs, and hardware replacements",
    icon: <Settings className="h-5 w-5 text-purple-600" />,
  },
]

const popularCoins = [
  { name: "Bitcoin", symbol: "BTC", algorithm: "SHA-256", difficulty: "High", profitability: "Medium" },
  { name: "Ethereum Classic", symbol: "ETC", algorithm: "Ethash", difficulty: "Medium", profitability: "Medium" },
  { name: "Litecoin", symbol: "LTC", algorithm: "Scrypt", difficulty: "Medium", profitability: "Low" },
  { name: "Monero", symbol: "XMR", algorithm: "RandomX", difficulty: "Low", profitability: "Medium" },
  { name: "Ravencoin", symbol: "RVN", algorithm: "KawPow", difficulty: "Low", profitability: "Low" },
  { name: "Ergo", symbol: "ERG", algorithm: "Autolykos", difficulty: "Low", profitability: "Medium" },
]

export default function MiningEducation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-orange-600 to-red-500 text-white py-16">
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
                <Pickaxe className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Crypto Mining Mastery</h1>
                <p className="text-xl text-orange-100">
                  Learn everything about cryptocurrency mining from hardware selection to profitable operations
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Clock className="h-4 w-4 mr-1" />
                19 Total Hours
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <BookOpen className="h-4 w-4 mr-1" />
                67 Lessons
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                Beginner to Expert
              </Badge>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Mining Tips */}
      <section className="py-12 bg-white">
        <FluidContainer>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Essential Mining Tips</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {miningTips.map((tip, index) => (
              <Card key={index} className="border-l-4 border-l-orange-500 h-full flex flex-col">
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

      {/* Popular Mining Coins */}
      <section className="py-12 bg-gray-50">
        <FluidContainer>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Mining Cryptocurrencies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularCoins.map((coin, index) => (
              <Card key={index} className="h-full flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{coin.name}</CardTitle>
                    <Badge variant="outline">{coin.symbol}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Algorithm:</span>
                    <span className="font-medium">{coin.algorithm}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Difficulty:</span>
                    <Badge
                      variant={
                        coin.difficulty === "High"
                          ? "destructive"
                          : coin.difficulty === "Medium"
                            ? "default"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {coin.difficulty}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Profitability:</span>
                    <Badge
                      variant={
                        coin.profitability === "High"
                          ? "default"
                          : coin.profitability === "Medium"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {coin.profitability}
                    </Badge>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mining Courses</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Master cryptocurrency mining with our comprehensive course collection
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {courses.map((course) => (
              <Card key={course.id} className="group hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">{course.icon}</div>
                      <div>
                        <CardTitle className="group-hover:text-orange-600 transition-colors">{course.title}</CardTitle>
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

                  <Button className="w-full group-hover:bg-orange-600 transition-colors mt-auto">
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
