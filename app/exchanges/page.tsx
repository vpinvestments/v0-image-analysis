"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Shield,
  Globe,
  CreditCard,
  Users,
  Star,
  Search,
  Filter,
  ExternalLink,
  CheckCircle,
  AlertTriangle,
  Info,
} from "lucide-react"

interface Exchange {
  id: string
  name: string
  logo: string
  description: string
  regulatedBy: string[]
  countries: string[]
  tradingFee: string
  withdrawalFee: string
  securityRating: number
  insuranceCoverage: string
  supportedAssets: number
  founded: number
  website: string
  features: string[]
  pros: string[]
  cons: string[]
  verification: string
}

const exchanges: Exchange[] = [
  {
    id: "coinbase",
    name: "Coinbase",
    logo: "🔵",
    description: "Leading US-based cryptocurrency exchange with strong regulatory compliance",
    regulatedBy: ["SEC", "CFTC", "FinCEN", "NYDFS"],
    countries: ["US", "UK", "EU", "Canada", "Australia"],
    tradingFee: "0.50% - 0.60%",
    withdrawalFee: "Network fees",
    securityRating: 9,
    insuranceCoverage: "$255M FDIC",
    supportedAssets: 200,
    founded: 2012,
    website: "coinbase.com",
    features: ["FDIC Insurance", "Cold Storage", "2FA", "Institutional Services"],
    pros: ["Highly regulated", "User-friendly", "Strong security", "FDIC insured"],
    cons: ["Higher fees", "Limited advanced trading", "US-focused"],
  },
  {
    id: "kraken",
    name: "Kraken",
    logo: "🐙",
    description: "Veteran exchange known for security and advanced trading features",
    regulatedBy: ["FinCEN", "FCA", "JFSA", "BaFin"],
    countries: ["US", "EU", "UK", "Japan", "Canada"],
    tradingFee: "0.16% - 0.26%",
    withdrawalFee: "Varies by asset",
    securityRating: 9,
    insuranceCoverage: "Qualified custodian",
    supportedAssets: 190,
    founded: 2011,
    website: "kraken.com",
    features: ["Advanced Trading", "Margin Trading", "Staking", "OTC Desk"],
    pros: ["Low fees", "Advanced features", "Strong security", "Good reputation"],
    cons: ["Complex UI", "Limited customer support", "Verification delays"],
  },
  {
    id: "binance",
    name: "Binance",
    logo: "🟡",
    description: "World's largest cryptocurrency exchange by trading volume",
    regulatedBy: ["FCA", "AUSTRAC", "BSP", "Various"],
    countries: ["Global (restrictions apply)", "EU", "Australia"],
    tradingFee: "0.10% - 0.50%",
    withdrawalFee: "Varies by asset",
    securityRating: 8,
    insuranceCoverage: "SAFU Fund",
    supportedAssets: 350,
    founded: 2017,
    website: "binance.com",
    features: ["Spot Trading", "Futures", "Options", "NFT Marketplace"],
    pros: ["Lowest fees", "Most assets", "High liquidity", "Many features"],
    cons: ["Regulatory issues", "Complex platform", "Customer service"],
  },
  {
    id: "gemini",
    name: "Gemini",
    logo: "♊",
    description: "New York-based exchange founded by the Winklevoss twins",
    regulatedBy: ["NYDFS", "FinCEN"],
    countries: ["US", "UK", "EU", "Singapore"],
    tradingFee: "0.35% - 1.00%",
    withdrawalFee: "Free (10 per month)",
    securityRating: 9,
    insuranceCoverage: "FDIC + Private",
    supportedAssets: 70,
    founded: 2014,
    website: "gemini.com",
    features: ["Custody Services", "Credit Card", "Earn Program", "API"],
    pros: ["Highly regulated", "Strong security", "Free withdrawals", "Good support"],
    cons: ["Higher fees", "Limited assets", "US-focused", "Basic features"],
  },
  {
    id: "bitstamp",
    name: "Bitstamp",
    logo: "🔷",
    description: "One of the oldest European cryptocurrency exchanges",
    regulatedBy: ["EU MiCA", "FCA", "NYDFS"],
    countries: ["EU", "UK", "US", "Global"],
    tradingFee: "0.05% - 0.50%",
    withdrawalFee: "Varies by method",
    securityRating: 8,
    insuranceCoverage: "BitGo Insurance",
    supportedAssets: 85,
    founded: 2011,
    website: "bitstamp.net",
    features: ["EU Regulated", "API Trading", "Mobile App", "Institutional"],
    pros: ["EU regulated", "Long history", "Good security", "Reasonable fees"],
    cons: ["Limited assets", "Basic features", "Slow innovation", "Support issues"],
  },
  {
    id: "crypto-com",
    name: "Crypto.com",
    logo: "💎",
    description: "Singapore-based exchange with strong mobile focus and rewards",
    regulatedBy: ["MAS", "FCA", "AUSTRAC"],
    countries: ["Global", "EU", "UK", "Australia"],
    tradingFee: "0.04% - 0.40%",
    withdrawalFee: "Varies by asset",
    securityRating: 8,
    insuranceCoverage: "Ledger Vault",
    supportedAssets: 250,
    founded: 2016,
    website: "crypto.com",
    features: ["Visa Card", "DeFi Wallet", "NFT Platform", "Staking"],
    pros: ["Great mobile app", "Rewards program", "Many features", "Global reach"],
    cons: ["Complex fee structure", "Regulatory uncertainty", "Customer service"],
  },
]

