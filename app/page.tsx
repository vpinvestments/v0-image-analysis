"use client"

import Image from "next/image"
import {
  Search,
  Check,
  Shield,
  TrendingUp,
  Settings,
  Lock,
  Users,
  Key,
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
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import React from "react"
import { FluidContainer } from "@/components/fluid-container"

export default function FidelityHomepage() {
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
    <div className="min-h-screen bg-gray-100">
      <div className="w-full bg-white shadow-lg">
        {/* Top Navigation Bar */}
        <div className="bg-blue-700 text-white text-sm">
          <FluidContainer>
            <div className="flex justify-between items-center py-2">
              <div className="flex items-center space-x-4">
                <span className="text-xl font-bold">VP INVESTMENTS</span>
              </div>
              <div className="hidden md:flex items-center space-x-6">
                <a href="#" className="hover:underline">
                  CUSTOMER SERVICE
                </a>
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
        <nav className="text-white" style={{ backgroundColor: "#27ae60" }}>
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
                <a href="#" className="hover:text-green-200 font-medium whitespace-nowrap">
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
        <main className="bg-gray-50">
          <FluidContainer className="py-16">
            <div className="bg-white rounded-lg shadow-sm p-6 md:p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-8">
                  <h1 className="text-4xl lg:text-5xl font-light text-gray-900 leading-tight">
                    Put your goals on a timeline with our help
                  </h1>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Find investments that work for you and set up recurring investing to help reach your goals.
                  </p>

                  <div className="space-y-6">
                    <div className="space-y-4">
                      <p className="text-gray-900 font-medium">I know what I want.</p>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium">
                        Open an account
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <p className="text-gray-900 font-medium">I need guidance.</p>
                      <Button
                        variant="outline"
                        className="border-gray-400 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-md font-medium"
                      >
                        Start here
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Right Image */}
                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=400&width=600&text=Happy+Wealthy+Family"
                    alt="Happy wealthy family enjoying financial success together"
                    width={600}
                    height={400}
                    className="rounded-lg object-cover w-full"
                  />
                </div>
              </div>
            </div>
          </FluidContainer>

          {/* Crypto Signals Pricing Section */}
          <div className="bg-white py-16">
            <FluidContainer>
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-4">Crypto Signals Pricing Plans</h2>
                <p className="text-lg text-gray-600 w-full max-w-3xl mx-auto">
                  Choose the perfect plan to maximize your crypto trading potential with our expert signals and
                  analysis.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto items-stretch">
                {/* Basic Plan */}
                <Card className="relative border-2 border-gray-200 hover:border-blue-300 transition-colors flex flex-col h-full">
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="text-xl font-semibold text-gray-900">Basic</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-gray-900">$29</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                    <p className="text-gray-600 mt-2">Perfect for beginners</p>
                  </CardHeader>
                  <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">5 signals per day</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Basic market analysis</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Email notifications</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Community access</span>
                      </div>
                    </div>
                    <div className="mt-8">
                      <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                        <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                          Get Started
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Pro Plan */}
                <Card className="relative border-2 border-blue-500 hover:border-blue-600 transition-colors flex flex-col h-full">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="text-xl font-semibold text-gray-900">Pro</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-gray-900">$79</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                    <p className="text-gray-600 mt-2">For serious traders</p>
                  </CardHeader>
                  <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">15 signals per day</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Advanced market analysis</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Real-time notifications</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Priority support</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Risk management tools</span>
                      </div>
                    </div>
                    <div className="mt-8">
                      <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                        <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                          Get Started
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Premium Plan */}
                <Card className="relative border-2 border-gray-200 hover:border-blue-300 transition-colors flex flex-col h-full">
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="text-xl font-semibold text-gray-900">Premium</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-gray-900">$149</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                    <p className="text-gray-600 mt-2">For professional traders</p>
                  </CardHeader>
                  <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Unlimited signals</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Expert market analysis</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Instant notifications</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">24/7 VIP support</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Personal trading coach</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">Custom strategies</span>
                      </div>
                    </div>
                    <div className="mt-8">
                      <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                        <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                          Get Started
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center mt-12">
                <p className="text-gray-600 mb-4">All plans include a 7-day money-back guarantee</p>
                <p className="text-sm text-gray-500">
                  Need a custom solution?{" "}
                  <a href="#" className="text-blue-600 hover:underline">
                    Contact our sales team
                  </a>
                </p>
              </div>
            </FluidContainer>
          </div>

          {/* VP Crypto Control Section */}
          <div className="bg-gray-50 py-16">
            <FluidContainer>
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-4">VP Crypto Control</h2>
                <p className="text-lg text-gray-600 w-full max-w-4xl mx-auto">
                  Our professional trading team executes Bitcoin to Stablecoin trades with 1:10 leverage directly in
                  your account, while you maintain complete control and security of your funds.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 items-center w-full mx-auto">
                {/* Left Content */}
                <div className="space-y-8">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <Users className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Professional Team Trading</h3>
                        <p className="text-gray-600">
                          Our expert traders handle all trading decisions and execution for you. You don't need to trade
                          - we do it all while you relax and watch your portfolio grow.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-green-100 p-3 rounded-lg">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">1:10 Leverage Management</h3>
                        <p className="text-gray-600">
                          Our professionals manage leveraged Bitcoin to stablecoin trades on your behalf, maximizing
                          opportunities while controlling risk through expert analysis.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-purple-100 p-3 rounded-lg">
                        <Settings className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Your Platform, Our Expertise</h3>
                        <p className="text-gray-600">
                          Choose your preferred trading platform while our team executes trades through secure API
                          integration. You maintain account ownership and platform control.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-orange-100 p-3 rounded-lg">
                        <Lock className="h-6 w-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Complete Fund Security</h3>
                        <p className="text-gray-600">
                          Your funds remain 100% secure in your account. Our team only has trading permissions through
                          API keys - zero access to withdraw or transfer your assets.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Button
                      asChild
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium"
                    >
                      <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                        Start Professional Trading Service
                      </a>
                    </Button>
                    <p className="text-sm text-gray-500">
                      Managed trading service with institutional-grade security and professional execution
                    </p>
                  </div>
                </div>

                {/* Right Content - Features Card */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">How Our Service Works</h3>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                        1
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">You Choose Your Platform</h4>
                        <p className="text-gray-600 text-sm">
                          Select your preferred trading platform and create your account
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                        2
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">You Generate API Keys</h4>
                        <p className="text-gray-600 text-sm">
                          Create trading-only API keys with no withdrawal permissions for our team
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                        3
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">We Connect Securely</h4>
                        <p className="text-gray-600 text-sm">
                          Our team receives trading-only access through your secure API keys
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                        4
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">We Trade For You</h4>
                        <p className="text-gray-600 text-sm">
                          Our professionals execute Bitcoin/Stablecoin trades with 1:10 leverage on your behalf
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Shield className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-green-800">You Stay in Control</span>
                    </div>
                    <p className="text-green-700 text-sm">
                      Your funds never leave your account. You maintain full ownership while our experts trade for you
                      with no withdrawal access.
                    </p>
                  </div>
                </div>
              </div>
            </FluidContainer>
          </div>

          {/* VP Vault Section */}
          <div className="bg-white py-16">
            <FluidContainer>
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-4">VP Vault</h2>
                <p className="text-lg text-gray-600 w-full max-w-4xl mx-auto">
                  A professionally managed cryptocurrency investment portfolio with monthly contributions, secured by
                  cutting-edge blockchain technology and multi-signature protection.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 items-center w-full mx-auto">
                {/* Left Content */}
                <div className="order-2 lg:order-1">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-8 text-white">
                      <h3 className="text-2xl font-semibold mb-2">Dual-Key Security System</h3>
                      <p className="text-white/90">
                        Your investments are protected by blockchain-powered multi-signature technology
                      </p>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-8">
                        <div className="flex items-center">
                          <div className="bg-blue-100 p-3 rounded-full">
                            <Key className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="ml-4">
                            <h4 className="font-semibold text-gray-900">Your Key</h4>
                            <p className="text-sm text-gray-600">Full control remains with you</p>
                          </div>
                        </div>
                        <div className="w-1/3 h-2 bg-blue-100 rounded-full">
                          <div className="w-1/2 h-full bg-blue-600 rounded-full"></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-8">
                        <div className="flex items-center">
                          <div className="bg-purple-100 p-3 rounded-full">
                            <Key className="h-6 w-6 text-purple-600" />
                          </div>
                          <div className="ml-4">
                            <h4 className="font-semibold text-gray-900">VP Investments Key</h4>
                            <p className="text-sm text-gray-600">Professional management</p>
                          </div>
                        </div>
                        <div className="w-1/3 h-2 bg-purple-100 rounded-full">
                          <div className="w-1/2 h-full bg-purple-600 rounded-full"></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-green-100 p-3 rounded-full">
                            <Shield className="h-6 w-6 text-green-600" />
                          </div>
                          <div className="ml-4">
                            <h4 className="font-semibold text-gray-900">Multi-Signature Security</h4>
                            <p className="text-sm text-gray-600">Both keys required for transactions</p>
                          </div>
                        </div>
                        <div className="w-1/3 h-2 bg-green-100 rounded-full">
                          <div className="w-full h-full bg-green-600 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Content */}
                <div className="order-1 lg:order-2 space-y-8">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Diversified Crypto Portfolio</h3>
                        <p className="text-gray-600">
                          Our investment team creates a balanced basket of cryptocurrencies after thorough market
                          analysis, optimizing for growth potential and risk management.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-purple-100 p-3 rounded-lg">
                        <Clock className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Monthly Investment Strategy</h3>
                        <p className="text-gray-600">
                          We analyze the cryptocurrency market monthly to make strategic investment decisions, adjusting
                          your portfolio to capitalize on emerging opportunities.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-green-100 p-3 rounded-lg">
                        <Wallet className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Blockchain-Secured Wallets</h3>
                        <p className="text-gray-600">
                          Your investments are stored in secure wallets with multi-signature protection. Both you and VP
                          Investments hold keys, ensuring maximum security and shared control.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-orange-100 p-3 rounded-lg">
                        <Key className="h-6 w-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">You Hold Your Key</h3>
                        <p className="text-gray-600">
                          You maintain control with your own key. Any transaction requires both your key and ours,
                          providing an additional layer of security and ensuring your assets remain under your control.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Button
                      asChild
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium"
                    >
                      <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                        Start Your VP Vault Portfolio
                      </a>
                    </Button>
                    <p className="text-sm text-gray-500">
                      Professional cryptocurrency portfolio management with blockchain-powered security
                    </p>
                  </div>
                </div>
              </div>

              {/* How It Works Section */}
              <div className="mt-16 w-full mx-auto">
                <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">How VP Vault Works</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white rounded-lg shadow-md p-6 text-center">
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-blue-600 font-bold">1</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">Initial Consultation</h4>
                    <p className="text-sm text-gray-600">
                      We assess your investment goals and risk tolerance to create your personalized strategy
                    </p>
                  </div>

                  <div className="bg-white rounded-lg shadow-md p-6 text-center">
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-blue-600 font-bold">2</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">Portfolio Creation</h4>
                    <p className="text-sm text-gray-600">
                      Our experts analyze the market and create a diversified cryptocurrency portfolio
                    </p>
                  </div>

                  <div className="bg-white rounded-lg shadow-md p-6 text-center">
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-blue-600 font-bold">3</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">Secure Wallet Setup</h4>
                    <p className="text-sm text-gray-600">
                      We establish multi-signature wallets where you and VP Investments each hold a key
                    </p>
                  </div>

                  <div className="bg-white rounded-lg shadow-md p-6 text-center">
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-blue-600 font-bold">4</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">Monthly Management</h4>
                    <p className="text-sm text-gray-600">
                      We analyze the market monthly and adjust your portfolio for optimal performance
                    </p>
                  </div>
                </div>
              </div>
            </FluidContainer>
          </div>

          {/* Bottom Section */}
          <div className="text-center py-16 bg-gray-50">
            <h2 className="text-3xl font-light text-gray-900">{"You've got goals. We've got solutions."}</h2>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-16">
          <FluidContainer>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-4">VP INVESTMENTS</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Professional cryptocurrency trading and investment solutions with cutting-edge blockchain technology
                  and expert portfolio management.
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
                    <a href="/market-analysis" className="text-gray-300 hover:text-white transition-colors text-sm">
                      Market Analysis
                    </a>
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
    </div>
  )
}
