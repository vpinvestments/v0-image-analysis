"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navigation } from "@/components/navigation"
import {
  Brain,
  BarChart3,
  Calculator,
  Target,
  TrendingUp,
  Shield,
  Crown,
  Zap,
  Activity,
  Cpu,
  Vault,
  Receipt,
  PieChart,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  ArrowUpRight,
  DollarSign,
  Percent,
  Clock,
  Star,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"

// Mock user data for demo purposes
const MOCK_USER_DATA = {
  id: "demo-user-123",
  email: "demo@vpinvestments.com",
  firstName: "Demo",
  lastName: "User",
  phone: "+1 555 123 4567",
  company: "VP Investments",
  avatar: "/placeholder.svg?height=80&width=80",
  timezone: "America/New_York",
  emailVerified: true,
  lastLogin: new Date().toISOString(),
  joinDate: "March 2024",
  plan: "Professional",
  subscriptionStatus: "active",
  subscriptionEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  apiCalls: 4521,
  apiLimit: 10000,
  unreadNotifications: 3,
  portfolioValue: "$247,850.32",
  totalReturn: "+34.7%",
  totalReturnValue: "+$63,420.18",
  monthlyReturn: "+8.2%",
  yearlyReturn: "+34.7%",
  activeStrategies: 12,
  winRate: "89.3%",
  sharpeRatio: "2.14",
  maxDrawdown: "-4.2%",
  totalTrades: 1247,
  winningTrades: 1113,
  losingTrades: 134,
  avgWinAmount: "$1,240.50",
  avgLossAmount: "$-380.25",
  bestTrade: "+$8,450.00",
  worstTrade: "-$1,200.00",
  assetAllocation: {
    stocks: { percentage: 45, value: "$111,532.64" },
    crypto: { percentage: 25, value: "$61,962.58" },
    bonds: { percentage: 15, value: "$37,177.55" },
    commodities: { percentage: 10, value: "$24,785.03" },
    cash: { percentage: 5, value: "$12,392.52" },
  },
  topHoldings: [
    { symbol: "AAPL", name: "Apple Inc.", value: "$18,450.32", percentage: "7.4%", change: "+2.3%" },
    { symbol: "MSFT", name: "Microsoft Corp.", value: "$15,230.18", percentage: "6.1%", change: "+1.8%" },
    { symbol: "BTC", name: "Bitcoin", value: "$24,785.03", percentage: "10.0%", change: "+5.2%" },
    { symbol: "ETH", name: "Ethereum", value: "$18,588.77", percentage: "7.5%", change: "+3.7%" },
    { symbol: "GOOGL", name: "Alphabet Inc.", value: "$12,392.52", percentage: "5.0%", change: "+1.2%" },
  ],
  toolUsage: {
    aiStrategyBuilder: { status: "Active", usage: "15 strategies" },
    advancedCharting: { status: "Active", usage: "67 charts" },
    portfolioOptimizer: { status: "Active", usage: "5 portfolios" },
    marketScanner: { status: "Active", usage: "89 alerts" },
    trendAnalyzer: { status: "Active", usage: "34 trends" },
    riskManager: { status: "Active", usage: "12 reports" },
    aiPortfolioManagement: { status: "Premium", usage: "$125K managed" },
    signalServices: { status: "Active", usage: "234 signals" },
    cryptoTaxCalculator: { status: "Active", usage: "2024 ready" },
    portfolioTracker: { status: "Active", usage: "18 assets" },
  },
  recentActivity: [
    {
      type: "trade",
      action: "Buy",
      asset: "AAPL",
      amount: "$2,500.00",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: "completed",
    },
    {
      type: "signal",
      action: "Signal Triggered",
      asset: "BTC",
      description: "Strong Buy Signal",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      status: "active",
    },
    {
      type: "rebalance",
      action: "Portfolio Rebalanced",
      description: "AI Portfolio Management",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      status: "completed",
    },
  ],
  notifications: [
    {
      id: "notif_1",
      type: "signal",
      title: "New Trading Signal",
      message: "Strong buy signal detected for TSLA",
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      read: false,
      priority: "high",
    },
    {
      id: "notif_2",
      type: "portfolio",
      title: "Portfolio Milestone",
      message: "Your portfolio has reached $250K!",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      read: false,
      priority: "medium",
    },
  ],
}

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [isStatsCollapsed, setIsStatsCollapsed] = useState(false)
  const [isActivityCollapsed, setIsActivityCollapsed] = useState(false)

  // Merge the mock user object with the real user object (if any)
  // so required nested props like toolUsage are always defined.
  const displayUser = {
    ...MOCK_USER_DATA,
    ...(user ?? {}),
    toolUsage: {
      ...MOCK_USER_DATA.toolUsage,
      ...(user?.toolUsage ?? {}),
    },
    assetAllocation: {
      ...MOCK_USER_DATA.assetAllocation,
      ...(user?.assetAllocation ?? {}),
    },
    topHoldings: user?.topHoldings ?? MOCK_USER_DATA.topHoldings,
  }

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to login
  }
  // Category 1: Trading Tools
  const tradingTools = [
    {
      icon: Brain,
      title: "AI Strategy Builder",
      description: "Create and backtest AI-powered trading strategies",
      status: displayUser.toolUsage.aiStrategyBuilder.status,
      usage: displayUser.toolUsage.aiStrategyBuilder.usage,
      color: "cyan",
      isNew: false,
      href: "/ai-strategy-builder",
    },
    {
      icon: BarChart3,
      title: "Advanced Charting",
      description: "Professional charting with 200+ indicators",
      status: displayUser.toolUsage.advancedCharting.status,
      usage: displayUser.toolUsage.advancedCharting.usage,
      color: "blue",
      isNew: false,
      href: "/advanced-charting",
    },
    {
      icon: Calculator,
      title: "Portfolio Optimizer",
      description: "AI-driven portfolio allocation and rebalancing",
      status: displayUser.toolUsage.portfolioOptimizer.status,
      usage: displayUser.toolUsage.portfolioOptimizer.usage,
      color: "green",
      isNew: false,
      href: "/portfolio-optimizer",
    },
    {
      icon: Target,
      title: "Market Scanner",
      description: "Real-time market scanning and alerts",
      status: displayUser.toolUsage.marketScanner.status,
      usage: displayUser.toolUsage.marketScanner.usage,
      color: "purple",
      isNew: false,
      href: "/market-scanner",
    },
    {
      icon: TrendingUp,
      title: "Trend Analyzer",
      description: "Advanced trend detection and momentum analysis",
      status: displayUser.toolUsage.trendAnalyzer.status,
      usage: displayUser.toolUsage.trendAnalyzer.usage,
      color: "orange",
      isNew: false,
      href: "/trend-analyzer",
    },
    {
      icon: Shield,
      title: "Risk Manager",
      description: "Comprehensive risk assessment and management",
      status: displayUser.toolUsage.riskManager.status,
      usage: displayUser.toolUsage.riskManager.usage,
      color: "red",
      isNew: false,
      href: "/risk-manager",
    },
  ]

  // Category 2: Professional Services
  const professionalServices = [
    {
      icon: Brain,
      title: "AI Portfolio Management",
      description: "Automated portfolio management with AI",
      status: displayUser.toolUsage.aiPortfolioManagement.status,
      usage: displayUser.toolUsage.aiPortfolioManagement.usage,
      color: "cyan",
      isNew: false,
      href: "/ai-portfolio-management",
    },
    {
      icon: Brain,
      title: "Smart AI Assistant",
      description: "24/7 AI-powered investment advisor and market analyst",
      status: "Active",
      usage: "Ask me anything",
      color: "purple",
      isNew: true,
      href: "/smart-ai-assistant",
    },
    {
      icon: Crown,
      title: "Institutional Services",
      description: "Enterprise-grade trading solutions",
      status: "Enterprise",
      usage: "Contact required",
      color: "yellow",
      isNew: false,
      href: "/institutional-services",
    },
    {
      icon: Zap,
      title: "Signal Services",
      description: "High-probability trading signals",
      status: displayUser.toolUsage.signalServices.status,
      usage: displayUser.toolUsage.signalServices.usage,
      color: "green",
      isNew: false,
      href: "/signal-services",
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Professional risk assessment services",
      status: "Active",
      usage: "Weekly reports",
      color: "red",
      isNew: false,
      href: "/risk-management",
    },
    {
      icon: Cpu,
      title: "API Algorithmic Trading",
      description: "Deploy algorithms via our trading API",
      status: "Beta",
      usage: `${displayUser.apiCalls} calls`,
      color: "blue",
      isNew: true,
      href: "/api-algorithmic-trading",
    },
  ]

  // Category 3: Crypto & Advanced Tools
  const cryptoTools = [
    {
      icon: Vault,
      title: "Multisignature Vaults",
      description: "Secure multi-sig crypto storage solutions",
      status: "Beta",
      usage: "2 vaults",
      color: "purple",
      isNew: true,
      href: "/multisig-vaults",
    },
    {
      icon: Receipt,
      title: "Crypto Tax Calculator",
      description: "Automated crypto tax reporting and calculations",
      status: displayUser.toolUsage.cryptoTaxCalculator.status,
      usage: displayUser.toolUsage.cryptoTaxCalculator.usage,
      color: "orange",
      isNew: false,
      href: "/crypto-tax-calculator",
    },
    {
      icon: PieChart,
      title: "Portfolio Tracker",
      description: "Real-time portfolio tracking across all assets",
      status: displayUser.toolUsage.portfolioTracker.status,
      usage: displayUser.toolUsage.portfolioTracker.usage,
      color: "cyan",
      isNew: false,
      href: "/portfolio-tracker",
    },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      cyan: "border-cyan-500/20 hover:border-cyan-500/40 bg-cyan-500/5",
      blue: "border-blue-500/20 hover:border-blue-500/40 bg-blue-500/5",
      green: "border-green-500/20 hover:border-green-500/40 bg-green-500/5",
      purple: "border-purple-500/20 hover:border-purple-500/40 bg-purple-500/5",
      orange: "border-orange-500/20 hover:border-orange-500/40 bg-orange-500/5",
      red: "border-red-500/20 hover:border-red-500/40 bg-red-500/5",
      yellow: "border-yellow-500/20 hover:border-yellow-500/40 bg-yellow-500/5",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  const getStatusBadge = (status: string) => {
    const statusColors = {
      Active: "bg-green-500/20 text-green-400 border-green-500/30",
      Premium: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      Enterprise: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      Beta: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    }
    return statusColors[status as keyof typeof statusColors] || statusColors.Active
  }

  const getIconClasses = (color: string) => {
    const colors = {
      cyan: "text-cyan-400",
      blue: "text-blue-400",
      green: "text-green-400",
      purple: "text-purple-400",
      orange: "text-orange-400",
      red: "text-red-400",
      yellow: "text-yellow-400",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  const renderToolCard = (tool: any, index: number) => (
    <Link key={index} href={tool.href || "#"}>
      <Card
        className={`backdrop-blur-xl transition-all duration-300 hover:scale-105 cursor-pointer group ${getColorClasses(tool.color)}`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between mb-2">
            <tool.icon className={`w-6 h-6 ${getIconClasses(tool.color)}`} />
            <div className="flex items-center space-x-2">
              {tool.isNew && <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">New</Badge>}
              <Badge className={getStatusBadge(tool.status)}>{tool.status}</Badge>
            </div>
          </div>
          <CardTitle className="text-white text-lg">{tool.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-white text-sm mb-4">{tool.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-white text-sm">{tool.usage}</span>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <Navigation />

      <main className="relative py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="flex items-center space-x-4 mb-4 lg:mb-0">
              <Avatar className="w-16 h-16 border-2 border-cyan-500/30">
                <AvatarImage src={displayUser.avatar || "/placeholder.svg"} alt={displayUser.firstName} />
                <AvatarFallback className="bg-slate-800 text-white text-lg">
                  {displayUser.firstName[0]}
                  {displayUser.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold text-white">Welcome back, {displayUser.firstName}! 👋</h1>
                <p className="text-slate-400">
                  {displayUser.plan} Plan • Member since{" "}
                  {new Date(displayUser.joinDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                  <Bell className="w-5 h-5" />
                </Button>
                {displayUser.notifications.filter((n) => !n.read).length > 0 && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-bold">
                      {displayUser.notifications.filter((n) => !n.read).length}
                    </span>
                  </div>
                )}
              </div>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                <Settings className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Portfolio Overview</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsStatsCollapsed(!isStatsCollapsed)}
                className="text-slate-400 hover:text-white p-2"
              >
                {isStatsCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </Button>
            </div>
            {!isStatsCollapsed && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <DollarSign className="w-8 h-8 text-green-400" />
                      <ArrowUpRight className="w-4 h-4 text-green-400" />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{displayUser.portfolioValue}</div>
                    <div className="text-slate-400 text-sm">Portfolio Value</div>
                  </CardContent>
                </Card>
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Percent className="w-8 h-8 text-cyan-400" />
                      <ArrowUpRight className="w-4 h-4 text-green-400" />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{displayUser.totalReturn}</div>
                    <div className="text-slate-400 text-sm">Total Return</div>
                  </CardContent>
                </Card>
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Activity className="w-8 h-8 text-blue-400" />
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                        {displayUser.activeStrategies}
                      </Badge>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{displayUser.winRate}</div>
                    <div className="text-slate-400 text-sm">Win Rate</div>
                  </CardContent>
                </Card>
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Clock className="w-8 h-8 text-purple-400" />
                      <Star className="w-4 h-4 text-yellow-400" />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">24/7</div>
                    <div className="text-slate-400 text-sm">Active Monitoring</div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Recent Activity & Top Holdings */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Activity & Holdings</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsActivityCollapsed(!isActivityCollapsed)}
                className="text-slate-400 hover:text-white p-2"
              >
                {isActivityCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </Button>
            </div>
            {!isActivityCollapsed && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Activity */}
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {displayUser.recentActivity.slice(0, 4).map((activity, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-lg">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              activity.type === "trade"
                                ? "bg-green-400"
                                : activity.type === "signal"
                                  ? "bg-cyan-400"
                                  : activity.type === "rebalance"
                                    ? "bg-blue-400"
                                    : "bg-yellow-400"
                            }`}
                          />
                          <div className="flex-1">
                            <div className="text-white text-sm font-medium">{activity.action}</div>
                            <div className="text-white text-xs">
                              {activity.asset && `${activity.asset} • `}
                              {new Date(activity.timestamp).toLocaleString()}
                            </div>
                          </div>
                          {activity.amount && (
                            <div className="text-green-400 text-sm font-medium">{activity.amount}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Top Holdings */}
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white">Top Holdings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {displayUser.topHoldings.map((holding, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center">
                              <span className="text-cyan-400 font-bold text-xs">{holding.symbol}</span>
                            </div>
                            <div>
                              <div className="text-white text-sm font-medium">{holding.symbol}</div>
                              <div className="text-white text-xs">{holding.name}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-white text-sm font-medium">{holding.value}</div>
                            <div
                              className={`text-xs ${holding.change.startsWith("+") ? "text-green-400" : "text-red-400"}`}
                            >
                              {holding.change}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Category 1: Trading Tools */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Trading Tools</h2>
                <p className="text-white">AI-powered tools for professional trading</p>
              </div>
              <Button
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent"
              >
                View All
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tradingTools.map((tool, index) => renderToolCard(tool, index))}
            </div>
          </div>

          {/* Category 2: Professional Services */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Professional Services</h2>
                <p className="text-white">Enterprise-grade investment solutions</p>
              </div>
              <Button
                variant="outline"
                className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 bg-transparent"
              >
                Upgrade Plan
                <Crown className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {professionalServices.map((tool, index) => renderToolCard(tool, index))}
            </div>
          </div>

          {/* Category 3: Crypto & Advanced Tools */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Crypto & Advanced Tools</h2>
                <p className="text-white">Next-generation crypto and portfolio management</p>
              </div>
              <Button
                variant="outline"
                className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10 bg-transparent"
              >
                Explore Beta
                <Zap className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cryptoTools.map((tool, index) => renderToolCard(tool, index))}
            </div>
          </div>

          {/* Quick Actions */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-cyan-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Zap className="w-5 h-5 mr-2 text-cyan-400" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/ai-strategy-builder">
                  <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white justify-start p-4 h-auto w-full">
                    <Brain className="w-5 h-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold">Create New Strategy</div>
                      <div className="text-xs opacity-80">Build AI-powered trading strategy</div>
                    </div>
                  </Button>
                </Link>
                <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white justify-start p-4 h-auto">
                  <Target className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <div className="font-semibold">Scan Markets</div>
                    <div className="text-xs opacity-80">Find new opportunities</div>
                  </div>
                </Button>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white justify-start p-4 h-auto">
                  <Shield className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <div className="font-semibold">Risk Analysis</div>
                    <div className="text-xs opacity-80">Review portfolio risk</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
