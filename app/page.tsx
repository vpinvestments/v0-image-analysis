"use client"
import Link from "next/link"
import {
  Search,
  Check,
  Shield,
  TrendingUp,
  Settings,
  Users,
  BarChart3,
  Wallet,
  Clock,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Menu,
  X,
  Star,
  ArrowRight,
  Play,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import React from "react"
import { FluidContainer } from "@/components/fluid-container"

export default function Homepage() {
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<string[]>([])
  const [showSearchResults, setShowSearchResults] = useState(false)

  // Search data for the website
  const searchableContent = [
    "Crypto Signals - Expert cryptocurrency trading signals",
    "VP Vault - Professional cryptocurrency portfolio management",
    "VP Crypto Control - Professional team trading with leverage",
    "VP Smart Crypto - Advanced cryptocurrency solutions",
    "Bitcoin trading with 1:10 leverage",
    "Multi-signature wallet security",
    "Professional trading team",
    "Cryptocurrency investment portfolio",
    "Real-time notifications",
    "Market analysis and research",
    "Risk management tools",
    "API integration trading",
    "Blockchain technology security",
    "Monthly investment strategy",
    "Customer service and support",
    "Trading platform integration",
    "Investment consulting services",
    "Portfolio diversification",
    "Professional trading coach",
    "24/7 VIP support",
  ]

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim() === "") {
      setSearchResults([])
      setShowSearchResults(false)
      return
    }

    const results = searchableContent.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    setSearchResults(results)
    setShowSearchResults(true)
  }

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (!target.closest(".relative")) {
        setShowSearchResults(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation Bar */}
      <div className="bg-blue-700 text-white text-sm">
        <FluidContainer>
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center space-x-4">
              <span className="text-xl font-bold">VP INVESTMENTS</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/customer-service" className="hover:underline">
                CUSTOMER SERVICE
              </Link>
              <span>|</span>
              <a href="#" className="hover:underline">
                PROFILE
              </a>
              <span>|</span>
              <a href="https://cryptosignals.ro/register" className="hover:underline">
                Deschide Cont
              </a>
              <span>|</span>
              <a href="#" className="hover:underline">
                VP ASSISTANT
              </a>
              <span>|</span>
              <a href="#" className="hover:underline">
                LOG IN
              </a>
            </div>
            <div className="hidden md:flex items-center">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Cum te putem ajuta?"
                  className="w-64 pl-4 pr-10 py-1 rounded-full text-black"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => searchQuery && setShowSearchResults(true)}
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />

                {/* Search Results Dropdown */}
                {showSearchResults && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                    {searchResults.map((result, index) => (
                      <div
                        key={index}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-700 border-b border-gray-100 last:border-b-0"
                        onClick={() => {
                          setSearchQuery(result)
                          setShowSearchResults(false)
                        }}
                      >
                        {result}
                      </div>
                    ))}
                  </div>
                )}

                {/* No Results Message */}
                {showSearchResults && searchResults.length === 0 && searchQuery.trim() !== "" && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 px-4 py-2">
                    <div className="text-sm text-gray-500">No results found for "{searchQuery}"</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>

      {/* Main Navigation */}
      <nav className="text-white shadow-lg" style={{ backgroundColor: "#27ae60" }}>
        <FluidContainer>
          <div className="flex justify-center items-center py-4 relative">
            {/* Mobile Menu Button - positioned absolutely to the right */}
            <div className="md:hidden absolute right-0">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md hover:bg-green-600 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

            {/* Desktop Navigation - centered */}
            <div className="hidden md:flex space-x-8">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <a href="#" className="hover:text-green-200 font-medium cursor-pointer whitespace-nowrap">
                    Accounts & Trade
                  </a>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <button className="w-full text-left">Open Account</button>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <button className="w-full text-left">Trading Platform</button>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <button className="w-full text-left">Account Management</button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <a
                href="https://www.vp-investments.eu/planning-advice"
                className="hover:text-green-200 font-medium whitespace-nowrap"
              >
                Planning & Advice
              </a>
              <a href="#" className="hover:text-green-200 font-medium whitespace-nowrap">
                News & Research
              </a>
              <DropdownMenu open={isProductsOpen} onOpenChange={setIsProductsOpen}>
                <DropdownMenuTrigger
                  asChild
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                >
                  <a href="#" className="hover:text-green-200 font-medium cursor-pointer whitespace-nowrap">
                    Products
                  </a>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                >
                  <DropdownMenuItem>
                    <button className="w-full text-left">Crypto Signals</button>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <button className="w-full text-left">VP Vault</button>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <button className="w-full text-left">VP Crypto Control</button>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <button className="w-full text-left">VP Smart Crypto</button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <a href="#" className="hover:text-green-200 font-medium whitespace-nowrap">
                Why VP Investments
              </a>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-green-600 py-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                    Accounts & Trade
                  </a>
                  <div className="pl-4 space-y-1">
                    <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                      Open Account
                    </a>
                    <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                      Trading Platform
                    </a>
                    <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                      Account Management
                    </a>
                  </div>
                </div>

                <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                  Planning & Advice
                </a>

                <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                  News & Research
                </a>

                <div className="space-y-2">
                  <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                    Products
                  </a>
                  <div className="pl-4 space-y-1">
                    <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                      Crypto Signals
                    </a>
                    <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                      VP Vault
                    </a>
                    <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                      VP Crypto Control
                    </a>
                    <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                      VP Smart Crypto
                    </a>
                  </div>
                </div>

                <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                  Why VP Investments
                </a>
              </div>
            </div>
          )}
        </FluidContainer>
      </nav>

      {/* Hero Section */}
      <main>
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <FluidContainer className="relative z-10 py-20 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                    Professional
                    <span className="text-green-400"> Cryptocurrency</span>
                    <br />
                    Trading Solutions
                  </h1>
                  <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
                    Maximize your crypto potential with expert signals, professional portfolio management, and secure
                    blockchain technology.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                      Start Trading Now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg font-semibold rounded-lg transition-all"
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Watch Demo
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="flex items-center space-x-8 pt-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400">10K+</div>
                    <div className="text-sm text-blue-200">Active Traders</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400">95%</div>
                    <div className="text-sm text-blue-200">Success Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400">24/7</div>
                    <div className="text-sm text-blue-200">Support</div>
                  </div>
                </div>
              </div>

              {/* Right Content - Dashboard Preview */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Live Trading Dashboard</h3>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-green-400">Live</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/10 rounded-lg p-4">
                        <div className="text-sm text-blue-200">Bitcoin</div>
                        <div className="text-2xl font-bold text-green-400">$67,234</div>
                        <div className="text-sm text-green-400">+2.4%</div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-4">
                        <div className="text-sm text-blue-200">Portfolio</div>
                        <div className="text-2xl font-bold text-green-400">$124,567</div>
                        <div className="text-sm text-green-400">+12.8%</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-white/10 rounded-lg p-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                          <span className="text-sm">BTC/USDT Long Signal</span>
                        </div>
                        <span className="text-green-400 text-sm font-semibold">+8.2%</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/10 rounded-lg p-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          <span className="text-sm">ETH/USDT Position</span>
                        </div>
                        <span className="text-blue-400 text-sm font-semibold">+5.7%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FluidContainer>
        </section>

        {/* Services Overview */}
        <section className="py-20 bg-gray-50">
          <FluidContainer>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Professional Services</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose from our comprehensive suite of cryptocurrency trading and investment solutions designed for
                every level of trader.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Crypto Signals */}
              <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">Crypto Signals</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-600">
                    Expert trading signals with real-time notifications and market analysis.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-700">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Up to 15 signals daily
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      95% accuracy rate
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">From $29/month</Button>
                </CardContent>
              </Card>

              {/* VP Vault */}
              <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors">
                    <Wallet className="h-8 w-8 text-purple-600" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">VP Vault</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-600">Professional portfolio management with multi-signature security.</p>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-700">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Diversified portfolio
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Blockchain security
                    </div>
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">Learn More</Button>
                </CardContent>
              </Card>

              {/* VP Crypto Control */}
              <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                    <Settings className="h-8 w-8 text-green-600" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">VP Crypto Control</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-600">Professional team trading with 1:10 leverage in your account.</p>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-700">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Expert team trading
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Your funds stay secure
                    </div>
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700">Get Started</Button>
                </CardContent>
              </Card>

              {/* Market Analysis */}
              <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors">
                    <BarChart3 className="h-8 w-8 text-orange-600" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">Market Analysis</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-600">Daily Bitcoin analysis with TradingView charts and insights.</p>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-700">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Daily market reports
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Technical analysis
                    </div>
                  </div>
                  <Button asChild className="w-full bg-orange-600 hover:bg-orange-700">
                    <Link href="/market-analysis">View Analysis</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </FluidContainer>
        </section>

        {/* Why Choose VP Investments */}
        <section className="py-20 bg-white">
          <FluidContainer>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-6">
                  <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                    Why Choose
                    <span className="text-green-600"> VP Investments?</span>
                  </h2>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    We combine cutting-edge technology with expert knowledge to deliver superior cryptocurrency trading
                    and investment solutions.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                      <Shield className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Bank-Level Security</h3>
                      <p className="text-gray-600">
                        Multi-signature wallets and blockchain technology ensure your assets are always protected with
                        institutional-grade security.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
                      <Users className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Team</h3>
                      <p className="text-gray-600">
                        Our professional traders and analysts have years of experience in cryptocurrency markets and
                        traditional finance.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
                      <Clock className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">24/7 Support</h3>
                      <p className="text-gray-600">
                        Round-the-clock customer support and trading assistance to help you succeed in the crypto
                        markets.
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold"
                >
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8">
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">Trusted by Thousands</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
                        <div className="text-gray-600">Active Users</div>
                      </div>
                      <div className="text-center">
                        <div className="text-4xl font-bold text-green-600 mb-2">$50M+</div>
                        <div className="text-gray-600">Assets Managed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
                        <div className="text-gray-600">Success Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-4xl font-bold text-orange-600 mb-2">5★</div>
                        <div className="text-gray-600">User Rating</div>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                        <div>
                          <div className="font-semibold text-gray-900">Alex M.</div>
                          <div className="text-sm text-gray-600">Professional Trader</div>
                        </div>
                      </div>
                      <div className="flex items-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-600 text-sm">
                        "VP Investments transformed my trading. The signals are incredibly accurate and the support team
                        is always there when I need them."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FluidContainer>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
          <FluidContainer>
            <div className="text-center space-y-8">
              <h2 className="text-4xl lg:text-5xl font-bold">Ready to Start Your Crypto Journey?</h2>
              <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto">
                Join thousands of successful traders who trust VP Investments for their cryptocurrency trading and
                investment needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
                >
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    Get Started Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold"
                >
                  <Link href="/customer-service">Contact Sales</Link>
                </Button>
              </div>
            </div>
          </FluidContainer>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <FluidContainer>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">VP INVESTMENTS</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Professional cryptocurrency trading and investment solutions with cutting-edge blockchain technology and
                expert portfolio management.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Products & Services */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Products & Services</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Crypto Signals
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    VP Vault Portfolio
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    VP Crypto Control
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    VP Smart Crypto
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Professional Trading
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Investment Consulting
                  </a>
                </li>
              </ul>
            </div>

            {/* Support & Resources */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Support & Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Trading Guides
                  </a>
                </li>
                <li>
                  <Link href="/market-analysis" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Market Analysis
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Security Center
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    API Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Community Forum
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300 text-sm">support@vpinvestments.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300 text-sm">+40 750 228 948</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                  <span className="text-gray-300 text-sm">
                    Bd. Basarabia 242
                    <br />
                    Bucharest, Romania
                  </span>
                </div>
              </div>
              <div className="pt-4">
                <p className="text-gray-400 text-xs">
                  Business Hours:
                  <br />
                  Mon-Fri: 9:00 AM - 6:00 PM EST
                  <br />
                  24/7 Trading Support Available
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">© 2024 VP Investments. All rights reserved.</div>
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Risk Disclosure
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Compliance
                </a>
              </div>
            </div>
          </div>
        </FluidContainer>
      </footer>
    </div>
  )
}
