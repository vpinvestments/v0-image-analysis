"use client"

import { useState, useMemo } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { CreditCard, Search, TrendingUp, Users, Globe, Calculator, HelpCircle, ExternalLink } from "lucide-react"
import Link from "next/link"

type CryptoCard = {
  id: string
  name: string
  issuer: string
  network: "Visa" | "Mastercard"
  type: "Debit" | "Credit"
  rewardsRate: string
  rewardsType: string
  annualFee: number
  foreignTransactionFee: number
  atmFee: string
  features: string[]
  availability: string[]
  requirements: string
  supportedCrypto: string[]
  maxRewards: string
  tier?: string
  websiteUrl: string
}

const cryptoCards: CryptoCard[] = [
  {
    id: "coinbase-card",
    name: "Coinbase Card",
    issuer: "Coinbase",
    network: "Visa",
    type: "Debit",
    rewardsRate: "4%",
    rewardsType: "Crypto Rewards",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "$2.50",
    features: ["No annual fee", "4% back in crypto", "Real-time rewards", "Apple/Google Pay"],
    availability: ["US", "UK", "EU"],
    requirements: "Coinbase account required",
    supportedCrypto: ["BTC", "ETH", "LTC", "BCH", "BAT", "REP", "ZRX", "ALGO"],
    maxRewards: "No limit",
    websiteUrl: "https://www.coinbase.com/card",
  },
  {
    id: "crypto-com-visa",
    name: "Crypto.com Visa Card",
    issuer: "Crypto.com",
    network: "Visa",
    type: "Debit",
    rewardsRate: "1-8%",
    rewardsType: "CRO Cashback",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "Free up to $800/month",
    features: ["Netflix rebate", "Spotify rebate", "Airport lounge access", "Free ATM withdrawals"],
    availability: ["Global", "40+ countries"],
    requirements: "CRO staking required for higher tiers",
    supportedCrypto: ["CRO", "BTC", "ETH", "LTC", "XRP"],
    maxRewards: "Unlimited",
    tier: "Ruby/Jade/Icy/Obsidian",
    websiteUrl: "https://crypto.com/cards",
  },
  {
    id: "binance-card",
    name: "Binance Card",
    issuer: "Binance",
    network: "Visa",
    type: "Debit",
    rewardsRate: "0.1-8%",
    rewardsType: "BNB Cashback",
    annualFee: 0,
    foreignTransactionFee: 0.9,
    atmFee: "$1.50",
    features: ["Real-time conversion", "Global acceptance", "Mobile app control", "Instant notifications"],
    availability: ["EU", "UK", "Asia-Pacific"],
    requirements: "Binance account and KYC verification",
    supportedCrypto: ["BNB", "BTC", "ETH", "BUSD", "USDT"],
    maxRewards: "No monthly cap",
    websiteUrl: "https://www.binance.com/en/cards",
  },
  {
    id: "blockfi-visa",
    name: "BlockFi Rewards Visa",
    issuer: "BlockFi",
    network: "Visa",
    type: "Credit",
    rewardsRate: "1.5%",
    rewardsType: "Bitcoin Rewards",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "N/A (Credit Card)",
    features: ["No annual fee", "Bitcoin rewards", "No foreign transaction fees", "Standard credit benefits"],
    availability: ["US only"],
    requirements: "Good credit score required",
    supportedCrypto: ["BTC"],
    maxRewards: "Unlimited Bitcoin rewards",
    websiteUrl: "https://blockfi.com/credit-card",
  },
  {
    id: "gemini-credit",
    name: "Gemini Credit Card",
    issuer: "Gemini",
    network: "Mastercard",
    type: "Credit",
    rewardsRate: "1-3%",
    rewardsType: "Crypto Rewards",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "N/A (Credit Card)",
    features: ["Up to 3% back", "Real-time rewards", "No annual fee", "Security features"],
    availability: ["US only"],
    requirements: "Gemini account and good credit",
    supportedCrypto: ["BTC", "ETH", "LTC", "BCH", "LINK", "BAT"],
    maxRewards: "No earning caps",
    websiteUrl: "https://www.gemini.com/credit-card",
  },
  {
    id: "nexo-card",
    name: "Nexo Card",
    issuer: "Nexo",
    network: "Mastercard",
    type: "Debit",
    rewardsRate: "0.5-2%",
    rewardsType: "NEXO Cashback",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "Free up to $1000/month",
    features: ["No fees", "Instant settlement", "Perfect interbank exchange rates", "Global acceptance"],
    availability: ["EU", "UK", "40+ countries"],
    requirements: "Nexo account required",
    supportedCrypto: ["NEXO", "BTC", "ETH", "USDC", "USDT"],
    maxRewards: "Unlimited cashback",
    websiteUrl: "https://nexo.io/nexo-card",
  },
  {
    id: "wirex-card",
    name: "Wirex Card",
    issuer: "Wirex",
    network: "Visa",
    type: "Debit",
    rewardsRate: "0.5-8%",
    rewardsType: "WXT Rewards",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "$2.50 after free allowance",
    features: ["Multi-currency", "Cryptoback rewards", "OTT rewards", "Savings accounts"],
    availability: ["EU", "UK", "Asia", "US"],
    requirements: "Wirex account and verification",
    supportedCrypto: ["WXT", "BTC", "ETH", "LTC", "XRP", "WAVES"],
    maxRewards: "Up to 8% cryptoback",
    websiteUrl: "https://wirexapp.com/card",
  },
  {
    id: "bitpay-card",
    name: "BitPay Card",
    issuer: "BitPay",
    network: "Mastercard",
    type: "Debit",
    rewardsRate: "0%",
    rewardsType: "No Rewards",
    annualFee: 9.95,
    foreignTransactionFee: 3,
    atmFee: "$2.50",
    features: ["Convert crypto to USD", "Load from wallet", "Direct deposit", "Bill pay"],
    availability: ["US only"],
    requirements: "BitPay wallet required",
    supportedCrypto: ["BTC", "BCH", "ETH", "LTC", "DOGE", "SHIB"],
    maxRewards: "N/A",
    websiteUrl: "https://bitpay.com/card/",
  },
  {
    id: "uphold-card",
    name: "Uphold Card",
    issuer: "Uphold",
    network: "Mastercard",
    type: "Debit",
    rewardsRate: "0%",
    rewardsType: "No Rewards",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "$2.50",
    features: ["Anything-to-anything", "Real-time conversion", "No foreign fees", "Instant funding"],
    availability: ["US", "EU", "UK"],
    requirements: "Uphold account required",
    supportedCrypto: ["BTC", "ETH", "LTC", "XRP", "BAT", "LINK"],
    maxRewards: "N/A",
    websiteUrl: "https://uphold.com/en/debit-card",
  },
  {
    id: "revolut-card",
    name: "Revolut Card",
    issuer: "Revolut",
    network: "Mastercard",
    type: "Debit",
    rewardsRate: "0.5-1%",
    rewardsType: "Cashback",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "Free up to £200/month",
    features: ["Commission-free crypto", "Budgeting tools", "Instant notifications", "Global transfers"],
    availability: ["EU", "UK", "US", "Australia"],
    requirements: "Revolut account required",
    supportedCrypto: ["BTC", "ETH", "LTC", "XRP", "BCH", "ADA"],
    maxRewards: "Monthly cashback limits apply",
    websiteUrl: "https://www.revolut.com/crypto",
  },
  // Additional 10 cards
  {
    id: "plutus-card",
    name: "Plutus Card",
    issuer: "Plutus",
    network: "Visa",
    type: "Debit",
    rewardsRate: "3-8%",
    rewardsType: "PLU Rewards",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "£1.00",
    features: ["Perks system", "Subscription tiers", "DEX integration", "No staking required"],
    availability: ["EU", "UK"],
    requirements: "Plutus account and KYC verification",
    supportedCrypto: ["PLU", "ETH"],
    maxRewards: "Up to 8% in PLU tokens",
    tier: "Starter/Everyday/Premium",
    websiteUrl: "https://plutus.it/",
  },
  {
    id: "swipe-card",
    name: "Swipe Card",
    issuer: "Swipe",
    network: "Visa",
    type: "Debit",
    rewardsRate: "1-4%",
    rewardsType: "SXP Cashback",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "Free up to $500/month",
    features: ["Tiered rewards", "Metal cards", "Rebates on services", "Lounge access"],
    availability: ["EU", "UK", "Asia"],
    requirements: "SXP staking for higher tiers",
    supportedCrypto: ["SXP", "BTC", "ETH", "BNB", "USDT"],
    maxRewards: "Up to 4% cashback",
    tier: "Saffron/Ruby/Sky/Slate",
    websiteUrl: "https://swipe.io/",
  },
  {
    id: "monolith-card",
    name: "Monolith Card",
    issuer: "Monolith",
    network: "Visa",
    type: "Debit",
    rewardsRate: "1-2%",
    rewardsType: "TKN Rewards",
    annualFee: 0,
    foreignTransactionFee: 1.75,
    atmFee: "£1.75",
    features: ["Non-custodial wallet", "DeFi integration", "Ethereum-based", "Self-custody"],
    availability: ["EU", "UK"],
    requirements: "TKN staking for rewards",
    supportedCrypto: ["ETH", "DAI", "USDC", "TKN", "MKR"],
    maxRewards: "Up to 2% in TKN",
    websiteUrl: "https://monolith.xyz/",
  },
  {
    id: "eidoo-card",
    name: "Eidoo Card",
    issuer: "Eidoo",
    network: "Visa",
    type: "Debit",
    rewardsRate: "0.5-10%",
    rewardsType: "EDO/PNT Cashback",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "€1.50",
    features: ["DeFi integration", "Staking rewards", "Tiered system", "Wallet integration"],
    availability: ["EU", "UK"],
    requirements: "PNT staking for higher tiers",
    supportedCrypto: ["BTC", "ETH", "EDO", "PNT", "USDT", "DAI"],
    maxRewards: "Up to 10% with VIP tier",
    tier: "Basic/VIP/Black",
    websiteUrl: "https://eidoo.io/eidoo-card",
  },
  {
    id: "crypterium-card",
    name: "Crypterium Card",
    issuer: "Crypterium",
    network: "Visa",
    type: "Debit",
    rewardsRate: "0%",
    rewardsType: "No Rewards",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "€2.50",
    features: ["Global shipping", "Instant crypto exchange", "Mobile app", "Virtual cards"],
    availability: ["Global", "175+ countries"],
    requirements: "Crypterium account and verification",
    supportedCrypto: ["BTC", "ETH", "LTC", "USDT", "CRPT"],
    maxRewards: "N/A",
    websiteUrl: "https://crypterium.com/cards",
  },
  {
    id: "trastra-card",
    name: "Trastra Card",
    issuer: "Trastra",
    network: "Visa",
    type: "Debit",
    rewardsRate: "0%",
    rewardsType: "No Rewards",
    annualFee: 9.95,
    foreignTransactionFee: 1.5,
    atmFee: "€2.25",
    features: ["IBAN accounts", "Crypto exchange", "Mobile app", "Secure storage"],
    availability: ["EU"],
    requirements: "Trastra account and verification",
    supportedCrypto: ["BTC", "ETH", "LTC", "BCH", "XRP"],
    maxRewards: "N/A",
    websiteUrl: "https://trastra.com/",
  },
  {
    id: "advcash-card",
    name: "AdvCash Card",
    issuer: "AdvCash",
    network: "Mastercard",
    type: "Debit",
    rewardsRate: "0%",
    rewardsType: "No Rewards",
    annualFee: 9.99,
    foreignTransactionFee: 2,
    atmFee: "$3.00",
    features: ["Multiple currencies", "Global acceptance", "Prepaid option", "Business accounts"],
    availability: ["Global", "200+ countries"],
    requirements: "AdvCash account and verification",
    supportedCrypto: ["BTC", "ETH", "LTC", "BCH", "USDT"],
    maxRewards: "N/A",
    websiteUrl: "https://advcash.com/en/cards",
  },
  {
    id: "paycent-card",
    name: "Paycent Card",
    issuer: "Paycent",
    network: "Mastercard",
    type: "Debit",
    rewardsRate: "0.1-1%",
    rewardsType: "PYN Cashback",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "$3.50",
    features: ["Hybrid wallet", "Multiple card tiers", "Global acceptance", "Instant conversion"],
    availability: ["Asia", "EU", "UK"],
    requirements: "Paycent account and verification",
    supportedCrypto: ["BTC", "ETH", "LTC", "BNB", "PYN"],
    maxRewards: "Up to 1% in PYN tokens",
    tier: "Ruby/Sapphire/Solitaire",
    websiteUrl: "https://paycent.com/",
  },
  {
    id: "cryptopay-card",
    name: "Cryptopay Card",
    issuer: "Cryptopay",
    network: "Visa",
    type: "Debit",
    rewardsRate: "0%",
    rewardsType: "No Rewards",
    annualFee: 15,
    foreignTransactionFee: 3,
    atmFee: "$2.50",
    features: ["Instant loading", "Multiple currencies", "Mobile app", "Virtual cards"],
    availability: ["EU", "UK"],
    requirements: "Cryptopay account and verification",
    supportedCrypto: ["BTC", "ETH", "LTC", "XRP"],
    maxRewards: "N/A",
    websiteUrl: "https://cryptopay.me/bitcoin-debit-card",
  },
  {
    id: "nuri-card",
    name: "Nuri Card",
    issuer: "Nuri (formerly Bitwala)",
    network: "Visa",
    type: "Debit",
    rewardsRate: "0%",
    rewardsType: "No Rewards",
    annualFee: 0,
    foreignTransactionFee: 0,
    atmFee: "Free up to €200/month",
    features: ["German bank account", "Bitcoin interest account", "Trading platform", "Mobile app"],
    availability: ["EU"],
    requirements: "EU residency and verification",
    supportedCrypto: ["BTC", "ETH"],
    maxRewards: "N/A",
    websiteUrl: "https://nuri.com/",
  },
]

