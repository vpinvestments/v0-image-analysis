"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Shield, Users, BarChart3, Zap, Globe, Lock, CheckCircle, Star, Menu, X } from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"
import Link from "next/link"

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <FluidContainer>
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">VP</span>
              </div>
              <span className="font-bold text-xl text-gray-900">VP Investments</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-blue-600 font-medium">
                Home
              </Link>
              <Link href="/todays-gem" className="text-gray-600 hover:text-blue-600 transition-colors">
                Today's Gem
              </Link>
              <Link href="/planning-advice" className="text-gray-600 hover:text-blue-600 transition-colors">
                Planning Tools
              </Link>
              <Link href="/market-analysis" className="text-gray-600 hover:text-blue-600 transition-colors">
                Market Analysis
              </Link>
              <Link href="/crypto-rankings" className="text-gray-600 hover:text-blue-600 transition-colors">
                Crypto Rankings
              </Link>
              <Link href="/customer-service" className="text-gray-600 hover:text-blue-600 transition-colors">
                Support
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" asChild>
                <Link href="/portfolio-calculator">Portfolio Calculator</Link>
              </Button>
              <Button asChild>
                <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                  Get Signals
                </a>
              </Button>
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t bg-white">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <Link
                  href="/"
                  className="block px-3 py-2 text-blue-600 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/planning-advice"
                  className="block px-3 py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Planning Tools
                </Link>
                <Link
                  href="/market-analysis"
                  className="block px-3 py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Market Analysis
                </Link>
                <Link
                  href="/crypto-rankings"
                  className="block px-3 py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Crypto Rankings
                </Link>
                <Link
                  href="/customer-service"
                  className="block px-3 py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Support
                </Link>
                <div className="px-3 py-2 space-y-2">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/portfolio-calculator">Portfolio Calculator</Link>
                  </Button>
                  <Button className="w-full" asChild>
                    <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                      Get Signals
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </FluidContainer>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <FluidContainer>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Professional Cryptocurrency Trading & Investment Solutions
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Secure blockchain-powered investment solutions with multi-signature protection, expert trading signals,
              and comprehensive portfolio management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                  Get Premium Signals
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-blue-600"
                asChild
              >
                <Link href="/portfolio-calculator">Try Portfolio Calculator</Link>
              </Button>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <FluidContainer>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Professional Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive cryptocurrency investment solutions designed for both individual and institutional clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>VP Crypto Signals</CardTitle>
                <CardDescription>
                  Professional trading signals with detailed analysis and entry/exit points for maximum profitability.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Real-time market analysis
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Entry and exit strategies
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Risk management guidance
                  </li>
                </ul>
                <Button className="w-full" asChild>
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    Get Signals
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>VP Vault</CardTitle>
                <CardDescription>
                  Secure multi-signature wallet solution for institutional-grade cryptocurrency storage and management.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Multi-signature security
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Cold storage protection
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Insurance coverage
                  </li>
                </ul>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/vp-vault">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>VP Crypto Control</CardTitle>
                <CardDescription>
                  Advanced portfolio management and automated trading strategies for sophisticated investors.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Automated strategies
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Portfolio optimization
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Performance tracking
                  </li>
                </ul>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/vp-crypto-control">Learn More</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </FluidContainer>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <FluidContainer>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose VP Investments?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry-leading security, professional expertise, and cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Bank-Grade Security</h3>
              <p className="text-gray-600">Multi-signature wallets and cold storage protection for maximum security.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
              <p className="text-gray-600">
                Professional traders and analysts with years of cryptocurrency experience.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Analysis</h3>
              <p className="text-gray-600">Live market data and instant notifications for optimal trading decisions.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Global Access</h3>
              <p className="text-gray-600">
                24/7 platform access with support for multiple cryptocurrencies and markets.
              </p>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <FluidContainer>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">$2.5B+</div>
              <div className="text-gray-600">Assets Under Management</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">50,000+</div>
              <div className="text-gray-600">Active Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">99.9%</div>
              <div className="text-gray-600">Platform Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600">Customer Support</div>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <FluidContainer>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Trusted by thousands of investors worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "VP Investments has transformed my crypto trading. Their signals are incredibly accurate and the
                  security features give me complete peace of mind."
                </p>
                <div className="font-semibold">Sarah Johnson</div>
                <div className="text-sm text-gray-500">Portfolio Manager</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "The VP Vault solution is exactly what our institution needed. Multi-signature security and
                  professional management in one platform."
                </p>
                <div className="font-semibold">Michael Chen</div>
                <div className="text-sm text-gray-500">Investment Director</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "Outstanding platform with excellent customer support. The automated trading features have
                  significantly improved my returns."
                </p>
                <div className="font-semibold">David Rodriguez</div>
                <div className="text-sm text-gray-500">Crypto Trader</div>
              </CardContent>
            </Card>
          </div>
        </FluidContainer>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <FluidContainer>
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Crypto Journey?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of successful investors who trust VP Investments for their cryptocurrency needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                  Get Started Today
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-blue-600"
                asChild
              >
                <Link href="/customer-service">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <FluidContainer>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">VP</span>
                </div>
                <span className="font-bold text-xl">VP Investments</span>
              </div>
              <p className="text-gray-400 mb-4">
                Professional cryptocurrency trading and investment solutions with institutional-grade security.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="https://cryptosignals.ro/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Crypto Signals
                  </a>
                </li>
                <li>
                  <Link href="/portfolio-calculator" className="hover:text-white">
                    VP Vault
                  </Link>
                </li>
                <li>
                  <Link href="/planning-advice" className="hover:text-white">
                    VP Crypto Control
                  </Link>
                </li>
                <li>
                  <Link href="/market-analysis" className="hover:text-white">
                    Market Analysis
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Tools</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/portfolio-calculator" className="hover:text-white">
                    Portfolio Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/risk-assessment" className="hover:text-white">
                    Risk Assessment
                  </Link>
                </li>
                <li>
                  <Link href="/dca-planner" className="hover:text-white">
                    DCA Planner
                  </Link>
                </li>
                <li>
                  <Link href="/crypto-rankings" className="hover:text-white">
                    Crypto Rankings
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/customer-service" className="hover:text-white">
                    Customer Service
                  </Link>
                </li>
                <li>
                  <Link href="/planning-advice" className="hover:text-white">
                    Planning Advice
                  </Link>
                </li>
                <li>
                  <a href="mailto:support@vpinvestments.com" className="hover:text-white">
                    Email Support
                  </a>
                </li>
                <li>
                  <a href="tel:+1-800-VP-INVEST" className="hover:text-white">
                    Phone Support
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 VP Investments. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </FluidContainer>
      </footer>
    </div>
  )
}
