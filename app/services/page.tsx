import type { Metadata } from "next"
import Link from "next/link"
import { Vault, Zap, PiggyBank, ChevronRight, Shield, Users, CheckCircle, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FluidContainer } from "@/components/fluid-container"

export const metadata: Metadata = {
  title: "Premium Services - VP Investments",
  description:
    "Advanced trading and portfolio management solutions. VP Vault secure storage, VP Crypto Control trading platform, and retirement planning services.",
}

const services = [
  {
    name: "VP Vault",
    href: "/vp-vault",
    description: "Enterprise-grade secure cryptocurrency storage and custody solutions",
    icon: <Vault className="h-8 w-8" />,
    gradient: "from-blue-600 to-purple-600",
    badge: "Most Popular",
    features: [
      "Multi-signature security",
      "Cold storage solutions",
      "Insurance coverage up to $100M",
      "24/7 monitoring & alerts",
    ],
  },
  {
    name: "VP Crypto Control",
    href: "/vp-crypto-control",
    description: "Professional trading platform with advanced tools and analytics",
    icon: <Zap className="h-8 w-8" />,
    gradient: "from-green-500 to-teal-500",
    badge: "Pro Traders",
    features: ["Advanced charting tools", "Algorithmic trading bots", "Real-time market data", "Portfolio management"],
  },
  {
    name: "Retirement Planning",
    href: "/retirement-planning",
    description: "Long-term wealth building and retirement planning with crypto assets",
    icon: <PiggyBank className="h-8 w-8" />,
    gradient: "from-orange-500 to-red-500",
    badge: "Long-term",
    features: [
      "Crypto retirement accounts",
      "Tax-advantaged strategies",
      "Long-term projections",
      "Asset allocation guidance",
    ],
  },
]

export default function ServicesPage() {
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
            <span className="text-gray-900 dark:text-gray-100 font-medium">Services</span>
          </nav>

          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 text-glow">
              Premium Services
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Advanced trading and portfolio management solutions designed for professional investors and institutions.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <Card
                key={service.name}
                className="glass-card group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden relative h-full flex flex-col glow-effect"
              >
                {service.badge && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className={`bg-gradient-to-r ${service.gradient} text-white border-0`}>
                      {service.badge}
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <div className="flex items-center mb-4">
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-r ${service.gradient} text-white mr-4 group-hover:scale-110 transition-transform duration-300 glow-effect`}
                    >
                      {service.icon}
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {service.name}
                      </CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-gray-600 dark:text-gray-300 text-lg">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0 flex-1 flex flex-col">
                  <div className="space-y-3 mb-6 flex-1">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-gray-700 dark:text-gray-300">
                        <CheckCircle className="h-4 w-4 text-green-500 dark:text-green-400 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    asChild
                    className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white border-0 group-hover:scale-105 transition-all duration-300 mt-auto glow-effect`}
                  >
                    <Link href={service.href} className="flex items-center justify-center">
                      Learn More
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Section */}
          <div className="glass-card bg-gradient-to-r from-purple-500/20 to-blue-600/20 dark:from-purple-500/30 dark:to-blue-600/30 rounded-2xl p-8 text-center text-gray-900 dark:text-white mb-8 glow-effect">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2 text-glow">€2.5B+</div>
                <div className="text-lg opacity-90">Assets Under Management</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2 text-glow">10K+</div>
                <div className="text-lg opacity-90">Premium Clients</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2 text-glow">99.9%</div>
                <div className="text-lg opacity-90">Uptime Guarantee</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2 text-glow">24/7</div>
                <div className="text-lg opacity-90">Premium Support</div>
              </div>
            </div>
          </div>

          {/* Features Comparison */}
          <div className="glass-card rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8 text-glow">
              Why Choose VP Premium Services?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 glow-effect">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Bank-Grade Security</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Multi-layer security with insurance coverage and regulatory compliance.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 glow-effect">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Advanced Analytics</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Professional-grade tools and real-time market data for informed decisions.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 glow-effect">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Expert Support</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Dedicated account managers and 24/7 premium customer support.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-glow">
              Ready to Upgrade Your Investment Experience?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of professional investors who trust VP Investments for their premium services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white glow-effect"
                asChild
              >
                <Link href="/dashboard/vp-vault-subscription">Start Premium Trial</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass-button border-purple-600 dark:border-purple-400 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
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
