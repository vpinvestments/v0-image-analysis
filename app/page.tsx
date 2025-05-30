import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Shield,
  TrendingUp,
  Globe,
  Coins,
  LineChart,
  Vault,
  Zap,
  Building2,
  Newspaper,
  CreditCard,
  HelpCircle,
  Users,
  Award,
  Target,
  Clock,
} from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Main Content - No Hero */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <Badge variant="outline" className="px-4 py-2 text-sm font-medium">
                  Professional Cryptocurrency Intelligence Platform
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
                Complete Cryptocurrency Resource Hub
              </h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
                Access comprehensive market data, professional analysis tools, investment calculators, and expert
                insights. Make informed cryptocurrency decisions with our suite of professional-grade resources.
              </p>

              {/* Key Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">20+</div>
                  <div className="text-sm text-gray-600">Analysis Tools</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">50+</div>
                  <div className="text-sm text-gray-600">Crypto Rankings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">10+</div>
                  <div className="text-sm text-gray-600">ETF Insights</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">20+</div>
                  <div className="text-sm text-gray-600">Crypto Cards</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                  <Link href="/todays-gem">
                    View Today's Analysis <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/portfolio-calculator">Try Portfolio Calculator</Link>
                </Button>
              </div>
            </div>

            {/* Main Services Categories */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Comprehensive Cryptocurrency Resources
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Market Data */}
                <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                      </div>
                      <CardTitle className="text-lg">Market Data</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardDescription className="text-sm">
                      Real-time cryptocurrency market information and analysis
                    </CardDescription>
                    <div className="space-y-2">
                      <Link
                        href="/todays-gem"
                        className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Today's Gem Analysis
                      </Link>
                      <Link
                        href="/crypto-rankings"
                        className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Coins className="h-4 w-4 mr-2" />
                        Top 50 Crypto Rankings
                      </Link>
                      <Link
                        href="/market-analysis"
                        className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <LineChart className="h-4 w-4 mr-2" />
                        Technical Analysis
                      </Link>
                      <Link
                        href="/crypto-etfs"
                        className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Globe className="h-4 w-4 mr-2" />
                        Crypto ETFs & Funds
                      </Link>
                    </div>
                  </CardContent>
                </Card>

                {/* Investment Tools */}
                <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-green-500">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Calculator className="h-6 w-6 text-green-600" />
                      </div>
                      <CardTitle className="text-lg">Investment Tools</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardDescription className="text-sm">Professional calculators and planning tools</CardDescription>
                    <div className="space-y-2">
                      <Link
                        href="/portfolio-calculator"
                        className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors"
                      >
                        <Calculator className="h-4 w-4 mr-2" />
                        Portfolio Calculator
                      </Link>
                      <Link
                        href="/risk-assessment"
                        className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors"
                      >
                        <Shield className="h-4 w-4 mr-2" />
                        Risk Assessment
                      </Link>
                      <Link
                        href="/dca-planner"
                        className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors"
                      >
                        <Target className="h-4 w-4 mr-2" />
                        DCA Strategy Planner
                      </Link>
                      <Link
                        href="/retirement-planning"
                        className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors"
                      >
                        <Clock className="h-4 w-4 mr-2" />
                        Retirement Planning
                      </Link>
                    </div>
                  </CardContent>
                </Card>

                {/* Professional Services */}
                <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-purple-500">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Vault className="h-6 w-6 text-purple-600" />
                      </div>
                      <CardTitle className="text-lg">Premium Services</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardDescription className="text-sm">
                      Advanced trading and portfolio management solutions
                    </CardDescription>
                    <div className="space-y-2">
                      <Link
                        href="/vp-vault"
                        className="flex items-center text-sm text-gray-600 hover:text-purple-600 transition-colors"
                      >
                        <Vault className="h-4 w-4 mr-2" />
                        VP Vault Storage
                      </Link>
                      <Link
                        href="/vp-crypto-control"
                        className="flex items-center text-sm text-gray-600 hover:text-purple-600 transition-colors"
                      >
                        <Zap className="h-4 w-4 mr-2" />
                        VP Crypto Control
                      </Link>
                      <Link
                        href="/exchanges"
                        className="flex items-center text-sm text-gray-600 hover:text-purple-600 transition-colors"
                      >
                        <Building2 className="h-4 w-4 mr-2" />
                        Exchange Comparison
                      </Link>
                      <a
                        href="https://cryptosignals.ro/register"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-sm text-gray-600 hover:text-purple-600 transition-colors"
                      >
                        <Award className="h-4 w-4 mr-2" />
                        Trading Signals
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Resources & Education */}
                <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-orange-500">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <Newspaper className="h-6 w-6 text-orange-600" />
                      </div>
                      <CardTitle className="text-lg">Resources</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardDescription className="text-sm">Educational content and practical resources</CardDescription>
                    <div className="space-y-2">
                      <Link
                        href="/crypto-news"
                        className="flex items-center text-sm text-gray-600 hover:text-orange-600 transition-colors"
                      >
                        <Newspaper className="h-4 w-4 mr-2" />
                        Latest Crypto News
                      </Link>
                      <Link
                        href="/crypto-cards"
                        className="flex items-center text-sm text-gray-600 hover:text-orange-600 transition-colors"
                      >
                        <CreditCard className="h-4 w-4 mr-2" />
                        Crypto Cards Guide
                      </Link>
                      <Link
                        href="/planning-advice"
                        className="flex items-center text-sm text-gray-600 hover:text-orange-600 transition-colors"
                      >
                        <HelpCircle className="h-4 w-4 mr-2" />
                        Investment Guidance
                      </Link>
                      <Link
                        href="/customer-service"
                        className="flex items-center text-sm text-gray-600 hover:text-orange-600 transition-colors"
                      >
                        <Users className="h-4 w-4 mr-2" />
                        Expert Support
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Featured Tools Section */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Most Popular Tools</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                      <TrendingUp className="h-8 w-8 text-blue-600" />
                    </div>
                    <CardTitle>Today's Gem</CardTitle>
                    <CardDescription>
                      Daily cryptocurrency analysis with expert insights and market predictions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full">
                      <Link href="/todays-gem">View Analysis</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                      <Calculator className="h-8 w-8 text-green-600" />
                    </div>
                    <CardTitle>Portfolio Calculator</CardTitle>
                    <CardDescription>
                      Calculate potential returns and optimize your cryptocurrency investment strategy
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full">
                      <Link href="/portfolio-calculator">Start Calculating</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                      <Coins className="h-8 w-8 text-purple-600" />
                    </div>
                    <CardTitle>Crypto Rankings</CardTitle>
                    <CardDescription>
                      Real-time rankings of top 50 cryptocurrencies with detailed market data
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full">
                      <Link href="/crypto-rankings">View Rankings</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Why Choose Our Platform */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Choose VP Investments Platform</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <BarChart3 className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Comprehensive Data</h3>
                  <p className="text-gray-600">
                    Access real-time market data, technical analysis, and comprehensive cryptocurrency information all
                    in one place.
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <Calculator className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Professional Tools</h3>
                  <p className="text-gray-600">
                    Utilize advanced calculators, risk assessment tools, and portfolio planners designed for serious
                    investors.
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                    <Shield className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Expert Insights</h3>
                  <p className="text-gray-600">
                    Benefit from professional analysis, daily market insights, and expert guidance from experienced
                    traders.
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-center">
              <div className="max-w-3xl mx-auto space-y-6">
                <h2 className="text-2xl font-bold text-white">Ready to Enhance Your Cryptocurrency Knowledge?</h2>
                <p className="text-lg text-blue-100">
                  Join thousands of investors who rely on our platform for comprehensive cryptocurrency analysis and
                  professional investment tools.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/todays-gem">Start with Today's Analysis</Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent text-white border-white hover:bg-blue-600"
                    asChild
                  >
                    <Link href="/portfolio-calculator">Try Our Calculator</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
