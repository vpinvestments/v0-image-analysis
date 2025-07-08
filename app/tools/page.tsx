import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import {
  BarChart3,
  Brain,
  Calculator,
  TrendingUp,
  Target,
  Zap,
  Shield,
  Activity,
  Cpu,
  Gauge,
  LineChart,
  PieChart,
} from "lucide-react"
import Link from "next/link"

export default function ToolsPage() {
  const tools = [
    {
      icon: Brain,
      title: "AI Strategy Builder",
      description: "Create custom trading strategies using machine learning algorithms and backtesting.",
      features: ["Neural Networks", "Pattern Recognition", "Risk Assessment"],
      badge: "AI-Powered",
      color: "cyan",
    },
    {
      icon: BarChart3,
      title: "Advanced Charting",
      description: "Professional-grade charting with 200+ technical indicators and drawing tools.",
      features: ["Real-time Data", "Custom Indicators", "Multi-timeframe"],
      badge: "Pro",
      color: "blue",
    },
    {
      icon: Calculator,
      title: "Portfolio Optimizer",
      description: "Optimize your portfolio allocation using modern portfolio theory and AI insights.",
      features: ["Risk Analysis", "Correlation Matrix", "Rebalancing"],
      badge: "Optimization",
      color: "green",
    },
    {
      icon: Target,
      title: "Market Scanner",
      description: "Scan thousands of instruments for trading opportunities based on your criteria.",
      features: ["Custom Filters", "Real-time Alerts", "Watchlists"],
      badge: "Scanner",
      color: "purple",
    },
    {
      icon: TrendingUp,
      title: "Trend Analyzer",
      description: "Identify market trends and momentum using advanced statistical analysis.",
      features: ["Trend Detection", "Momentum Indicators", "Reversal Signals"],
      badge: "Analytics",
      color: "orange",
    },
    {
      icon: Shield,
      title: "Risk Manager",
      description: "Comprehensive risk management tools to protect your capital and optimize returns.",
      features: ["Position Sizing", "Stop Loss", "Risk Metrics"],
      badge: "Risk Control",
      color: "red",
    },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      cyan: "border-cyan-500/20 hover:border-cyan-500/40",
      blue: "border-blue-500/20 hover:border-blue-500/40",
      green: "border-green-500/20 hover:border-green-500/40",
      purple: "border-purple-500/20 hover:border-purple-500/40",
      orange: "border-orange-500/20 hover:border-orange-500/40",
      red: "border-red-500/20 hover:border-red-500/40",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  const getBadgeClasses = (color: string) => {
    const colors = {
      cyan: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
      blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      green: "bg-green-500/20 text-green-400 border-green-500/30",
      purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      orange: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      red: "bg-red-500/20 text-red-400 border-red-500/30",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  const getIconClasses = (color: string) => {
    const colors = {
      cyan: "text-cyan-400",
      blue: "text-blue-400",
      green: "text-green-400",
      purple: "text-purple-400",
      orange: "text-orange-400",
      red: "text-red-400",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <Navigation />

      <main className="relative py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Trading Tools</h1>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Professional-grade tools powered by artificial intelligence and quantum computing
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardContent className="p-6 text-center">
                  <Cpu className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">200+</div>
                  <div className="text-slate-400 text-sm">Technical Indicators</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardContent className="p-6 text-center">
                  <Activity className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">0.003s</div>
                  <div className="text-slate-400 text-sm">Execution Speed</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardContent className="p-6 text-center">
                  <Gauge className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">94.7%</div>
                  <div className="text-slate-400 text-sm">Accuracy Rate</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardContent className="p-6 text-center">
                  <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">24/7</div>
                  <div className="text-slate-400 text-sm">Market Monitoring</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {tools.map((tool, index) => (
              <Card
                key={index}
                className={`bg-slate-900/50 backdrop-blur-xl transition-all duration-300 hover:scale-105 ${getColorClasses(tool.color)}`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <tool.icon className={`w-8 h-8 ${getIconClasses(tool.color)}`} />
                    <Badge className={getBadgeClasses(tool.color)}>{tool.badge}</Badge>
                  </div>
                  <CardTitle className="text-white text-xl">{tool.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 mb-6">{tool.description}</p>
                  <div className="space-y-2 mb-6">
                    {tool.features.map((feature, i) => (
                      <div key={i} className="flex items-center text-sm text-slate-400">
                        <div
                          className={`w-2 h-2 rounded-full mr-3 ${getIconClasses(tool.color).replace("text-", "bg-")}`}
                        />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 text-white">
                    <Link href="/register" className="flex items-center justify-center w-full">
                      Try Free
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Featured Tool Demo */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-cyan-500/20">
            <CardHeader>
              <CardTitle className="text-white text-2xl flex items-center">
                <LineChart className="w-6 h-6 mr-3 text-cyan-400" />
                Live Trading Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="bg-slate-800/50 rounded-lg p-6 h-64 flex items-center justify-center">
                    <div className="text-center">
                      <PieChart className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                      <p className="text-slate-300">Interactive Chart Component</p>
                      <p className="text-slate-500 text-sm">Real-time market data visualization</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <Card className="bg-slate-800/30 border-slate-700/50">
                    <CardContent className="p-4">
                      <h4 className="text-white font-semibold mb-2">Active Positions</h4>
                      <div className="text-2xl font-bold text-green-400">+$12,847</div>
                      <div className="text-sm text-slate-400">+2.34% today</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-slate-800/30 border-slate-700/50">
                    <CardContent className="p-4">
                      <h4 className="text-white font-semibold mb-2">Win Rate</h4>
                      <div className="text-2xl font-bold text-cyan-400">87.3%</div>
                      <div className="text-sm text-slate-400">Last 30 days</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-slate-800/30 border-slate-700/50">
                    <CardContent className="p-4">
                      <h4 className="text-white font-semibold mb-2">Risk Score</h4>
                      <div className="text-2xl font-bold text-yellow-400">Medium</div>
                      <div className="text-sm text-slate-400">Optimized</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
