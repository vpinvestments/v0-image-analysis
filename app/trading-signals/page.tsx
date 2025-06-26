import { cn } from "@/lib/utils"
import type { Metadata } from "next"
import Link from "next/link"
import {
  TrendingUp,
  ChevronRight,
  Zap,
  Target,
  BarChart3,
  Users,
  CheckCircle,
  Star,
  ArrowRight,
  Clock,
  Shield,
  Award,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FluidContainer } from "@/components/fluid-container"

export const metadata: Metadata = {
  title: "Trading Signals - VP Investments",
  description:
    "Professional cryptocurrency trading signals with real-time alerts, technical analysis, and proven strategies from expert traders.",
}

const signalTypes = [
  {
    name: "Spot Trading Signals",
    description: "Buy and sell signals for spot cryptocurrency trading",
    icon: <TrendingUp className="h-8 w-8" />,
    gradient: "from-green-500 to-emerald-500",
    features: [
      "Real-time entry and exit points",
      "Risk management guidelines",
      "Technical analysis breakdown",
      "Market sentiment analysis",
    ],
  },
  {
    name: "Futures Trading Signals",
    description: "Leverage trading signals with precise risk management",
    icon: <Zap className="h-8 w-8" />,
    gradient: "from-blue-500 to-cyan-500",
    features: [
      "Long and short positions",
      "Leverage recommendations",
      "Stop-loss and take-profit levels",
      "Position sizing guidance",
    ],
  },
  {
    name: "Swing Trading Signals",
    description: "Medium-term trading opportunities for busy traders",
    icon: <Target className="h-8 w-8" />,
    gradient: "from-purple-500 to-pink-500",
    features: [
      "Multi-day position holds",
      "Trend-following strategies",
      "Lower frequency signals",
      "Perfect for part-time traders",
    ],
  },
]

const stats = [
  { label: "Success Rate", value: "78%", icon: <Target className="h-6 w-6" /> },
  { label: "Active Signals", value: "150+", icon: <TrendingUp className="h-6 w-6" /> },
  { label: "Avg. Monthly ROI", value: "24%", icon: <BarChart3 className="h-6 w-6" /> },
  { label: "Community Members", value: "12K+", icon: <Users className="h-6 w-6" /> },
]

const pricingPlans = [
  {
    name: "Basic",
    price: "€29",
    period: "/month",
    description: "Perfect for beginners",
    features: [
      "5 signals per day",
      "Basic technical analysis",
      "Email notifications",
      "Community access",
      "Educational resources",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "€79",
    period: "/month",
    description: "For serious traders",
    features: [
      "15 signals per day",
      "Advanced technical analysis",
      "Real-time notifications",
      "Priority support",
      "Risk management tools",
      "Performance analytics",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "€149",
    period: "/month",
    description: "Professional trading",
    features: [
      "Unlimited signals",
      "1-on-1 trading sessions",
      "Custom strategies",
      "API access",
      "Portfolio management",
      "Dedicated account manager",
    ],
    popular: false,
  },
]

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Day Trader",
    content:
      "VP Trading Signals transformed my trading. The accuracy is incredible and the risk management advice saved me from major losses.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Crypto Investor",
    content:
      "I've been using their signals for 8 months. Consistent profits and excellent support team. Highly recommended!",
    rating: 5,
  },
  {
    name: "Elena Kowalski",
    role: "Portfolio Manager",
    content:
      "The technical analysis depth is outstanding. These signals have become an essential part of our trading strategy.",
    rating: 5,
  },
]

