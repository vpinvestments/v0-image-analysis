"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  TrendingUp,
  TrendingDown,
  PieChart,
  Activity,
  Settings,
  UserIcon,
  CreditCard,
  BarChart3,
  Zap,
  Shield,
  HeadphonesIcon,
  Calculator,
  Target,
  Briefcase,
  Gem,
  Lock,
  AlertTriangle,
} from "lucide-react"
import { useRouter } from "next/navigation"
import type { User } from "@/types/dashboard"

interface DashboardClientProps {
  user: User
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const [portfolioValue, setPortfolioValue] = useState(125420.5)
  const [portfolioChange, setPortfolioChange] = useState(2.34)
  const [loading, setLoading] = useState(false)

  // Mock portfolio data
  const portfolioAssets = [
    { symbol: "BTC", name: "Bitcoin", amount: 2.5, value: 87500, price: 35000, change24h: 3.2 },
    { symbol: "ETH", name: "Ethereum", amount: 15.8, value: 31600, price: 2000, change24h: -1.5 },
    { symbol: "ADA", name: "Cardano", amount: 10000, value: 4500, price: 0.45, change24h: 5.7 },
    { symbol: "DOT", name: "Polkadot", amount: 500, value: 3500, price: 7.0, change24h: -2.1 },
  ]

  const quickActions = [
    {
      title: "Portfolio Calculator",
      description: "Calculate your investment returns",
      icon: Calculator,
      href: "/portfolio-calculator",
      color: "bg-blue-500",
    },
    {
      title: "Risk Assessment",
      description: "Analyze your risk tolerance",
      icon: Target,
      href: "/risk-assessment",
      color: "bg-green-500",
    },
    {
      title: "DCA Planner",
      description: "Plan your dollar-cost averaging",
      icon: BarChart3,
      href: "/dca-planner",
      color: "bg-purple-500",
    },
    {
      title: "Retirement Planning",
      description: "Plan for your financial future",
      icon: Briefcase,
      href: "/retirement-planning",
      color: "bg-orange-500",
    },
    {
      title: "Today's Gem",
      description: "Discover promising cryptocurrencies",
      icon: Gem,
      href: "/todays-gem",
      color: "bg-pink-500",
    },
    {
      title: "VP Vault",
      description: "Premium investment insights",
      icon: Lock,
      href: "/vp-vault",
      color: "bg-yellow-500",
    },
  ]

  const dashboardSections = [
    {
      title: "Trading & Analysis",
      items: [
        { name: "Trading APIs", href: "/dashboard/trading-apis", icon: Zap },
        { name: "Technical Analysis", href: "/dashboard/technical-analysis", icon: BarChart3 },
        { name: "Trading Signals", href: "/dashboard/trading-signals", icon: Activity },
        { name: "AI Market Analysis", href: "/dashboard/ai-market-analysis", icon: Activity },
      ],
    },
    {
      title: "Portfolio Management",
      items: [
        { name: "Portfolio Overview", href: "/dashboard/portfolio", icon: PieChart },
        { name: "Crypto Tax", href: "/dashboard/crypto-tax", icon: CreditCard },
      ],
    },
    {
      title: "Account & Support",
      items: [
        { name: "Profile Settings", href: "/dashboard/profile", icon: UserIcon },
        { name: "Support Center", href: "/dashboard/support", icon: HeadphonesIcon },
        { name: "VP Vault Subscription", href: "/dashboard/vp-vault-subscription", icon: Shield },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
            <p className="text-gray-300">Here's your investment overview</p>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <Badge variant="outline" className="border-green-500 text-green-400">
              {user.kycStatus === "approved" ? "KYC Verified" : "KYC Pending"}
            </Badge>
            <Button variant="outline" size="sm" onClick={() => router.push("/dashboard/profile")}>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/10 border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Total Portfolio Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">${portfolioValue.toLocaleString()}</div>
              <div className={`flex items-center text-sm ${portfolioChange >= 0 ? "text-green-400" : "text-red-400"}`}>
                {portfolioChange >= 0 ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 mr-1" />
                )}
                {Math.abs(portfolioChange)}% (24h)
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Active Positions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{portfolioAssets.length}</div>
              <div className="text-sm text-gray-400">Across multiple exchanges</div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Today's P&L</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-400">+$2,847.32</div>
              <div className="text-sm text-gray-400">Unrealized gains</div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white/10 border-white/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white">Quick Actions</CardTitle>
            <CardDescription className="text-gray-300">Access your most-used tools and calculators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {quickActions.map((action) => (
                <Button
                  key={action.title}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center gap-2 border-white/20 hover:bg-white/10 bg-transparent"
                  onClick={() => router.push(action.href)}
                >
                  <div className={`p-2 rounded-lg ${action.color}`}>
                    <action.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-white text-xs">{action.title}</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Dashboard Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white/10 border-white/20">
            <TabsTrigger value="overview" className="data-[state=active]:bg-white/20">
              Overview
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-white/20">
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="tools" className="data-[state=active]:bg-white/20">
              Tools
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Dashboard Sections */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dashboardSections.map((section) => (
                <Card key={section.title} className="bg-white/10 border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">{section.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {section.items.map((item) => (
                      <Button
                        key={item.name}
                        variant="ghost"
                        className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/10"
                        onClick={() => router.push(item.href)}
                      >
                        <item.icon className="h-4 w-4 mr-2" />
                        {item.name}
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-6">
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Portfolio Assets</CardTitle>
                <CardDescription className="text-gray-300">Your current cryptocurrency holdings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {portfolioAssets.map((asset) => (
                    <div key={asset.symbol} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">{asset.symbol.slice(0, 2)}</span>
                        </div>
                        <div>
                          <div className="font-medium text-white">{asset.name}</div>
                          <div className="text-sm text-gray-400">
                            {asset.amount} {asset.symbol}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-white">${asset.value.toLocaleString()}</div>
                        <div className={`text-sm ${asset.change24h >= 0 ? "text-green-400" : "text-red-400"}`}>
                          {asset.change24h >= 0 ? "+" : ""}
                          {asset.change24h}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tools" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickActions.map((tool) => (
                <Card
                  key={tool.title}
                  className="bg-white/10 border-white/20 hover:bg-white/15 transition-colors cursor-pointer"
                  onClick={() => router.push(tool.href)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${tool.color}`}>
                        <tool.icon className="h-5 w-5 text-white" />
                      </div>
                      <CardTitle className="text-white">{tool.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-300">{tool.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Alerts */}
        <Alert className="mt-8 bg-blue-900/50 border-blue-500/50">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-blue-100">
            <strong>Market Alert:</strong> Bitcoin has reached a new resistance level. Consider reviewing your portfolio
            allocation.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  )
}
