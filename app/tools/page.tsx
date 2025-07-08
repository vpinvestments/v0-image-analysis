import type { Metadata } from "next"
import Link from "next/link"
import { Calculator, Shield, DollarSign, Repeat, ChevronRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FluidContainer } from "@/components/fluid-container"

export const metadata: Metadata = {
  title: "Investment Tools - VP Investments",
  description:
    "Professional calculators and planning tools for cryptocurrency and traditional investments. Portfolio calculator, risk assessment, DCA planner, and crypto converter.",
}

const tools = [
  {
    name: "Portfolio Calculator",
    href: "/portfolio-calculator",
    description: "Advanced portfolio analysis and investment planning tools",
    icon: <Calculator className="h-8 w-8" />,
    gradient: "from-blue-500 to-cyan-500",
    features: [
      "Asset allocation optimization",
      "Risk-return analysis",
      "Rebalancing recommendations",
      "Performance tracking",
    ],
  },
  {
    name: "Risk Assessment",
    href: "/risk-assessment",
    description: "Comprehensive risk profiling and tolerance evaluation",
    icon: <Shield className="h-8 w-8" />,
    gradient: "from-green-500 to-emerald-500",
    features: [
      "Personal risk tolerance quiz",
      "Portfolio risk metrics",
      "Volatility analysis",
      "Risk mitigation strategies",
    ],
  },
  {
    name: "DCA Strategy Planner",
    href: "/dca-planner",
    description: "Dollar-cost averaging strategy optimization and planning",
    icon: <DollarSign className="h-8 w-8" />,
    gradient: "from-purple-500 to-pink-500",
    features: [
      "Optimal investment frequency",
      "Historical DCA performance",
      "Cost basis tracking",
      "Automated scheduling",
    ],
  },
  {
    name: "Crypto Converter",
    href: "/crypto-converter",
    description: "Real-time cryptocurrency and fiat currency conversion",
    icon: <Repeat className="h-8 w-8" />,
    gradient: "from-orange-500 to-red-500",
    features: ["Real-time exchange rates", "1000+ cryptocurrencies", "Historical price data", "Multi-currency support"],
  },
]

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-transparent">
      <FluidContainer>
        <div className="py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-8">
            <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-900 dark:text-gray-100 font-medium">Tools</span>
          </nav>

          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 text-glow">
              Investment Tools
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Professional calculators and planning tools for cryptocurrency and traditional investments
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {tools.map((tool, index) => (
              <Card
                key={tool.name}
                className="group hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-blue-500/20 transition-all duration-300 border-0 shadow-lg overflow-hidden h-full flex flex-col glass-card glow-effect"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center mb-4">
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-r ${tool.gradient} text-white mr-4 group-hover:scale-110 transition-transform duration-300 glow-effect`}
                    >
                      {tool.icon}
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-glow">
                        {tool.name}
                      </CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-gray-600 dark:text-gray-300 text-lg">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0 flex-1 flex flex-col">
                  <div className="space-y-3 mb-6 flex-1">
                    {tool.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-gray-700 dark:text-gray-300">
                        <CheckCircle className="h-4 w-4 text-green-500 dark:text-green-400 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    asChild
                    className={`w-full bg-gradient-to-r ${tool.gradient} hover:opacity-90 text-white border-0 group-hover:scale-105 transition-all duration-300 mt-auto glass-button glow-effect`}
                  >
                    <Link href={tool.href} className="flex items-center justify-center">
                      Use Tool
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Section */}
          <div className="glass-card bg-gradient-to-r from-green-500/20 to-blue-600/20 dark:from-green-500/30 dark:to-blue-600/30 rounded-2xl p-8 text-center border border-white/20 dark:border-white/10 glow-effect mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2 text-gray-900 dark:text-white text-glow">1M+</div>
                <div className="text-lg text-gray-700 dark:text-gray-300">Calculations Performed</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2 text-gray-900 dark:text-white text-glow">50K+</div>
                <div className="text-lg text-gray-700 dark:text-gray-300">Active Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2 text-gray-900 dark:text-white text-glow">99.9%</div>
                <div className="text-lg text-gray-700 dark:text-gray-300">Accuracy Rate</div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-glow">
              Ready to Optimize Your Investment Strategy?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Start using our professional tools today and make data-driven investment decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white glass-button glow-effect"
                asChild
              >
                <Link href="/register">Get Started Free</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 glass-button"
                asChild
              >
                <Link href="/dashboard">View Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
