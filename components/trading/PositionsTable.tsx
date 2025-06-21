"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TrendingUp, TrendingDown, X, RefreshCw } from "lucide-react"

interface Position {
  id: string
  exchangeId: string
  symbol: string
  side: "long" | "short"
  size: number
  entryPrice: number
  currentPrice: number
  pnl: number
  pnlPercent: number
  margin: number
  leverage: number
  createdAt: Date
  updatedAt: Date
}

interface PositionsTableProps {
  positions: Position[]
  credentials: any[]
}

export function PositionsTable({ positions, credentials }: PositionsTableProps) {
  const [loading, setLoading] = useState(false)

  const getExchangeName = (exchangeId: string) => {
    const cred = credentials.find((c) => c.id === exchangeId)
    return cred ? `${cred.exchange} (${cred.name})` : "Unknown Exchange"
  }

  const getExchangeIcon = (exchangeId: string) => {
    const cred = credentials.find((c) => c.id === exchangeId)
    if (!cred) return "📈"

    const icons = {
      binance: "🟡",
      kucoin: "🟢",
      okx: "⚫",
    }
    return icons[cred.exchange as keyof typeof icons] || "📈"
  }

  const handleClosePosition = async (positionId: string) => {
    if (!confirm("Are you sure you want to close this position?")) {
      return
    }

    setLoading(true)
    try {
      // Mock close position - in real implementation, this would call the exchange API
      console.log("Closing position:", positionId)
      await new Promise((resolve) => setTimeout(resolve, 2000)) // Simulate API call
      alert("Position closed successfully!")
    } catch (error) {
      console.error("Error closing position:", error)
      alert("Failed to close position")
    } finally {
      setLoading(false)
    }
  }

  const handleRefreshPrices = async () => {
    setLoading(true)
    try {
      // Mock price refresh - in real implementation, this would fetch current prices
      console.log("Refreshing prices...")
      await new Promise((resolve) => setTimeout(resolve, 1500))
      alert("Prices refreshed!")
    } catch (error) {
      console.error("Error refreshing prices:", error)
    } finally {
      setLoading(false)
    }
  }

  const totalPnL = positions.reduce((sum, pos) => sum + pos.pnl, 0)
  const totalMargin = positions.reduce((sum, pos) => sum + pos.margin, 0)

  if (positions.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <TrendingUp className="h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No active positions</h3>
          <p className="text-gray-500 text-center">Your futures positions will appear here once you start trading</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total P&L</p>
                <p className={`text-2xl font-bold ${totalPnL >= 0 ? "text-green-600" : "text-red-600"}`}>
                  ${totalPnL >= 0 ? "+" : ""}${totalPnL.toFixed(2)}
                </p>
              </div>
              {totalPnL >= 0 ? (
                <TrendingUp className="h-8 w-8 text-green-500" />
              ) : (
                <TrendingDown className="h-8 w-8 text-red-500" />
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Margin</p>
              <p className="text-2xl font-bold text-gray-900">${totalMargin.toFixed(2)}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Positions</p>
              <p className="text-2xl font-bold text-gray-900">{positions.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Positions Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Active Positions</CardTitle>
              <CardDescription>Monitor and manage your futures positions across all exchanges</CardDescription>
            </div>
            <Button onClick={handleRefreshPrices} disabled={loading} variant="outline">
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh Prices
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Exchange</TableHead>
                  <TableHead>Symbol</TableHead>
                  <TableHead>Side</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Entry Price</TableHead>
                  <TableHead>Current Price</TableHead>
                  <TableHead>P&L</TableHead>
                  <TableHead>Margin</TableHead>
                  <TableHead>Leverage</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {positions.map((position) => (
                  <TableRow key={position.id}>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{getExchangeIcon(position.exchangeId)}</span>
                        <span className="text-sm">{getExchangeName(position.exchangeId)}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{position.symbol}</TableCell>
                    <TableCell>
                      <Badge
                        variant={position.side === "long" ? "default" : "destructive"}
                        className="flex items-center space-x-1 w-fit"
                      >
                        {position.side === "long" ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        <span className="capitalize">{position.side}</span>
                      </Badge>
                    </TableCell>
                    <TableCell>{position.size}</TableCell>
                    <TableCell>${position.entryPrice.toFixed(2)}</TableCell>
                    <TableCell>${position.currentPrice.toFixed(2)}</TableCell>
                    <TableCell>
                      <div className={position.pnl >= 0 ? "text-green-600" : "text-red-600"}>
                        <div className="font-medium">
                          ${position.pnl >= 0 ? "+" : ""}
                          {position.pnl.toFixed(2)}
                        </div>
                        <div className="text-xs">
                          ({position.pnl >= 0 ? "+" : ""}
                          {position.pnlPercent.toFixed(2)}%)
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>${position.margin.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{position.leverage}x</Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleClosePosition(position.id)}
                        disabled={loading}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="h-3 w-3 mr-1" />
                        Close
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
