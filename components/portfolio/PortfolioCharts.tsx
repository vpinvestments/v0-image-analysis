"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

interface Asset {
  symbol: string
  name: string
  holdings: number
  avgBuyPrice: number
  currentPrice: number
  value: number
  profitLoss: number
  profitLossPercent: number
  change24h: number
  change7d: number
  allocation: number
}

interface PortfolioData {
  totalValue: number
  totalCost: number
  totalProfitLoss: number
  totalProfitLossPercent: number
  dayChange: number
  dayChangePercent: number
  assets: Asset[]
  transactions: any[]
}

interface PortfolioChartsProps {
  portfolioData: PortfolioData | null
}

// Add this function after the interface definitions
function generatePortfolioHistory(portfolioData: PortfolioData | null, timeframe: string) {
  if (!portfolioData || portfolioData.totalValue === 0) {
    return []
  }

  const currentValue = portfolioData.totalValue
  const currentDate = new Date()
  const data = []

  // Generate mock historical data based on timeframe
  let points = 0
  let interval = 0

  switch (timeframe) {
    case "24h":
      points = 24
      interval = 60 * 60 * 1000 // 1 hour
      break
    case "7d":
      points = 7
      interval = 24 * 60 * 60 * 1000 // 1 day
      break
    case "30d":
      points = 30
      interval = 24 * 60 * 60 * 1000 // 1 day
      break
    case "90d":
      points = 90
      interval = 24 * 60 * 60 * 1000 // 1 day
      break
    case "all":
      points = 365
      interval = 24 * 60 * 60 * 1000 // 1 day
      break
    default:
      points = 7
      interval = 24 * 60 * 60 * 1000
  }

  // Generate historical points with some realistic variation
  for (let i = points - 1; i >= 0; i--) {
    const date = new Date(currentDate.getTime() - i * interval)

    // Create realistic price movement (random walk with slight upward trend)
    const randomFactor = 0.95 + Math.random() * 0.1 // ±5% variation
    const trendFactor = 1 + i * 0.001 // Slight downward trend going back in time
    const historicalValue = currentValue * randomFactor * trendFactor

    data.push({
      date: date.toISOString(),
      value: Math.round(historicalValue * 100) / 100,
    })
  }

  return data
}

export default function PortfolioCharts({ portfolioData }: PortfolioChartsProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState("7d")

  const timeframes = [
    { label: "24h", value: "24h" },
    { label: "7d", value: "7d" },
    { label: "30d", value: "30d" },
    { label: "90d", value: "90d" },
    { label: "All", value: "all" },
  ]

  if (!portfolioData || portfolioData.assets.length === 0) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Portfolio History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-gray-500">
              <p>No data to display. Add transactions to see your portfolio history.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-gray-500">
              <p>No assets to display</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Portfolio History Chart */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Portfolio History</CardTitle>
            <div className="flex space-x-1">
              {timeframes.map((timeframe) => (
                <Button
                  key={timeframe.value}
                  variant={selectedTimeframe === timeframe.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTimeframe(timeframe.value)}
                >
                  {timeframe.label}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Replace the placeholder div with this real chart implementation */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={generatePortfolioHistory(portfolioData, selectedTimeframe)}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => {
                    const date = new Date(value)
                    return selectedTimeframe === "24h"
                      ? date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                      : date.toLocaleDateString([], { month: "short", day: "numeric" })
                  }}
                />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const date = new Date(label)
                      return (
                        <div className="bg-white p-3 border rounded-lg shadow-lg">
                          <p className="text-sm text-gray-600 mb-1">
                            {selectedTimeframe === "24h" ? date.toLocaleString() : date.toLocaleDateString()}
                          </p>
                          <p className="font-semibold text-blue-600">
                            Portfolio Value: ${payload[0].value?.toLocaleString()}
                          </p>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: "#2563eb" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Allocation Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Allocation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Simple allocation display */}
            <div className="space-y-3">
              {portfolioData.assets.slice(0, 5).map((asset, index) => (
                <div key={asset.symbol} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor: `hsl(${(index * 360) / portfolioData.assets.length}, 70%, 50%)`,
                      }}
                    />
                    <span className="font-medium">{asset.symbol}</span>
                  </div>
                  <Badge variant="outline">{asset.allocation.toFixed(1)}%</Badge>
                </div>
              ))}
            </div>

            {/* Visual representation */}
            <div className="mt-6">
              <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold">{portfolioData.assets.length}</div>
                  <div className="text-xs text-gray-500">Assets</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