export default function TradingSignalsPage() {
  return (
    <div className="min-h-screen bg-transparent">
      <FluidContainer>
        <div className="py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 mb-8">
            <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/services" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Services
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-900 dark:text-gray-100 font-medium">Trading Signals</span>
          </nav>

          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-green-500/20 border border-blue-500/30 dark:border-blue-400/30 mb-6">
              <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
              <span className="text-blue-600 dark:text-blue-400 font-semibold">Professional Trading Signals</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 text-glow">
              Expert Trading Signals
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Get real-time cryptocurrency trading signals from professional traders with proven track records. Maximize
              your profits with our data-driven approach and expert analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white glow-effect text-lg px-8 py-4"
                asChild
              >
                <Link href="#pricing">
                  Start Trading Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass-button border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-lg px-8 py-4"
                asChild
              >
                <Link href="#features">View Features</Link>
              </Button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="glass-card text-center border-0 shadow-lg glow-effect">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-green-500 text-white glow-effect">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1 text-glow">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Signal Types Section */}
          <div id="features" className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-glow">
                Signal Types
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Choose from our comprehensive range of trading signals tailored to different trading styles and
                experience levels.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {signalTypes.map((type, index) => (
                <Card
                  key={index}
                  className="glass-card group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden relative h-full flex flex-col glow-effect"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center mb-4">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-r ${type.gradient} text-white mr-4 group-hover:scale-110 transition-transform duration-300 glow-effect`}
                      >
                        {type.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {type.name}
                        </CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-gray-600 dark:text-gray-300 text-base">
                      {type.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0 flex-1 flex flex-col">
                    <div className="space-y-3 mb-6 flex-1">
                      {type.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-gray-700 dark:text-gray-300">
                          <CheckCircle className="h-4 w-4 text-green-500 dark:text-green-400 mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* How It Works Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-glow">
                How It Works
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Our streamlined process ensures you never miss a profitable trading opportunity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 glow-effect">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Receive Signal</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Get instant notifications via app, email, or SMS when our experts identify trading opportunities.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 glow-effect">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Analyze & Execute</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Review the detailed analysis, entry points, and risk management guidelines before executing.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 glow-effect">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Track Performance</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Monitor your trades and track performance with our comprehensive analytics dashboard.
                </p>
              </div>
            </div>
          </div>

          {/* Pricing Section */}
          <div id="pricing" className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-glow">
                Choose Your Plan
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Select the perfect plan for your trading needs. All plans include our core features with varying levels
                of access.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => (
                <Card
                  key={index}
                  className={cn(
                    "glass-card relative overflow-hidden border-0 shadow-lg glow-effect",
                    plan.popular ? "ring-2 ring-blue-500 dark:ring-blue-400 scale-105" : "",
                  )}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-green-500 text-white text-center py-2 text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  <CardHeader className={plan.popular ? "pt-12" : "pt-6"}>
                    <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white text-center">
                      {plan.name}
                    </CardTitle>
                    <div className="text-center">
                      <span className="text-4xl font-bold text-gray-900 dark:text-white text-glow">{plan.price}</span>
                      <span className="text-gray-600 dark:text-gray-300">{plan.period}</span>
                    </div>
                    <CardDescription className="text-center text-gray-600 dark:text-gray-300">
                      {plan.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-gray-700 dark:text-gray-300">
                          <CheckCircle className="h-4 w-4 text-green-500 dark:text-green-400 mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      className={cn(
                        "w-full",
                        plan.popular
                          ? "bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white glow-effect"
                          : "glass-button border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20",
                      )}
                      asChild
                    >
                      <Link href="/register">Get Started</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-glow">
                What Our Traders Say
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Join thousands of successful traders who trust VP Trading Signals for their cryptocurrency investments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="glass-card border-0 shadow-lg glow-effect">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Features Highlight */}
          <div className="glass-card bg-gradient-to-r from-blue-500/20 to-green-500/20 dark:from-blue-500/30 dark:to-green-500/30 rounded-2xl p-8 text-center text-gray-900 dark:text-white mb-8 glow-effect">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="flex flex-col items-center">
                <Clock className="h-8 w-8 mb-3 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold mb-2">24/7 Monitoring</h3>
                <p className="text-sm opacity-90">Round-the-clock market analysis</p>
              </div>
              <div className="flex flex-col items-center">
                <Shield className="h-8 w-8 mb-3 text-green-600 dark:text-green-400" />
                <h3 className="font-bold mb-2">Risk Management</h3>
                <p className="text-sm opacity-90">Built-in stop-loss strategies</p>
              </div>
              <div className="flex flex-col items-center">
                <Award className="h-8 w-8 mb-3 text-purple-600 dark:text-purple-400" />
                <h3 className="font-bold mb-2">Expert Analysis</h3>
                <p className="text-sm opacity-90">Professional trader insights</p>
              </div>
              <div className="flex flex-col items-center">
                <Users className="h-8 w-8 mb-3 text-orange-600 dark:text-orange-400" />
                <h3 className="font-bold mb-2">Community</h3>
                <p className="text-sm opacity-90">Active trader community</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-glow">
              Ready to Start Profitable Trading?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Join our community of successful traders and start receiving professional trading signals today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white glow-effect"
                asChild
              >
                <Link href="/register">Start Free Trial</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass-button border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                asChild
              >
                <Link href="/customer-service">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
