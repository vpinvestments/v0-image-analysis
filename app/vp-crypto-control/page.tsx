"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  TrendingUp,
  Shield,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  Menu,
  X,
  Lock,
  Target,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"
import Link from "next/link"

export default function VPCryptoControlPage() {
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
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
        <FluidContainer>
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <BarChart3 className="h-12 w-12 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold">VP Crypto Control</h1>
            </div>
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto">
              Professional automated trading with your funds staying in your own account. Benefit from our expertise
              while maintaining full control of your assets.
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
                className="text-white border-white hover:bg-white hover:text-purple-600"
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Your Funds, Our Expertise</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            VP Crypto Control allows you to benefit from our professional trading expertise while keeping your funds
            secure in your own exchange account. We trade on your behalf using API keys with trading permissions only.
          </p>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">How VP Crypto Control Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Setup Your Account</h3>
              <p className="text-gray-600">
                Open an account with a supported exchange and fund it with your desired trading capital.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Provide API Keys</h3>
              <p className="text-gray-600">
                Generate trading-only API keys (no withdrawal permissions) and securely share them with us.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">We Trade for You</h3>
              <p className="text-gray-600">
                Our expert traders execute strategies on your account using advanced algorithms and market analysis.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">4</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Profit Sharing</h3>
              <p className="text-gray-600">
                We charge quarterly fees only from the profits generated, ensuring our interests align with yours.
              </p>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Your Funds Stay Safe</CardTitle>
              <CardDescription>
                Your capital remains in your own exchange account. We cannot deposit or withdraw funds.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Trading-only API permissions
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  No withdrawal access
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Full account control retained
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle>Professional Trading</CardTitle>
              <CardDescription>
                Benefit from our team's expertise and advanced trading algorithms for optimal performance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Expert trading strategies
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Advanced algorithms
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  24/7 market monitoring
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle>Performance-Based Fees</CardTitle>
              <CardDescription>
                We only charge quarterly fees from the profits we generate, aligning our success with yours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Quarterly profit sharing
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  No hidden fees
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Transparent reporting
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Security & Trust */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Security & Trust</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lock className="h-5 w-5 mr-2" />
                  API Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Trading-Only Permissions</p>
                      <p className="text-gray-600 text-sm">
                        API keys are configured with trading permissions only - no deposit or withdrawal access.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">IP Whitelisting</p>
                      <p className="text-gray-600 text-sm">
                        API access is restricted to our secure trading servers with whitelisted IP addresses.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Encrypted Storage</p>
                      <p className="text-gray-600 text-sm">
                        All API credentials are encrypted and stored in secure, isolated environments.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Performance Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Real-Time Monitoring</p>
                      <p className="text-gray-600 text-sm">
                        Track your account performance in real-time through our secure dashboard.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Detailed Reports</p>
                      <p className="text-gray-600 text-sm">
                        Receive comprehensive quarterly reports with detailed trade analysis and performance metrics.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">Risk Management</p>
                      <p className="text-gray-600 text-sm">
                        Advanced risk management protocols protect your capital with stop-losses and position sizing.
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
          <h2 className="text-3xl font-bold text-center mb-8">Service Plans</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Badge className="mb-2 self-start">Starter</Badge>
                <CardTitle className="text-2xl">Basic</CardTitle>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$1,000</span>
                  <span className="text-gray-600"> setup fee</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>$5,000 - $25,000 capital</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Standard trading strategies</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Quarterly performance reports</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Email support</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>25% profit sharing</span>
                  </li>
                </ul>
                <Button className="w-full" asChild>
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    Get Started
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Badge className="mb-2 self-start">Standard</Badge>
                <CardTitle className="text-2xl">Advanced</CardTitle>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$1,750</span>
                  <span className="text-gray-600"> setup fee</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>$25,000 - $75,000 capital</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Advanced trading algorithms</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Monthly performance reports</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>22% profit sharing</span>
                  </li>
                </ul>
                <Button className="w-full" asChild>
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    Get Started
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 border-purple-500 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-purple-500 text-white px-4 py-1">Most Popular</Badge>
              </div>
              <CardHeader>
                <Badge className="mb-2 self-start">Premium</Badge>
                <CardTitle className="text-2xl">Professional</CardTitle>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$2,500</span>
                  <span className="text-gray-600"> setup fee</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>$75,000 - $125,000 capital</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Premium trading strategies</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Weekly performance reports</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>24/7 priority support</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>20% profit sharing</span>
                  </li>
                </ul>
                <Button className="w-full bg-purple-600 hover:bg-purple-700" asChild>
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    Get Started
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Badge className="mb-2 self-start">Enterprise</Badge>
                <CardTitle className="text-2xl">Elite</CardTitle>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$5,000</span>
                  <span className="text-gray-600"> setup fee</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>$125,000+ capital</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Custom trading strategies</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Daily performance reports</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Dedicated account manager</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>18% profit sharing</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/customer-service">Contact Sales</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Supported Exchanges */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Supported Exchanges</h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-gray-600">B</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Binance</h3>
                <p className="text-gray-600">World's largest cryptocurrency exchange with advanced API features</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-gray-600">KC</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">KuCoin</h3>
                <p className="text-gray-600">Global cryptocurrency exchange with comprehensive trading features</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-gray-600">OKX</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">OKX</h3>
                <p className="text-gray-600">
                  Leading crypto exchange with advanced trading tools and API capabilities
                </p>
              </div>
            </div>
            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">More exchanges coming soon. Contact us for custom integrations.</p>
              <Button variant="outline" asChild>
                <Link href="/customer-service">Request Exchange Integration</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Risk Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-16">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Risk Disclosure</h3>
              <p className="text-yellow-700 mb-4">
                Cryptocurrency trading involves substantial risk of loss and is not suitable for all investors. While
                our professional trading strategies aim to generate profits, past performance does not guarantee future
                results. Market volatility can result in significant losses.
              </p>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• You maintain full control and ownership of your funds at all times</li>
                <li>• VP Investments cannot withdraw or deposit funds from your account</li>
                <li>• Trading involves risk and you may lose some or all of your investment</li>
                <li>• Performance fees are only charged on realized profits</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Amplify Your Trading Performance?</h2>
          <p className="text-xl text-purple-100 mb-6">
            Join professional traders who trust VP Crypto Control to manage their cryptocurrency trading while keeping
            full control of their funds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                Start Trading Now
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-purple-600"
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
                  <Link href="/vp-crypto-control" className="hover:text-white">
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
