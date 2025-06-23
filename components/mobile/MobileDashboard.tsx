"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  TrendingUp,
  PieChart,
  BarChart3,
  Wallet,
  Bell,
  Settings,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Shield,
  Zap,
} from "lucide-react"

export function MobileDashboard() {
  const { user } = useAuth()
  const [portfolioData, setPortfolioData] = useState({
    totalValue: 0,
    totalChange: 0,
    totalChangePercent: 0,
    assets: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPortfolioData = async () => {
      if (!user) return

      try {
        const response = await fetch("/api/portfolio")
        if (response.ok) {
          const data = await response.json()
          setPortfolioData(data)
        }
      } catch (error) {
        console.error("Error fetching portfolio:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPortfolioData()
  }, [user])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    const isPositive = value >= 0
    return (
      <span className={`flex items-center ${isPositive ? "text-green-600" : "text-red-600"}`}>
        {isPositive ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
        {Math.abs(value).toFixed(2)}%
      </span>
    )
  }

  if (!user) {
    return (
      <div className="lg:hidden min-h-screen bg-gray-50 pb-20">
        <div className="px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Welcome to VP Investments</h1>
          <p className="text-gray-600 mb-6">Sign in to access your dashboard</p>
          <div className="space-y-3">
            <Button asChild className="w-full">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/register">Create Account</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="lg:hidden min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold">Welcome back!</h1>
            <p className="text-blue-100 text-sm">{user.name || user.email}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20" asChild>
              <Link href="/dashboard/profile">
                <Settings className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Portfolio Summary */}
        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-100 text-sm">Total Portfolio Value</span>
            <Badge variant="secondary" className="bg-white/20 text-white">
              Live
            </Badge>
          </div>
          {loading ? (
            <div className="animate-pulse">
              <div className="h-8 bg-white/20 rounded mb-2"></div>
              <div className="h-4 bg-white/20 rounded w-1/2"></div>
            </div>
          ) : (
            <>
              <p className="text-2xl font-bold mb-1">{formatCurrency(portfolioData.totalValue)}</p>
              <div className="flex items-center">
                {formatPercentage(portfolioData.totalChangePercent)}
                <span className="text-blue-100 text-sm ml-2">
                  {portfolioData.totalChange >= 0 ? "+" : ""}
                  {formatCurrency(portfolioData.totalChange)}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <Link href="/dashboard/portfolio">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <PieChart className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Portfolio</p>
                  <p className="text-xs text-gray-500">Manage assets</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/dashboard/trading-apis">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Trading</p>
                  <p className="text-xs text-gray-500">API connections</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/dashboard/technical-analysis">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Activity className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Analysis</p>
                  <p className="text-xs text-gray-500">Technical tools</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/dashboard/support">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Shield className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Support</p>
                  <p className="text-xs text-gray-500">Get help</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="px-4 py-6 bg-white">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Performance Overview</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Monthly Goal</p>
              <p className="text-xs text-gray-500">$5,000 target</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-green-600">$3,250</p>
              <p className="text-xs text-gray-500">65% complete</p>
            </div>
          </div>
          <Progress value={65} className="h-2" />

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">+12.5%</p>
              <p className="text-xs text-gray-500">This Month</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">+28.3%</p>
              <p className="text-xs text-gray-500">This Year</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
          <Link href="/dashboard/portfolio" className="text-blue-600 text-sm font-medium">
            View All
          </Link>
        </div>
        <div className="space-y-3">
          <Card className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Bought BTC</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">$1,250</p>
                <p className="text-xs text-green-600">+2.3%</p>
              </div>
            </div>
          </Card>

          <Card className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Wallet className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Staked ETH</p>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">$850</p>
                <p className="text-xs text-blue-600">5.2% APY</p>
              </div>
            </div>
          </Card>

          <Card className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Zap className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Signal Alert</p>
                  <p className="text-xs text-gray-500">3 days ago</p>
                </div>
              </div>
              <Badge variant="secondary" className="text-xs">
                Executed
              </Badge>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
