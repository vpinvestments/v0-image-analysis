import type { Metadata } from "next"
import Link from "next/link"
import {
  TrendingUp,
  GlobeIcon,
  LineChart,
  TrendingDown,
  CalendarIcon,
  Pickaxe,
  Activity,
  BarChart3,
  ArrowRight,
  Home,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Market Data - VP Investments",
  description:
    "Comprehensive cryptocurrency market data, analysis, and insights. Track prices, analyze trends, and stay informed with VP Investments.",
}

const marketDataItems = [
  {
    name: "Today's Gem",
    href: "/todays-gem",
    description: "Daily featured cryptocurrency with detailed analysis and potential insights",
    icon: <TrendingUp className="h-8 w-8" />,
    color: "from-green-500 to-emerald-600",
    features: ["Daily picks", "Technical analysis", "Price predictions"],
  },
  {
    name: "Market Overview",
    href: "/market-overview",
    description: "Global cryptocurrency market metrics and comprehensive dashboard",
    icon: <GlobeIcon className="h-8 w-8" />,
    color: "from-blue-500 to-cyan-600",
    features: ["Global metrics", "Market cap data", "Volume analysis"],
  },
  {
    name: "Market Analysis",
    href: "/market-analysis",
    description: "Advanced technical analysis tools and market insights",
    icon: <LineChart className="h-8 w-8" />,
    color: "from-purple-500 to-violet-600",
    features: ["Technical indicators", "Chart analysis", "Market trends"],
  },
  {
    name: "Crypto ETFs",
    href: "/crypto-etfs",
    description: "Exchange-traded funds and institutional investment products",
    icon: <TrendingDown className="h-8 w-8" />,
    color: "from-orange-500 to-red-600",
    features: ["ETF tracking", "Performance data", "Fund analysis"],
  },
  {
    name: "Crypto Events",
    href: "/crypto-events",
    description: "Important cryptocurrency events calendar and market impact analysis",
    icon: <CalendarIcon className="h-8 w-8" />,
    color: "from-indigo-500 to-blue-600",
    features: ["Event calendar", "Market impact", "Upcoming releases"],
  },
  {
    name: "Crypto Mining",
    href: "/crypto-mining",
    description: "Mining profitability calculator and hardware recommendations",
    icon: <Pickaxe className="h-8 w-8" />,
    color: "from-yellow-500 to-orange-600",
    features: ["Profitability calc", "Hardware guides", "Mining pools"],
  },
  {
    name: "On-Chain Analytics",
    href: "/on-chain-analytics",
    description: "Blockchain metrics, network analysis, and on-chain data insights",
    icon: <Activity className="h-8 w-8" />,
    color: "from-teal-500 to-green-600",
    features: ["Network metrics", "Transaction data", "Whale tracking"],
  },
  {
    name: "Derivatives/Futures",
    href: "/derivatives-futures",
    description: "Futures, options, and derivatives market analytics and data",
    icon: <BarChart3 className="h-8 w-8" />,
    color: "from-pink-500 to-rose-600",
    features: ["Futures data", "Options flow", "Derivatives analytics"],
  },
]

export default function MarketDataPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <FluidContainer>
        <div className="py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
            <Link href="/" className="hover:text-blue-600 transition-colors flex items-center">
              <Home className="h-4 w-4 mr-1" />
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Market Data</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Market Data Hub</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access comprehensive cryptocurrency market data, analysis tools, and insights to make informed investment
              decisions
            </p>
          </div>

          {/* Market Data Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {marketDataItems.map((item) => (
              <Card
                key={item.name}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-md bg-white/80 backdrop-blur-sm h-full flex flex-col"
              >
                <CardHeader className="pb-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {item.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {item.name}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0 flex-1 flex flex-col">
                  <div className="space-y-2 mb-6 flex-1">
                    {item.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white group-hover:shadow-lg transition-all duration-300 mt-auto"
                  >
                    <Link href={item.href} className="flex items-center justify-center">
                      Explore
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Market Data at a Glance</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">8</div>
                <div className="text-gray-600">Data Sources</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">24/7</div>
                <div className="text-gray-600">Real-time Updates</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">1000+</div>
                <div className="text-gray-600">Cryptocurrencies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">50+</div>
                <div className="text-gray-600">Exchanges</div>
              </div>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