export default function ExchangesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRegulation, setSelectedRegulation] = useState("")
  const [selectedCountry, setSelectedCountry] = useState("")
  const [sortBy, setSortBy] = useState("name")

  const filteredExchanges = useMemo(() => {
    const filtered = exchanges.filter((exchange) => {
      const matchesSearch =
        exchange.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exchange.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesRegulation =
        !selectedRegulation || exchange.regulatedBy.some((reg) => reg.includes(selectedRegulation))

      const matchesCountry = !selectedCountry || exchange.countries.some((country) => country.includes(selectedCountry))

      return matchesSearch && matchesRegulation && matchesCountry
    })

    // Sort exchanges
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "security":
          return b.securityRating - a.securityRating
        case "fees":
          return Number.parseFloat(a.tradingFee) - Number.parseFloat(b.tradingFee)
        case "assets":
          return b.supportedAssets - a.supportedAssets
        case "founded":
          return a.founded - b.founded
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }, [searchTerm, selectedRegulation, selectedCountry, sortBy])

  const allRegulations = Array.from(new Set(exchanges.flatMap((e) => e.regulatedBy)))
  const allCountries = Array.from(new Set(exchanges.flatMap((e) => e.countries)))

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Cryptocurrency Exchange Comparison</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Compare top regulated cryptocurrency exchanges. Find the best platform for your trading needs with
              official data on fees, security, and regulatory compliance.
            </p>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter & Search Exchanges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search exchanges..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Regulation</label>
                <select
                  value={selectedRegulation}
                  onChange={(e) => setSelectedRegulation(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">All Regulations</option>
                  {allRegulations.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Country/Region</label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">All Countries</option>
                  {allCountries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="name">Name</option>
                  <option value="security">Security Rating</option>
                  <option value="fees">Trading Fees</option>
                  <option value="assets">Supported Assets</option>
                  <option value="founded">Founded Year</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredExchanges.length} of {exchanges.length} exchanges
          </p>
        </div>

        {/* Exchange Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredExchanges.map((exchange) => (
            <Card key={exchange.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{exchange.logo}</div>
                    <div>
                      <CardTitle className="text-xl">{exchange.name}</CardTitle>
                      <p className="text-sm text-gray-600">Founded {exchange.founded}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-semibold">{exchange.securityRating}/10</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <p className="text-gray-700">{exchange.description}</p>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <CreditCard className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium">Trading Fee</span>
                    </div>
                    <p className="font-semibold">{exchange.tradingFee}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium">Assets</span>
                    </div>
                    <p className="font-semibold">{exchange.supportedAssets}+</p>
                  </div>
                </div>

                {/* Regulation Badges */}
                <div>
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-blue-600" />
                    Regulated By
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exchange.regulatedBy.map((reg) => (
                      <Badge key={reg} variant="secondary" className="bg-blue-100 text-blue-800">
                        {reg}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Countries */}
                <div>
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Globe className="h-4 w-4 text-green-600" />
                    Available In
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exchange.countries.slice(0, 4).map((country) => (
                      <Badge key={country} variant="outline">
                        {country}
                      </Badge>
                    ))}
                    {exchange.countries.length > 4 && (
                      <Badge variant="outline">+{exchange.countries.length - 4} more</Badge>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="font-medium mb-2">Key Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {exchange.features.map((feature) => (
                      <Badge key={feature} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Pros and Cons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-medium text-green-700 mb-2 flex items-center gap-1">
                      <CheckCircle className="h-4 w-4" />
                      Pros
                    </h5>
                    <ul className="text-sm space-y-1">
                      {exchange.pros.map((pro, index) => (
                        <li key={index} className="text-green-700">
                          • {pro}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-medium text-orange-700 mb-2 flex items-center gap-1">
                      <AlertTriangle className="h-4 w-4" />
                      Cons
                    </h5>
                    <ul className="text-sm space-y-1">
                      {exchange.cons.map((con, index) => (
                        <li key={index} className="text-orange-700">
                          • {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Security & Insurance */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h5 className="font-medium mb-2 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-blue-600" />
                    Security & Insurance
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="font-medium">Security Rating:</span> {exchange.securityRating}/10
                    </div>
                    <div>
                      <span className="font-medium">Insurance:</span> {exchange.insuranceCoverage}
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <Button asChild className="w-full">
                  <a
                    href={`https://${exchange.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    Visit {exchange.name}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Disclaimer */}
        <Card className="mt-12 bg-yellow-50 border-yellow-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
                <p className="text-yellow-700 text-sm">
                  This comparison is based on publicly available information and should not be considered as financial
                  advice. Cryptocurrency trading involves significant risk. Always conduct your own research and
                  consider your risk tolerance before choosing an exchange. Regulatory status and features may change
                  over time.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h2 className="text-2xl font-bold mb-4">Need Help Choosing?</h2>
          <p className="text-gray-600 mb-6">
            Our experts can help you select the right exchange for your investment strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <a href="/customer-service">Get Expert Advice</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/portfolio-calculator">Calculate Your Portfolio</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
