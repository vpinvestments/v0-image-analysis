"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calculator, TrendingUp, Shield, Target, PieChart, DollarSign, BarChart3, Menu, X } from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"
import Link from "next/link"

export default function PlanningAdvicePage() {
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
              <Link href="/planning-advice" className="text-blue-600 font-medium">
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
                  className="block px-3 py-2 text-blue-600 font-medium"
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
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <FluidContainer>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Financial Planning & Investment Tools</h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-6 max-w-3xl mx-auto">
              Professional-grade calculators and planning tools to optimize your cryptocurrency investment strategy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/portfolio-calculator">Start Planning</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-blue-600"
                asChild
              >
                <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                  Get Expert Advice
                </a>
              </Button>
            </div>
          </div>
        </FluidContainer>
      </div>

      <FluidContainer className="py-12">
        {/* Planning Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Calculator className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle>Portfolio Calculator</CardTitle>
              <CardDescription>
                Calculate potential returns, analyze risk, and optimize your cryptocurrency portfolio allocation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/portfolio-calculator">Launch Calculator</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Risk Assessment</CardTitle>
              <CardDescription>
                Evaluate your risk tolerance and get personalized investment recommendations based on your profile.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/risk-assessment">Take Assessment</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle>DCA Planner</CardTitle>
              <CardDescription>
                Plan your Dollar-Cost Averaging strategy with detailed projections and optimal timing recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/dca-planner">Plan DCA Strategy</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle>Retirement Planning</CardTitle>
              <CardDescription>
                Calculate how cryptocurrency investments can contribute to your long-term retirement goals.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/retirement-planning">Plan Retirement</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-red-600" />
              </div>
              <CardTitle>Market Analysis</CardTitle>
              <CardDescription>
                Access real-time market data, technical analysis, and professional insights for informed decisions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/market-analysis">View Analysis</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <PieChart className="h-6 w-6 text-indigo-600" />
              </div>
              <CardTitle>Crypto Rankings</CardTitle>
              <CardDescription>
                Explore top cryptocurrencies with detailed metrics, market data, and performance analysis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/crypto-rankings">View Rankings</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Why Use Our Planning Tools?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Professional Grade</h3>
              <p className="text-gray-600">
                Built by financial experts with institutional-level accuracy and comprehensive analysis capabilities.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Data</h3>
              <p className="text-gray-600">
                Live market data integration ensures your calculations are based on current market conditions.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Personalized Results</h3>
              <p className="text-gray-600">
                Customized recommendations based on your risk tolerance, goals, and investment timeline.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Optimize Your Investment Strategy?</h2>
          <p className="text-xl text-blue-100 mb-6">
            Start with our portfolio calculator and discover how VP Investments can help you achieve your financial
            goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/portfolio-calculator">Start Planning Now</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                Get Expert Guidance
              </a>
            </Button>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
