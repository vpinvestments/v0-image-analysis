import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  TrendingUp,
  Pickaxe,
  PiggyBank,
  Code,
  BookOpen,
  Clock,
  Users,
  Star,
  ArrowRight,
  GraduationCap,
  Target,
  Lightbulb,
  Shield,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

const categories = [
  {
    id: "trading",
    title: "Crypto Trading",
    description: "Master the art of cryptocurrency trading with comprehensive guides and strategies",
    icon: <TrendingUp className="h-8 w-8" />,
    color: "from-blue-500 to-cyan-500",
    courses: 12,
    duration: "24 hours",
    level: "Beginner to Advanced",
    topics: ["Technical Analysis", "Risk Management", "Trading Psychology", "Market Patterns"],
    href: "/education/trading",
  },
  {
    id: "mining",
    title: "Crypto Mining",
    description: "Learn everything about cryptocurrency mining, from hardware to profitability",
    icon: <Pickaxe className="h-8 w-8" />,
    color: "from-orange-500 to-red-500",
    courses: 8,
    duration: "16 hours",
    level: "Beginner to Expert",
    topics: ["Mining Hardware", "Pool Mining", "Profitability", "Energy Efficiency"],
    href: "/education/mining",
  },
  {
    id: "investing",
    title: "Crypto Investing",
    description: "Build long-term wealth through strategic cryptocurrency investment approaches",
    icon: <PiggyBank className="h-8 w-8" />,
    color: "from-green-500 to-emerald-500",
    courses: 15,
    duration: "30 hours",
    level: "All Levels",
    topics: ["Portfolio Management", "DCA Strategy", "Risk Assessment", "Market Analysis"],
    href: "/education/investing",
  },
  {
    id: "blockchain",
    title: "Blockchain Development",
    description: "Develop blockchain applications and smart contracts from scratch",
    icon: <Code className="h-8 w-8" />,
    color: "from-purple-500 to-pink-500",
    courses: 20,
    duration: "40 hours",
    level: "Intermediate to Expert",
    topics: ["Smart Contracts", "DApp Development", "Solidity", "Web3 Integration"],
    href: "/education/blockchain",
  },
]

const features = [
  {
    icon: <BookOpen className="h-6 w-6" />,
    title: "Comprehensive Guides",
    description: "Step-by-step tutorials and in-depth explanations",
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "Practical Examples",
    description: "Real-world scenarios and hands-on exercises",
  },
  {
    icon: <Lightbulb className="h-6 w-6" />,
    title: "Expert Insights",
    description: "Tips and strategies from industry professionals",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Risk Management",
    description: "Learn to protect your investments and minimize losses",
  },
]

export default function EducationCenter() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-500 text-white py-20">
        <FluidContainer>
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
                <GraduationCap className="h-12 w-12" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-6">Crypto Education Center</h1>
            <p className="text-xl mb-8 text-blue-100">
              Master cryptocurrency trading, mining, investing, and blockchain development with our comprehensive
              educational resources
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Users className="h-4 w-4 mr-1" />
                50,000+ Students
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Star className="h-4 w-4 mr-1" />
                4.8/5 Rating
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <BookOpen className="h-4 w-4 mr-1" />
                100+ Lessons
              </Badge>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <FluidContainer>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Education Center?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive, practical education that helps you succeed in the cryptocurrency space
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-lg mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <FluidContainer>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Learning Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose your learning path and start mastering cryptocurrency today
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {categories.map((category) => (
              <Card
                key={category.id}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden h-full flex flex-col"
              >
                <div className={`h-2 bg-gradient-to-r ${category.color}`} />
                <CardHeader className="pb-4 flex-shrink-0">
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                      {category.icon}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {category.level}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                    {category.title}
                  </CardTitle>
                  <CardDescription className="text-base">{category.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center">
                      <BookOpen className="h-4 w-4 mr-1" />
                      {category.courses} Courses
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {category.duration}
                    </div>
                  </div>

                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-medium text-gray-700">Key Topics:</p>
                    <div className="flex flex-wrap gap-2">
                      {category.topics.map((topic, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button asChild className="w-full group-hover:bg-blue-600 transition-colors mt-auto">
                    <Link href={category.href}>
                      Start Learning
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-500 text-white">
        <FluidContainer>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Crypto Journey?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join thousands of students who have already transformed their understanding of cryptocurrency
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/education/trading">
                  Start with Trading
                  <TrendingUp className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600"
                asChild
              >
                <Link href="/education/investing">
                  Learn Investing
                  <PiggyBank className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </FluidContainer>
      </section>
    </div>
  )
}
