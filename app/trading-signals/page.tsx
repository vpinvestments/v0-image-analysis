import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Radio,
  TrendingUp,
  Shield,
  Users,
  Clock,
  Target,
  BarChart3,
  Zap,
  CheckCircle,
  Star,
  MessageSquare,
} from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Professional Trading Signals - VP Investments",
  description:
    "Get professional cryptocurrency trading signals with 85% success rate. Real-time BUY/SELL alerts for Bitcoin, Ethereum, and altcoins.",
  keywords:
    "trading signals, crypto signals, bitcoin signals, ethereum signals, trading alerts, cryptocurrency trading",
}

export default function TradingSignalsPage() {
  return (
    <div className="min-h-screen bg-transparent">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-blue-600 to-green-500 rounded-full glow-effect">
              <Radio className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-glow">
            Professional Trading Signals
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Get real-time cryptocurrency trading signals with 85% success rate. Our AI-powered analysis delivers precise
            BUY/SELL alerts for Bitcoin, Ethereum, and top altcoins directly to your device.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-green-500 text-white glow-effect font-semibold"
            >
              <Radio className="h-5 w-5 mr-2" />
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="glass-button bg-transparent">
              <BarChart3 className="h-5 w-5 mr-2" />
              View Performance
            </Button>
          </div>
        </div>

        {/* Performance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </CardContent>
          </Card>
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Active Monitoring</div>
            </CardContent>
          </Card>
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">+127%</div>
              <div className="text-sm text-muted-foreground">Average ROI</div>
            </CardContent>
          </Card>
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-600 mb-2">15K+</div>
              <div className="text-sm text-muted-foreground">Active Traders</div>
            </CardContent>
          </Card>
        </div>

        {/* Signal Types */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Signal Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="glass-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-500 rounded-lg glow-effect">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-foreground">Spot Trading</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Perfect for beginners and long-term investors. Get precise entry and exit points for spot trading.
                </CardDescription>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    BTC, ETH, Top 50 Altcoins
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Risk Management Included
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Stop Loss & Take Profit
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Market Analysis
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-500 rounded-lg glow-effect">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-foreground">Futures Trading</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Advanced signals for futures trading with leverage recommendations and risk calculations.
                </CardDescription>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    BTC & ETH Perpetuals
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Leverage Recommendations
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Long & Short Positions
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Liquidation Protection
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-500 rounded-lg glow-effect">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-foreground">Swing Trading</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Medium-term signals for swing traders. Hold positions for days to weeks for maximum profit.
                </CardDescription>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Weekly Market Analysis
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Multiple Time Frames
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Trend Identification
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Portfolio Allocation
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center glow-effect">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Subscribe & Setup</h3>
              <p className="text-muted-foreground">
                Choose your plan and connect your preferred notification method (Telegram, Discord, Email, or SMS).
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center glow-effect">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Receive Signals</h3>
              <p className="text-muted-foreground">
                Get real-time trading signals with entry price, stop loss, take profit levels, and risk assessment.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center glow-effect">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Execute & Profit</h3>
              <p className="text-muted-foreground">
                Follow the signals on your preferred exchange and track your performance with our analytics dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Choose Your Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-foreground">Basic</CardTitle>
                <div className="text-3xl font-bold text-foreground">
                  €29<span className="text-lg font-normal text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    5-10 Signals per week
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Spot Trading Signals
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Email Notifications
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Basic Risk Management
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Community Access
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Mobile App Access
                  </li>
                </ul>
                <Button className="w-full glass-button">Start Basic Plan</Button>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="glass-card border-2 border-blue-500 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-blue-500 text-white">Most Popular</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-foreground">Pro</CardTitle>
                <div className="text-3xl font-bold text-foreground">
                  €79<span className="text-lg font-normal text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    15-25 Signals per week
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Spot + Futures Signals
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Telegram + Email Alerts
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Advanced Risk Management
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    VIP Community Access
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Performance Analytics
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Priority Support
                  </li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white glow-effect">
                  Start Pro Plan
                </Button>
              </CardContent>
            </Card>

            {/* Elite Plan */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-foreground">Elite</CardTitle>
                <div className="text-3xl font-bold text-foreground">
                  €149<span className="text-lg font-normal text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Unlimited Signals
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    All Signal Types
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    All Notification Methods
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Personal Risk Assessment
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Elite Community Access
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    1-on-1 Strategy Sessions
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Custom Portfolio Analysis
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    24/7 Premium Support
                  </li>
                </ul>
                <Button className="w-full glass-button">Start Elite Plan</Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">What Our Traders Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "VP Investments signals have transformed my trading. 85% success rate is no joke - I've made more in 3
                  months than the entire previous year."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold text-sm">MK</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Michael K.</div>
                    <div className="text-sm text-muted-foreground">Pro Trader</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "As a beginner, these signals gave me the confidence to start trading. The risk management is
                  excellent and the community is very supportive."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold text-sm">SL</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Sarah L.</div>
                    <div className="text-sm text-muted-foreground">New Trader</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "The futures signals are incredibly accurate. I've been following them for 6 months and my portfolio
                  is up 180%. Highly recommended!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold text-sm">DJ</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">David J.</div>
                    <div className="text-sm text-muted-foreground">Elite Member</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Why Choose VP Trading Signals?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-500 rounded-lg glow-effect">
                  <Clock className="h-6 w-6 text-white" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">24/7 Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Our AI never sleeps, constantly analyzing markets to find the best opportunities.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-green-500 rounded-lg glow-effect">
                  <Shield className="h-6 w-6 text-white" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Risk Management</h3>
              <p className="text-sm text-muted-foreground">
                Every signal includes stop loss, take profit, and risk assessment to protect your capital.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-purple-500 rounded-lg glow-effect">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Expert Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Signals are verified by our team of professional traders with 10+ years experience.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-orange-500 rounded-lg glow-effect">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Community Support</h3>
              <p className="text-sm text-muted-foreground">
                Join thousands of successful traders in our exclusive community channels.
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <Card className="glass-card max-w-4xl mx-auto">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Start Profitable Trading?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join 15,000+ successful traders and start receiving professional trading signals today. 7-day free
                trial, no commitment required.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-green-500 text-white glow-effect font-semibold"
                >
                  <Radio className="h-5 w-5 mr-2" />
                  Start Free Trial
                </Button>
                <Button size="lg" variant="outline" className="glass-button bg-transparent" asChild>
                  <Link href="/contact">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Contact Sales
                  </Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                No credit card required • Cancel anytime • 30-day money-back guarantee
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
