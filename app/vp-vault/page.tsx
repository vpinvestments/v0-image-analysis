"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Lock, CheckCircle, Key, Users, Server, AlertTriangle, Menu, X } from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"
import Link from "next/link"

export default function VPVaultPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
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
              <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                Home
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
                  className="block px-3 py-2 text-gray-600 hover:text-blue-600"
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
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <FluidContainer>
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Shield className="h-12 w-12 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold">VP Vault</h1>
            </div>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Institutional-grade cryptocurrency security with multi-signature protection and professional management
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                  Get Started
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-blue-600"
                asChild
              >
                <Link href="/customer-service">Schedule Consultation</Link>
              </Button>
            </div>
          </div>
        </FluidContainer>
      </div>

      <FluidContainer className="py-16">
        {/* Overview Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Secure Your Digital Assets with Bank-Grade Protection
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            VP Vault combines cutting-edge blockchain security with professional portfolio management to provide the
            ultimate cryptocurrency storage and investment solution.
          </p>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Key className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle>Multi-Signature Security</CardTitle>
              <CardDescription>
                Industry-leading protection requiring multiple authorized signatures for any transaction
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  2-of-3 signature requirement
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  You always maintain control
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Prevents unauthorized access
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Server className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Cold Storage Protection</CardTitle>
              <CardDescription>
                Offline storage in geographically distributed secure facilities with 24/7 monitoring
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Air-gapped hardware wallets
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Military-grade encryption
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Redundant backup systems
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle>Professional Management</CardTitle>
              <CardDescription>
                Expert portfolio management and optimization by cryptocurrency specialists
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Strategic asset allocation
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Regular portfolio rebalancing
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Risk management protocols
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">How VP Vault Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Account Setup</h3>
              <p className="text-gray-600">
                Complete our secure onboarding process and verify your identity to create your VP Vault account.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Key Generation</h3>
              <p className="text-gray-600">
                Generate your private keys securely, with one key held by you and one by our security team.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Asset Transfer</h3>
              <p className="text-gray-600">
                Transfer your cryptocurrency assets to your secure multi-signature vault addresses.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">4</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Management</h3>
              <p className="text-gray-600">
                Access your dashboard to monitor performance and authorize transactions with your signature.
              </p>
            </div>
          </div>
        </div>

        {/* Security Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Enterprise-Grade Security</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lock className="h-5 w-5 mr-2" />
                  Multi-Layer Protection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Multi-Signature Technology</p>
                      <p className="text-gray-600 text-sm">
                        All transactions require multiple authorized signatures, preventing single points of failure.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Cold Storage</p>
                      <p className="text-gray-600 text-sm">
                        Assets are stored offline in air-gapped hardware wallets, protected from online threats.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Biometric Authentication</p>
                      <p className="text-gray-600 text-sm">
                        Advanced biometric verification for account access and transaction approval.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Institutional Safeguards
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Insurance Coverage</p>
                      <p className="text-gray-600 text-sm">
                        Comprehensive insurance policy covering digital assets against theft and security breaches.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Regular Security Audits</p>
                      <p className="text-gray-600 text-sm">
                        Independent third-party security audits and penetration testing to ensure maximum protection.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Disaster Recovery</p>
                      <p className="text-gray-600 text-sm">
                        Comprehensive disaster recovery protocols with geographically distributed backup systems.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Pricing Plans</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Badge className="mb-2 self-start">Standard</Badge>
                <CardTitle className="text-2xl">Individual</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$99</span>
                  <span className="text-gray-600">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Up to $250,000 in assets</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Multi-signature security</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Cold storage protection</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Basic portfolio management</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Email support</span>
                  </li>
                </ul>
                <Button className="w-full" asChild>
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    Get Started
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 border-blue-500 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-blue-500 text-white px-4 py-1">Most Popular</Badge>
              </div>
              <CardHeader>
                <Badge className="mb-2 self-start">Premium</Badge>
                <CardTitle className="text-2xl">Professional</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$299</span>
                  <span className="text-gray-600">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Up to $1,000,000 in assets</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Advanced multi-signature security</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Priority cold storage protection</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Active portfolio management</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>24/7 priority support</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Insurance coverage</span>
                  </li>
                </ul>
                <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    Get Started
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Badge className="mb-2 self-start">Enterprise</Badge>
                <CardTitle className="text-2xl">Institutional</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">Custom</span>
                  <span className="text-gray-600"> pricing</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Unlimited assets</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Custom security architecture</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Dedicated cold storage facilities</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Tailored portfolio strategies</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Dedicated account manager</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Enhanced insurance coverage</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/customer-service">Contact Sales</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Risk Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-16">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Risk Disclosure</h3>
              <p className="text-yellow-700">
                While VP Vault employs industry-leading security measures, all cryptocurrency investments carry inherent
                risks. Digital assets are subject to market volatility, regulatory changes, and technological risks.
                Please ensure you understand these risks before using our services. Past performance is not indicative
                of future results.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Secure Your Digital Assets?</h2>
          <p className="text-xl text-blue-100 mb-6">
            Join thousands of investors who trust VP Vault for institutional-grade cryptocurrency security and
            management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                Get Started Now
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <Link href="/customer-service">Schedule Consultation</Link>
            </Button>
          </div>
        </div>
      </FluidContainer>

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
                  <Link href="/vp-vault" className="hover:text-white">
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
