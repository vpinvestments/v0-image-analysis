import type { Metadata } from "next"
import { FluidContainer } from "@/components/fluid-container"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Radio,
  TrendingUp,
  BarChart3,
  Clock,
  Shield,
  Users,
  Star,
  CheckCircle,
  Zap,
  Target,
  Brain,
  Bell,
} from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Trading Signals - Professional Crypto Trading Alerts | VP Investments",
  description:
    "Get professional cryptocurrency trading signals with 85%+ success rate. Real-time alerts, risk management, and expert analysis for spot, futures, and swing trading.",
  keywords:
    "crypto trading signals, bitcoin signals, trading alerts, cryptocurrency analysis, trading bot, crypto signals telegram",
}

export default function TradingSignalsPage() {
  const stats = [
    { value: "85%", label: "Success Rate", icon: <Target className="h-6 w-6" /> },
    { value: "150+", label: "Active Signals", icon: <Radio className="h-6 w-6" /> },
    { value: "240%", label: "Avg. ROI", icon: <TrendingUp className="h-6 w-6" /> },
    { value: "12K+", label: "Community", icon: <Users className="h-6 w-6" /> },
  ]

  const signalTypes = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Spot Trading Signals",
      description: "High-probability spot trading opportunities with clear entry, exit, and stop-loss levels.",
      features: ["Real-time alerts", "Risk/reward ratios", "Market analysis"],
      badge: "Most Popular",
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Futures Trading Signals",
      description: "Leveraged trading signals for experienced traders seeking higher returns.",
      features: ["Leverage recommendations", "Position sizing", "Risk management"],
      badge: "High Yield",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Swing Trading Signals",
      description: "Medium to long-term trading opportunities for patient investors.",
      features: ["Weekly analysis", "Trend identification", "Portfolio allocation"],
      badge: "Low Risk",
    },
  ]

  const steps = [
    {
      number: "01",
      title: "Subscribe & Connect",
      description: "Choose your plan and connect to our secure signal delivery system.",
    },
    {
      number: "02",
      title: "Receive Alerts",
      description: "Get instant notifications via Telegram, email, or mobile app.",
    },
    {
      number: "03",
      title: "Execute & Profit",
      description: "Follow our detailed instructions and track your performance.",
    },
  ]

  const plans = [
    {
      name: "Basic",
      price: "€29",
      period: "/month",
      description: "Perfect for beginners",
      features: [
        "5-10 signals per week",
        "Spot trading signals only",
        "Basic market analysis",
        "Email notifications",
        "Community access",
        "24/7 support",
      ],
      popular: false,
    },
    {
      name: "Pro",
      price: "€79",
      period: "/month",
      description: "Most popular choice",
      features: [
        "15-25 signals per week",
        "Spot + Futures signals",
        "Advanced technical analysis",
        "Telegram + Email alerts",
        "Priority support",
        "Risk management tools",
        "Performance tracking",
        "VIP community access",
      ],
      popular: true,
    },
    {
      name: "Elite",
      price: "€149",
      period: "/month",
      description: "For serious traders",
      features: [
        "Unlimited signals",
        "All signal types",
        "Personal trading coach",
        "Custom risk profiles",
        "API integration",
        "Advanced analytics",
        "1-on-1 consultations",
        "Exclusive strategies",
      ],
      popular: false,
    },
  ]

  const testimonials = [
    {
      name: "Marcus Chen",
      role: "Day Trader",
      content: "VP Investments signals have transformed my trading. 3x returns in 6 months!",
      rating: 5,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      name: "Sarah Williams",
      role: "Crypto Investor",
      content: "The accuracy is incredible. Finally found signals I can trust.",
      rating: 5,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      name: "Alex Rodriguez",
      role: "Portfolio Manager",
      content: "Professional grade analysis. Worth every penny for the insights.",
      rating: 5,
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const features = [
    {
      icon: <Bell className="h-6 w-6" />,
      title: "24/7 Market Monitoring",
      description: "Our AI systems never sleep, constantly scanning markets for opportunities.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Risk Management",
      description: "Every signal includes stop-loss levels and position sizing recommendations.",
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Expert Analysis",
      description: "Signals backed by professional traders with 10+ years of experience.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Active Community",
      description: "Join thousands of traders sharing insights and strategies.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-green-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-green-900/20">
      <FluidContainer>
        <div className="py-12 space-y-16">
          {/* Hero Section */}
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="glass-card border-blue-200 dark:border-blue-800">
                <Radio className="h-4 w-4 mr-2" />
                Professional Trading Signals
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
                Trade Like a Pro with
                <br />
                Expert Signals
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Join 12,000+ traders who trust our AI-powered signals for consistent profits. Get real-time alerts with
                85%+ success rate and detailed market analysis.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white glow-effect"
              >
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="glass-button">
                View Sample Signals
              </Button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="glass-card text-center">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-3 text-blue-600 dark:text-blue-400">{stat.icon}</div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Signal Types */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Choose Your Trading Style
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Whether you're a day trader or long-term investor, we have signals tailored to your strategy.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {signalTypes.map((type, index) => (
                <Card
                  key={index}
                  className="glass-card relative overflow-hidden group hover:shadow-2xl transition-all duration-300"
                >
                  {type.badge && (
                    <Badge className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-green-500 text-white">
                      {type.badge}
                    </Badge>
                  )}
                  <CardHeader>
                    <div className="text-blue-600 dark:text-blue-400 mb-4">{type.icon}</div>
                    <CardTitle className="text-xl">{type.title}</CardTitle>
                    <CardDescription className="text-base">{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {type.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full glass-button">Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">How It Works</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Start receiving profitable trading signals in just 3 simple steps.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto glow-effect">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Choose Your Plan</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Start with our free trial, then choose the plan that fits your trading goals.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <Card
                  key={index}
                  className={`glass-card relative ${plan.popular ? "ring-2 ring-blue-500 dark:ring-blue-400" : ""}`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-green-500 text-white">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="space-y-2">
                      <div className="text-4xl font-bold text-gray-900 dark:text-white">
                        {plan.price}
                        <span className="text-lg font-normal text-gray-600 dark:text-gray-300">{plan.period}</span>
                      </div>
                      <CardDescription>{plan.description}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white glow-effect"
                          : "glass-button"
                      }`}
                    >
                      {plan.popular ? "Start Free Trial" : "Get Started"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                What Our Traders Say
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Join thousands of successful traders who trust VP Investments signals.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="glass-card">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                    <div className="flex items-center">
                      <img
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Why Choose VP Signals?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Advanced technology meets expert analysis for consistently profitable trades.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center text-white mx-auto glow-effect">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center space-y-8 py-16">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Ready to Transform Your Trading?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Join thousands of successful traders and start receiving profitable signals today. 7-day free trial, no
                commitment required.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white glow-effect"
              >
                Start Free Trial Now
              </Button>
              <Button size="lg" variant="outline" className="glass-button" asChild>
                <Link href="/contact">Contact Sales Team</Link>
              </Button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No credit card required • Cancel anytime • 30-day money-back guarantee
            </p>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
