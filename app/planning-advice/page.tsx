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
  BookOpen,
  Clock,
  CheckCircle,
  ArrowRight,
  PieChart,
  BarChart3,
  Calendar,
  AlertTriangle,
  Download,
  Play,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { FluidContainer } from "@/components/fluid-container"

export default function PlanningAdvicePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const planningTools = [
    {
      title: "Crypto Portfolio Calculator",
      description: "Calculate optimal portfolio allocation based on your risk tolerance and investment goals.",
      icon: Calculator,
      category: "tools",
      difficulty: "Beginner",
      time: "5 min",
    },
    {
      title: "Risk Assessment Tool",
      description: "Evaluate your risk profile and get personalized investment recommendations.",
      icon: Shield,
      category: "tools",
      difficulty: "Beginner",
      time: "10 min",
    },
    {
      title: "DCA Strategy Planner",
      description: "Plan your dollar-cost averaging strategy for consistent crypto investments.",
      icon: TrendingUp,
      category: "tools",
      difficulty: "Intermediate",
      time: "15 min",
    },
    {
      title: "Retirement Crypto Planning",
      description: "Long-term cryptocurrency investment planning for retirement goals.",
      icon: Target,
      category: "planning",
      difficulty: "Advanced",
      time: "30 min",
    },
  ]

  const educationalContent = [
    {
      title: "Cryptocurrency Basics",
      description: "Complete guide to understanding Bitcoin, Ethereum, and other cryptocurrencies.",
      type: "Guide",
      readTime: "15 min",
      level: "Beginner",
      icon: BookOpen,
    },
    {
      title: "Technical Analysis Fundamentals",
      description: "Learn to read charts, identify patterns, and make informed trading decisions.",
      type: "Course",
      readTime: "2 hours",
      level: "Intermediate",
      icon: BarChart3,
    },
    {
      title: "Risk Management Strategies",
      description: "Essential techniques for protecting your crypto investments and managing risk.",
      type: "Webinar",
      readTime: "45 min",
      level: "Intermediate",
      icon: Shield,
    },
    {
      title: "Advanced Portfolio Strategies",
      description: "Sophisticated approaches to crypto portfolio construction and rebalancing.",
      type: "Course",
      readTime: "3 hours",
      level: "Advanced",
      icon: PieChart,
    },
  ]

  const advisoryServices = [
    {
      title: "Personal Consultation",
      description: "One-on-one session with our crypto investment experts",
      price: "Free",
      duration: "30 minutes",
      features: ["Portfolio review", "Risk assessment", "Strategy recommendations", "Q&A session"],
      popular: false,
    },
    {
      title: "Premium Advisory",
      description: "Comprehensive investment planning and ongoing support",
      price: "$299/month",
      duration: "Ongoing",
      features: [
        "Monthly strategy sessions",
        "Custom portfolio design",
        "Market updates",
        "Priority support",
        "Tax optimization",
      ],
      popular: true,
    },
    {
      title: "Institutional Advisory",
      description: "Enterprise-level crypto investment consulting",
      price: "Custom",
      duration: "Flexible",
      features: [
        "Dedicated advisor",
        "Custom strategies",
        "Compliance support",
        "Team training",
        "White-label solutions",
      ],
      popular: false,
    },
  ]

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
              <Link href="/" className="hover:text-green-200 font-medium">
                ← Back to Home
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
              <span className="text-green-200 font-medium">Planning & Advice</span>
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
                <span className="block py-2 px-4 bg-green-600 rounded-md font-medium">Planning & Advice</span>
              </div>
            </div>
          )}
        </FluidContainer>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <FluidContainer>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Planning & Investment Advice</h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8">
              Expert guidance, educational resources, and planning tools to help you build a successful cryptocurrency
              investment strategy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Get Free Consultation
                <Calendar className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Introduction
              </Button>
            </div>
          </div>
        </FluidContainer>
      </div>

      {/* Planning Tools Section */}
      <section className="py-20 bg-white">
        <FluidContainer>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Investment Planning Tools</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Use our professional-grade tools to plan your cryptocurrency investment strategy and optimize your
              portfolio allocation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {planningTools.map((tool, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                    <tool.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">{tool.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm">{tool.description}</p>
                  <div className="flex justify-between items-center">
                    <Badge variant="secondary" className="text-xs">
                      {tool.difficulty}
                    </Badge>
                    <span className="text-xs text-gray-500 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {tool.time}
                    </span>
                  </div>
                  {index === 0 ? (
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                      <Link href="/portfolio-calculator">
                        Use Tool
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  ) : index === 1 ? (
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                      <Link href="/risk-assessment">
                        Use Tool
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  ) : index === 2 ? (
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                      <Link href="/dca-planner">
                        Use Tool
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  ) : (
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                      <Link href="/retirement-planning">
                        Use Tool
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Educational Resources */}
      <section className="py-20 bg-gray-50">
        <FluidContainer>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Educational Resources</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expand your cryptocurrency knowledge with our comprehensive educational content, from beginner guides to
              advanced trading strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {educationalContent.map((content, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-3 rounded-lg flex-shrink-0 group-hover:bg-green-200 transition-colors">
                      <content.icon className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {content.type}
                        </Badge>
                        <Badge
                          variant={
                            content.level === "Beginner"
                              ? "default"
                              : content.level === "Intermediate"
                                ? "secondary"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {content.level}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{content.title}</h3>
                      <p className="text-gray-600 mb-4">{content.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {content.readTime}
                        </span>
                        <Button variant="outline" size="sm">
                          {content.type === "Course"
                            ? "Start Course"
                            : content.type === "Webinar"
                              ? "Watch Now"
                              : "Read Guide"}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              View All Resources
              <BookOpen className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </FluidContainer>
      </section>

      {/* Advisory Services */}
      <section className="py-20 bg-white">
        <FluidContainer>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Personal Advisory Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get personalized investment advice from our team of cryptocurrency experts and financial advisors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {advisoryServices.map((service, index) => (
              <Card
                key={index}
                className={`relative hover:shadow-xl transition-all duration-300 ${
                  service.popular ? "border-2 border-blue-500 shadow-lg" : "border border-gray-200"
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-500 text-white px-4 py-1">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl font-bold text-gray-900">{service.title}</CardTitle>
                  <p className="text-gray-600 mt-2">{service.description}</p>
                  <div className="mt-4">
                    <div className="text-4xl font-bold text-blue-600">{service.price}</div>
                    <div className="text-sm text-gray-500">{service.duration}</div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full mt-6 ${
                      service.popular ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-600 hover:bg-gray-700"
                    }`}
                  >
                    {service.price === "Free"
                      ? "Book Free Session"
                      : service.price === "Custom"
                        ? "Contact Sales"
                        : "Get Started"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Investment Strategies */}
      <section className="py-20 bg-gray-50">
        <FluidContainer>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-gray-900">
                  Proven Investment
                  <span className="text-blue-600"> Strategies</span>
                </h2>
                <p className="text-xl text-gray-600">
                  Learn from our experts about the most effective cryptocurrency investment strategies for different
                  market conditions and risk profiles.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Dollar-Cost Averaging (DCA)</h3>
                    <p className="text-gray-600">
                      Reduce volatility risk by investing fixed amounts at regular intervals, regardless of market
                      conditions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
                    <PieChart className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Portfolio Diversification</h3>
                    <p className="text-gray-600">
                      Spread risk across multiple cryptocurrencies and asset classes to optimize risk-adjusted returns.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
                    <Target className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Goal-Based Investing</h3>
                    <p className="text-gray-600">
                      Align your investment strategy with specific financial goals and time horizons for better
                      outcomes.
                    </p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Learn More Strategies
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Strategy Performance</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">DCA Strategy</div>
                        <div className="text-sm text-gray-600">12-month performance</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">+24.5%</div>
                        <div className="text-sm text-green-600">vs. 18.2% lump sum</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Diversified Portfolio</div>
                        <div className="text-sm text-gray-600">Risk-adjusted returns</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">1.8</div>
                        <div className="text-sm text-blue-600">Sharpe ratio</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Goal-Based Approach</div>
                        <div className="text-sm text-gray-600">Success rate</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-600">87%</div>
                        <div className="text-sm text-purple-600">of goals achieved</div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center pt-4">
                    <p className="text-sm text-gray-500">
                      * Past performance does not guarantee future results. Cryptocurrency investments carry risk.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Risk Management */}
      <section className="py-20 bg-white">
        <FluidContainer>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Risk Management & Safety</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding and managing risk is crucial for successful cryptocurrency investing. Learn our proven risk
              management techniques.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Risk Assessment</h3>
                <p className="text-gray-600 mb-6">
                  Evaluate your risk tolerance and capacity to determine appropriate investment allocation.
                </p>
                <Button variant="outline" className="w-full">
                  Take Assessment
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Position Sizing</h3>
                <p className="text-gray-600 mb-6">
                  Learn how to size your positions appropriately to manage risk and maximize returns.
                </p>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Stop-Loss Strategies</h3>
                <p className="text-gray-600 mb-6">
                  Implement effective stop-loss strategies to protect your capital and limit downside risk.
                </p>
                <Button variant="outline" className="w-full">
                  View Strategies
                </Button>
              </CardContent>
            </Card>
          </div>
        </FluidContainer>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <FluidContainer>
          <div className="text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold">Ready to Start Planning Your Crypto Future?</h2>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto">
              Get personalized investment advice and access to our comprehensive planning tools. Start your journey to
              financial success today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Schedule Free Consultation
                <Calendar className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold"
              >
                Download Planning Guide
                <Download className="ml-2 h-5 w-5" />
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

            {/* Resources */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Investment Tools
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Educational Content
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Risk Assessment
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Planning Guides
                  </a>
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
