"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw, Users, TrendingUp, DollarSign, Activity } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

interface AnalyticsData {
  platformAnalytics: any[]
  userGrowth: any[]
  revenue: any[]
  tradingVolume: any[]
}

export function AnalyticsManager() {
  const [data, setData] = useState<AnalyticsData>({
    platformAnalytics: [],
    userGrowth: [],
    revenue: [],
    tradingVolume: [],
  })
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState(30)

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/admin/analytics?days=${timeframe}`)
      if (response.ok) {
        const analyticsData = await response.json()
        setData(analyticsData)
      }
    } catch (error) {
      console.error("Error fetching analytics data:", error)
      toast({
        title: "Error",
        description: "Failed to fetch analytics data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnalyticsData()
  }, [timeframe])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-US").format(num)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <RefreshCw className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  // Calculate totals from data
  const totalUsers = data.userGrowth.reduce((sum, item) => sum + (item.new_users || 0), 0)
  const totalRevenue = data.revenue.reduce((sum, item) => sum + (item.revenue || 0), 0)
  const totalVolume = data.tradingVolume.reduce((sum, item) => sum + (item.volume || 0), 0)
  const totalTrades = data.tradingVolume.reduce((sum, item) => sum + (item.trades || 0), 0)

  return (
    <div className="space-y-6">
      {/* Vercel Analytics Integration Info */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-800">Vercel Analytics Integration</CardTitle>
          <CardDescription className="text-blue-600">
            Vercel Analytics is already integrated into your application. View detailed analytics in your Vercel
            dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-blue-700">
            <p>• Page views and unique visitors are automatically tracked</p>
            <p>• Performance metrics and Core Web Vitals are monitored</p>
            <p>• Real-time analytics available in Vercel dashboard</p>
            <p>• Custom events can be tracked using the Analytics API</p>
          </div>
          <Button className="mt-4" variant="outline" asChild>
            <a href="https://vercel.com/analytics" target="_blank" rel="noopener noreferrer">
              View Vercel Analytics Dashboard
            </a>
          </Button>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Users ({timeframe}d)</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(totalUsers)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue ({timeframe}d)</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trading Volume ({timeframe}d)</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalVolume)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Trades ({timeframe}d)</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(totalTrades)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Button variant={timeframe === 7 ? "default" : "outline"} size="sm" onClick={() => setTimeframe(7)}>
            7 Days
          </Button>
          <Button variant={timeframe === 30 ? "default" : "outline"} size="sm" onClick={() => setTimeframe(30)}>
            30 Days
          </Button>
          <Button variant={timeframe === 90 ? "default" : "outline"} size="sm" onClick={() => setTimeframe(90)}>
            90 Days
          </Button>
        </div>
        <Button onClick={fetchAnalyticsData} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>New user registrations over time</CardDescription>
          </CardHeader>
          <CardContent>
            {data.userGrowth.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No user growth data available</div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data.userGrowth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="new_users" stroke="#8884d8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
            <CardDescription>Daily revenue from subscriptions</CardDescription>
          </CardHeader>
          <CardContent>
            {data.revenue.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No revenue data available</div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.revenue}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Bar dataKey="revenue" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Trading Volume Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Trading Volume</CardTitle>
            <CardDescription>Daily trading volume across all users</CardDescription>
          </CardHeader>
          <CardContent>
            {data.tradingVolume.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No trading volume data available</div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data.tradingVolume}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Line type="monotone" dataKey="volume" stroke="#ff7300" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Trade Count Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Trade Activity</CardTitle>
            <CardDescription>Number of trades executed daily</CardDescription>
          </CardHeader>
          <CardContent>
            {data.tradingVolume.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No trade activity data available</div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.tradingVolume}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="trades" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AnalyticsManager
