"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2, TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from "lucide-react"

interface TradingInterfaceProps {
  credentials: any[]
  onTradeExecuted: () => void
}

export function TradingInterface({ credentials, onTradeExecuted }: TradingInterfaceProps) {
  const [selectedExchanges, setSelectedExchanges] = useState<string[]>([])
  const [tradeData, setTradeData] = useState({
    symbol: "BTCUSDT",
    side: "long",
    orderType: "market",
    quantity: "",
    price: "",
    leverage: "10",
    stopLoss: "",
    takeProfit: "",
  })
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<any[]>([])
  const [error, setError] = useState("")

  const handleExchangeToggle = (exchangeId: string, checked: boolean) => {
    if (checked) {
      setSelectedExchanges((prev) => [...prev, exchangeId])
    } else {
      setSelectedExchanges((prev) => prev.filter((id) => id !== exchangeId))
    }
  }

  const handleExecuteTrade = async () => {
    if (selectedExchanges.length === 0) {
      setError("Please select at least one exchange")
      return
    }

    if (!tradeData.quantity) {
      setError("Please enter quantity")
      return
    }

    setLoading(true)
    setError("")
    setResults([])

    try {
      const response = await fetch("/api/trading/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          exchangeIds: selectedExchanges,
          ...tradeData,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setResults(data.results)
        onTradeExecuted()
      } else {
        setError(data.error || "Failed to execute trades")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const getExchangeIcon = (exchange: string) => {
    const icons = {
      binance: "🟡",
      kucoin: "🟢",
      okx: "⚫",
    }
    return icons[exchange as keyof typeof icons] || "📈"
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Multi-Exchange Futures Trading</CardTitle>
          <CardDescription>
            Execute Bitcoin and Ethereum futures trades across multiple exchanges simultaneously
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Exchange Selection */}
          <div>
            <Label className="text-base font-medium mb-3 block">Select Exchanges</Label>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {credentials.map((cred) => (
                <div key={cred.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <Checkbox
                    id={cred.id}
                    checked={selectedExchanges.includes(cred.id)}
                    onCheckedChange={(checked) => handleExchangeToggle(cred.id, checked as boolean)}
                  />
                  <div className="flex items-center space-x-2 flex-1">
                    <span className="text-lg">{getExchangeIcon(cred.exchange)}</span>
                    <div>
                      <label htmlFor={cred.id} className="font-medium capitalize cursor-pointer">
                        {cred.exchange}
                      </label>
                      <p className="text-sm text-gray-500">{cred.name}</p>
                    </div>
                  </div>
                  {cred.sandbox && (
                    <Badge variant="secondary" className="text-xs">
                      Sandbox
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Tabs defaultValue="basic" className="space-y-4">
            <TabsList>
              <TabsTrigger value="basic">Basic Order</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label htmlFor="symbol">Symbol</Label>
                  <Select
                    value={tradeData.symbol}
                    onValueChange={(value) => setTradeData((prev) => ({ ...prev, symbol: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BTCUSDT">BTC/USDT Futures</SelectItem>
                      <SelectItem value="ETHUSDT">ETH/USDT Futures</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="side">Side</Label>
                  <Select
                    value={tradeData.side}
                    onValueChange={(value) => setTradeData((prev) => ({ ...prev, side: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="long">
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span>Long</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="short">
                        <div className="flex items-center space-x-2">
                          <TrendingDown className="h-4 w-4 text-red-500" />
                          <span>Short</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity (USDT)</Label>
                  <Input
                    id="quantity"
                    type="number"
                    placeholder="100"
                    value={tradeData.quantity}
                    onChange={(e) => setTradeData((prev) => ({ ...prev, quantity: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="leverage">Leverage</Label>
                  <Select
                    value={tradeData.leverage}
                    onValueChange={(value) => setTradeData((prev) => ({ ...prev, leverage: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1x</SelectItem>
                      <SelectItem value="2">2x</SelectItem>
                      <SelectItem value="5">5x</SelectItem>
                      <SelectItem value="10">10x</SelectItem>
                      <SelectItem value="20">20x</SelectItem>
                      <SelectItem value="50">50x</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="orderType">Order Type</Label>
                  <Select
                    value={tradeData.orderType}
                    onValueChange={(value) => setTradeData((prev) => ({ ...prev, orderType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="market">Market</SelectItem>
                      <SelectItem value="limit">Limit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {tradeData.orderType === "limit" && (
                  <div className="space-y-2">
                    <Label htmlFor="price">Price</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="45000"
                      value={tradeData.price}
                      onChange={(e) => setTradeData((prev) => ({ ...prev, price: e.target.value }))}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="stopLoss">Stop Loss</Label>
                  <Input
                    id="stopLoss"
                    type="number"
                    placeholder="Optional"
                    value={tradeData.stopLoss}
                    onChange={(e) => setTradeData((prev) => ({ ...prev, stopLoss: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="takeProfit">Take Profit</Label>
                  <Input
                    id="takeProfit"
                    type="number"
                    placeholder="Optional"
                    value={tradeData.takeProfit}
                    onChange={(e) => setTradeData((prev) => ({ ...prev, takeProfit: e.target.value }))}
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {error && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex justify-center">
            <Button
              onClick={handleExecuteTrade}
              disabled={loading || selectedExchanges.length === 0}
              size="lg"
              className="min-w-[200px]"
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading
                ? "Executing Trades..."
                : `Execute on ${selectedExchanges.length} Exchange${selectedExchanges.length !== 1 ? "s" : ""}`}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Trade Results */}
      {results.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Trade Execution Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {results.map((result, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{getExchangeIcon(result.exchange)}</span>
                    <div>
                      <p className="font-medium capitalize">{result.exchange}</p>
                      <p className="text-sm text-gray-500">{result.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {result.status === "fulfilled" ? (
                      <>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          Success
                        </Badge>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                        <Badge variant="destructive">Failed</Badge>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
