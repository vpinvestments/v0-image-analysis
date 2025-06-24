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
      "Tax-loss harvesting",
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
      "Stress testing scenarios",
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
      "Market timing analysis",
    ],
  },
  {
    name: "Crypto Converter",
    href: "/crypto-converter",
    description: "Real-time cryptocurrency and fiat currency conversion",
    icon: <Repeat className="h-8 w-8" />,
    gradient: "from-orange-500 to-red-500",
    features: [
      "Real-time exchange rates",
      "1000+ cryptocurrencies",
      "Historical price data",
      "Conversion history",
      "Multi-currency support",
    ],
  },
]

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <FluidContainer>
        <div className="py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-900 font-medium">Tools</span>
          </nav>

          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Investment{" "}
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Tools</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional calculators and planning tools to optimize your investment strategy and make informed
              financial decisions.
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {tools.map((tool, index) => (
              <Card
                key={tool.name}
                className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center mb-4">
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-r ${tool.gradient} text-white mr-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {tool.icon}
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {tool.name}
                      </CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-gray-600 text-lg">{tool.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3 mb-6">
                    {tool.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    asChild
                    className={`w-full bg-gradient-to-r ${tool.gradient} hover:opacity-90 text-white border-0 group-hover:scale-105 transition-all duration-300`}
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
          <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-8 text-center text-white mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">1M+</div>
                <div className="text-lg opacity-90">Calculations Performed</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50K+</div>
                <div className="text-lg opacity-90">Active Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">99.9%</div>
                <div className="text-lg opacity-90">Accuracy Rate</div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Optimize Your Investment Strategy?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Start using our professional tools today and make data-driven investment decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white"
                asChild
              >
                <Link href="/register">Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50" asChild>
                <Link href="/dashboard">View Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
