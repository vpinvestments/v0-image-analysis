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
      "Institutional-grade custody",
      "Regulatory compliance",
    ],
  },
  {
    name: "VP Crypto Control",
    href: "/vp-crypto-control",
    description: "Professional trading platform with advanced tools and analytics",
    icon: <Zap className="h-8 w-8" />,
    gradient: "from-green-500 to-teal-500",
    badge: "Pro Traders",
    features: [
      "Advanced charting tools",
      "Algorithmic trading bots",
      "Real-time market data",
      "Portfolio management",
      "Risk management tools",
      "API integration",
    ],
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
      "Estate planning support",
      "Regular portfolio reviews",
    ],
  },
]

export default function ServicesPage() {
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
            <span className="text-gray-900 font-medium">Services</span>
          </nav>

          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Premium{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced trading and portfolio management solutions designed for serious investors and institutions.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <Card
                key={service.name}
                className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden relative"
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
                      className={`p-3 rounded-lg bg-gradient-to-r ${service.gradient} text-white mr-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {service.icon}
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                        {service.name}
                      </CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-gray-600 text-lg">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    asChild
                    className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white border-0 group-hover:scale-105 transition-all duration-300`}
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
          <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl p-8 text-center text-white mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">€2.5B+</div>
                <div className="text-lg opacity-90">Assets Under Management</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">10K+</div>
                <div className="text-lg opacity-90">Premium Clients</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">99.9%</div>
                <div className="text-lg opacity-90">Uptime Guarantee</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-lg opacity-90">Premium Support</div>
              </div>
            </div>
          </div>

          {/* Features Comparison */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Why Choose VP Premium Services?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Bank-Grade Security</h3>
                <p className="text-gray-600">Multi-layer security with insurance coverage and regulatory compliance.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced Analytics</h3>
                <p className="text-gray-600">
                  Professional-grade tools and real-time market data for informed decisions.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Support</h3>
                <p className="text-gray-600">Dedicated account managers and 24/7 premium customer support.</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Upgrade Your Investment Experience?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of professional investors who trust VP Investments for their premium services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                asChild
              >
                <Link href="/dashboard/vp-vault-subscription">Start Premium Trial</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-purple-600 text-purple-600 hover:bg-purple-50"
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