export default function CryptoCardsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("rewardsRate")
  const [filterType, setFilterType] = useState("all")
  const [filterNetwork, setFilterNetwork] = useState("all")
  const [filterFee, setFilterFee] = useState("all")

  const filteredAndSortedCards = useMemo(() => {
    const filtered = cryptoCards.filter((card) => {
      const matchesSearch =
        card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.issuer.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesType = filterType === "all" || card.type.toLowerCase() === filterType
      const matchesNetwork = filterNetwork === "all" || card.network.toLowerCase() === filterNetwork
      const matchesFee =
        filterFee === "all" ||
        (filterFee === "no-annual" && card.annualFee === 0) ||
        (filterFee === "no-foreign" && card.foreignTransactionFee === 0)

      return matchesSearch && matchesType && matchesNetwork && matchesFee
    })

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "rewardsRate":
          const aRate = Number.parseFloat(a.rewardsRate.replace(/[^0-9.]/g, "")) || 0
          const bRate = Number.parseFloat(b.rewardsRate.replace(/[^0-9.]/g, "")) || 0
          return bRate - aRate
        case "annualFee":
          return a.annualFee - b.annualFee
        case "name":
          return a.name.localeCompare(b.name)
        case "issuer":
          return a.issuer.localeCompare(b.issuer)
        case "network":
          return a.network.localeCompare(b.network)
        default:
          return 0
      }
    })

    return filtered
  }, [searchTerm, sortBy, filterType, filterNetwork, filterFee])

  const stats = [
    {
      icon: <CreditCard className="h-8 w-8 text-blue-600" />,
      value: "20",
      label: "Top Crypto Cards",
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      value: "10%",
      label: "Max Rewards Rate",
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      value: "50M+",
      label: "Global Users",
    },
    {
      icon: <Globe className="h-8 w-8 text-orange-600" />,
      value: "200+",
      label: "Countries Available",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <FluidContainer>
        <div className="py-12">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Best Cryptocurrency Cards 2024</h1>
            <p className="text-lg text-gray-600 mb-2">
              Compare the top crypto debit and credit cards with rewards, fees, and features
            </p>
            <p className="text-gray-500">Spend your crypto anywhere Visa and Mastercard are accepted</p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="flex justify-center mb-3">{stat.icon}</div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Filters and Search */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Filter & Sort Cards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                <div className="lg:col-span-2">
                  <Input
                    placeholder="Search cards or issuers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rewardsRate">Rewards Rate</SelectItem>
                    <SelectItem value="annualFee">Annual Fee</SelectItem>
                    <SelectItem value="name">Card Name</SelectItem>
                    <SelectItem value="issuer">Issuer</SelectItem>
                    <SelectItem value="network">Network</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Card Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="debit">Debit Cards</SelectItem>
                    <SelectItem value="credit">Credit Cards</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterNetwork} onValueChange={setFilterNetwork}>
                  <SelectTrigger>
                    <SelectValue placeholder="Network" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Networks</SelectItem>
                    <SelectItem value="visa">Visa</SelectItem>
                    <SelectItem value="mastercard">Mastercard</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterFee} onValueChange={setFilterFee}>
                  <SelectTrigger>
                    <SelectValue placeholder="Fees" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Cards</SelectItem>
                    <SelectItem value="no-annual">No Annual Fee</SelectItem>
                    <SelectItem value="no-foreign">No Foreign Fees</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredAndSortedCards.map((card) => (
              <Card key={card.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{card.name}</CardTitle>
                    <Badge variant={card.network === "Visa" ? "default" : "secondary"}>{card.network}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{card.type}</Badge>
                    <span className="text-sm text-gray-600">{card.issuer}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-green-600">{card.rewardsRate}</div>
                      <div className="text-sm text-gray-600">{card.rewardsType}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold">
                        {card.annualFee === 0 ? "Free" : `$${card.annualFee}`}
                      </div>
                      <div className="text-sm text-gray-600">Annual Fee</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Foreign Transaction Fee:</span>
                      <span>{card.foreignTransactionFee === 0 ? "Free" : `${card.foreignTransactionFee}%`}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">ATM Fee:</span>
                      <span>{card.atmFee}</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Key Features:</div>
                    <div className="flex flex-wrap gap-1">
                      {card.features.slice(0, 3).map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {card.features.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{card.features.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Supported Crypto:</div>
                    <div className="flex flex-wrap gap-1">
                      {card.supportedCrypto.slice(0, 4).map((crypto, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {crypto}
                        </Badge>
                      ))}
                      {card.supportedCrypto.length > 4 && (
                        <Badge variant="secondary" className="text-xs">
                          +{card.supportedCrypto.length - 4}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-600">Available in:</span>{" "}
                    <span className="font-medium">{card.availability.join(", ")}</span>
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button
                    variant="outline"
                    className="w-full flex items-center justify-center gap-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                    asChild
                  >
                    <a href={card.websiteUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      View Details
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-lg p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Ready to Start Earning Crypto Rewards?</h2>
            <p className="text-lg mb-6">Calculate your potential earnings and get personalized card recommendations</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/portfolio-calculator">
                  <Calculator className="mr-2 h-5 w-5" />
                  Calculate Rewards
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
                asChild
              >
                <Link href="/planning-advice">
                  <HelpCircle className="mr-2 h-5 w-5" />
                  Get Expert Advice
                </Link>
              </Button>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Disclaimer:</strong> Card terms, rewards rates, and availability are subject to change. Always
              verify current terms directly with the card issuer before applying. Some cards may require staking or
              minimum balances to earn maximum rewards. Consider your spending habits and financial situation before
              choosing a crypto card.
            </p>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
