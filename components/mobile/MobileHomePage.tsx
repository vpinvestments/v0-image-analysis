"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Calculator,
  Shield,
  Zap,
  Crown,
  ArrowRight,
  Activity,
  Wallet,
} from "lucide-react"

interface CryptoData {
  id: string
  name: string
  symbol: string
  current_price: number
  price_change_percentage_24h: number
  image: string
}

export function MobileHomePage() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/market-data")
        if (res.ok) {
          const { coins } = await res.json()
          setCryptoData(coins.slice(0, 6))
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const formatPrice = (price: number) => {
    if (price < 0.01) return `$${price.toFixed(6)}`
    if (price < 1) return `$${price.toFixed(4)}`
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  return (
    <div className="lg:hidden min-h-screen bg-gray-50 pb-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-green-500 text-white">
        <div className="px-4 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold">Welcome to VP Investments</h1>
            <p className="text-blue-100 text-sm">Professional cryptocurrency investment platform</p>
            <div className="flex justify-center space-x-2">
              <Button size="sm" className="bg-white text-blue-600 hover:bg-blue-50">
                Get Started
              </Button>
              <Button size="sm" variant="outline" className="border-white text-white hover:bg-white/10">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Market Overview */}
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Market Overview</h2>
          <Link href="/market-overview" className="text-blue-600 text-sm font-medium">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg p-3 animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {cryptoData.map((crypto) => (
              <Card key={crypto.id} className="p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <img
                    src={crypto.image || `/placeholder.svg?height=20&width=20&query=${crypto.symbol}`}
                    alt={crypto.name}
                    className="w-5 h-5 rounded-full"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{crypto.name}</p>
                    <p className="text-xs text-gray-500 uppercase">{crypto.symbol}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold">{formatPrice(crypto.current_price)}</p>
                  <div className="flex items-center">
                    {crypto.price_change_percentage_24h >= 0 ? (
                      <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
                    )}
                    <span
                      className={`text-xs font-medium ${
                        crypto.price_change_percentage_24h >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-6 bg-white">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <Link href="/portfolio-calculator">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Calculator className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Calculator</p>
                  <p className="text-xs text-gray-500">Plan investments</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/risk-assessment">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Shield className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Risk Check</p>
                  <p className="text-xs text-gray-500">Assess profile</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/vp-vault">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Wallet className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">VP Vault</p>
                  <p className="text-xs text-gray-500">Secure storage</p>
                </div>
              </div>
            </Card>
          </Link>

          <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Crown className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Signals</p>
                  <p className="text-xs text-gray-500">Pro trading</p>
                </div>
              </div>
            </Card>
          </a>
        </div>
      </div>

      {/* Featured Services */}
      <div className="px-4 py-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Featured Services</h2>
        <div className="space-y-3">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">VP Crypto Control</p>
                  <p className="text-sm text-gray-500">Advanced trading tools</p>
                </div>
              </div>
              <Badge variant="secondary">Premium</Badge>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">Market Analysis</p>
                  <p className="text-sm text-gray-500">Professional insights</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">Portfolio Tracking</p>
                  <p className="text-sm text-gray-500">Real-time monitoring</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </div>
          </Card>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 py-6 bg-white">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-gray-900">50K+</p>
            <p className="text-sm text-gray-500">Active Users</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">€2.5B+</p>
            <p className="text-sm text-gray-500">Assets Managed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">25+</p>
            <p className="text-sm text-gray-500">Countries</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">99.9%</p>
            <p className="text-sm text-gray-500">Uptime</p>
          </div>
        </div>
      </div>
    </div>
  )
}
