"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, X } from "lucide-react"

interface PositionsTableProps {
  positions: any[]
  credentials: any[]
}

export function PositionsTable({ positions, credentials }: PositionsTableProps) {
  const getExchangeName = (exchangeId: string) => {
    const cred = credentials.find((c) => c.id === exchangeId)
    return cred ? `${cred.exchange} (${cred.name})` : "Unknown"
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
    <Card>
      <CardHeader>
        <CardTitle>Active Positions</CardTitle>
        <CardDescription>Monitor your Bitcoin and Ethereum futures positions across all exchanges</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {positions.map((position) => (
            <div key={position.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{getExchangeIcon(position.exchangeId)}</span>
                  <div>
                    <h4 className="font-medium">{position.symbol}</h4>
                    <p className="text-sm text-gray-500">{getExchangeName(position.exchangeId)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={position.side === "long" ? "default" : "destructive"}>
                    {position.side === "long" ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {position.side.toUpperCase()}
                  </Badge>
                  <Badge variant="outline">{position.leverage}x</Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Size</p>
                  <p className="font-medium">${position.size.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Entry Price</p>
                  <p className="font-medium">${position.entryPrice.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Current Price</p>
                  <p className="font-medium">${position.currentPrice.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">PnL</p>
                  <p className={`font-medium ${position.pnl >= 0 ? "text-green-600" : "text-red-600"}`}>
                    ${position.pnl.toLocaleString()} ({position.pnlPercent.toFixed(2)}%)
                  </p>
                </div>
              </div>

              <div className="flex justify-end mt-3">
                <Button variant="outline" size="sm">
                  <X className="h-4 w-4 mr-1" />
                  Close Position
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
