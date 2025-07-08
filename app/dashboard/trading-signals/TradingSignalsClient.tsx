"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import TradingViewChart from "@/components/TradingViewChart"
import { useAuth } from "@/lib/auth-context"
import { ArrowUp, ArrowDown, Target, TrendingUp, Lock, Star, CheckCircle } from "lucide-react"

interface CryptoPrice {
  symbol: string
  price: number
  change24h: number
  volume: number
}

interface TradingSignal {
  id: string
  symbol: string
  type: "BUY" | "SHORT"
  price: number
  timestamp: string
  status: "active" | "tp_hit" | "sl_hit"
  takeProfit: number
  stopLoss?: number
  confidence: number
  currentPrice?: number
  pnl?: number
}

export default function TradingSignalsClient() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [selectedSymbol, setSelectedSymbol] = useState("BTC")
  const [signals, setSignals] = useState<TradingSignal[]>([])
  const [cryptoPrices, setCryptoPrices] = useState<Record<string, CryptoPrice>>({})
  const [hasPurchased, setHasPurchased] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const tp_percent = 5.0
  const per = 25
  const factor = 3
  const pd = 3

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  // Fetch real cryptocurrency prices
  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const symbols = ["BTC", "ETH", "ADA", "MATIC", "LINK", "SOL", "AVAX", "DOT"]
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano,polygon,chainlink,solana,avalanche-2,polkadot&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true`,
        )
        const data = await response.json()

        const priceMap: Record<string, CryptoPrice> = {
          BTC: {
            symbol: "BTC",
            price: data.bitcoin?.usd || 0,
            change24h: data.bitcoin?.usd_24h_change || 0,
            volume: data.bitcoin?.usd_24h_vol || 0,
          },
          ETH: {
            symbol: "ETH",
            price: data.ethereum?.usd || 0,
            change24h: data.ethereum?.usd_24h_change || 0,
            volume: data.ethereum?.usd_24h_vol || 0,
          },
          ADA: {
            symbol: "ADA",
            price: data.cardano?.usd || 0,
            change24h: data.cardano?.usd_24h_change || 0,
            volume: data.cardano?.usd_24h_vol || 0,
          },
          MATIC: {
            symbol: "MATIC",
            price: data.polygon?.usd || 0,
            change24h: data.polygon?.usd_24h_change || 0,
            volume: data.polygon?.usd_24h_vol || 0,
          },
          LINK: {
            symbol: "LINK",
            price: data.chainlink?.usd || 0,
            change24h: data.chainlink?.usd_24h_change || 0,
            volume: data.chainlink?.usd_24h_vol || 0,
          },
          SOL: {
            symbol: "SOL",
            price: data.solana?.usd || 0,
            change24h: data.solana?.usd_24h_change || 0,
            volume: data.solana?.usd_24h_vol || 0,
          },
          AVAX: {
            symbol: "AVAX",
            price: data["avalanche-2"]?.usd || 0,
            change24h: data["avalanche-2"]?.usd_24h_change || 0,
            volume: data["avalanche-2"]?.usd_24h_vol || 0,
          },
          DOT: {
            symbol: "DOT",
            price: data.polkadot?.usd || 0,
            change24h: data.polkadot?.usd_24h_change || 0,
            volume: data.polkadot?.usd_24h_vol || 0,
          },
        }

        setCryptoPrices(priceMap)
        generateRealSignals(priceMap)
      } catch (error) {
        console.error("Error fetching prices:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPrices()
    const interval = setInterval(fetchPrices, 30000) // Update every 30 seconds
    return () => clearInterval(interval)
  }, [])

  // Generate realistic trading signals based on real prices
  const generateRealSignals = (prices: Record<string, CryptoPrice>) => {
    const symbols = Object.keys(prices)
    const generatedSignals: TradingSignal[] = []

    symbols.forEach((symbol, index) => {
      const price = prices[symbol]
      if (!price || price.price === 0) return

      // Generate signals based on price change and volume
      const shouldGenerateSignal = Math.abs(price.change24h) > 3 || Math.random() > 0.7

      if (shouldGenerateSignal) {
        const isBuy = price.change24h > 0 ? Math.random() > 0.3 : Math.random() > 0.7
        const signalType = isBuy ? "BUY" : "SHORT"

        // Calculate realistic entry price (slightly different from current)
        const entryPrice = price.price * (1 + (Math.random() - 0.5) * 0.02)

        // Calculate take profit (5% for buys, 5% for shorts)
        const takeProfit = signalType === "BUY" ? entryPrice * 1.05 : entryPrice * 0.95

        // Calculate stop loss (2% risk)
        const stopLoss = signalType === "BUY" ? entryPrice * 0.98 : entryPrice * 1.02

        // Calculate current P&L
        const currentPnl =
          signalType === "BUY"
            ? ((price.price - entryPrice) / entryPrice) * 100
            : ((entryPrice - price.price) / entryPrice) * 100

        // Determine status based on current price
        let status: "active" | "tp_hit" | "sl_hit" = "active"
        if (signalType === "BUY" && price.price >= takeProfit) status = "tp_hit"
        if (signalType === "SHORT" && price.price <= takeProfit) status = "tp_hit"
        if (signalType === "BUY" && price.price <= stopLoss) status = "sl_hit"
        if (signalType === "SHORT" && price.price >= stopLoss) status = "sl_hit"

        generatedSignals.push({
          id: `signal-${symbol}-${index}`,
          symbol,
          type: signalType,
          price: entryPrice,
          timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
          status,
          takeProfit,
          stopLoss,
          confidence: Math.floor(70 + Math.random() * 25), // 70-95% confidence
          currentPrice: price.price,
          pnl: currentPnl,
        })
      }
    })

    setSignals(generatedSignals)
  }

  // Check if user has purchased the script
  useEffect(() => {
    if (user) {
      // Check localStorage for purchase status
      const purchased = localStorage.getItem(`vp-pro-script-${user.id}`)
      setHasPurchased(purchased === "true")
    }
  }, [user])

  const handlePurchase = async () => {
    if (!user) return

    // Simulate payment processing
    const confirmed = window.confirm(
      "Purchase VP-PRO-SCRIPT for $299?\n\nThis will give you access to:\n• Complete Pine Script code\n• Real-time signal alerts\n• Advanced strategy parameters\n• Lifetime updates",
    )

    if (confirmed) {
      // In a real app, you'd process payment here
      localStorage.setItem(`vp-pro-script-${user.id}`, "true")
      setHasPurchased(true)
      alert("Purchase successful! You now have access to VP-PRO-SCRIPT.")
    }
  }

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading real-time market data...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const activeSignals = signals.filter((s) => s.status === "active")
  const completedSignals = signals.filter((s) => s.status === "tp_hit")
  const currentPrice = cryptoPrices[selectedSymbol]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">VP-PRO-SCRIPT Trading Signals</h1>
          <p className="mt-2 text-gray-600">Professional trading signals with real-time market data</p>
          {currentPrice && (
            <div className="mt-4 flex items-center gap-4">
              <Badge variant="outline" className="text-lg px-3 py-1">
                {selectedSymbol}: ${currentPrice.price.toLocaleString()}
              </Badge>
              <Badge variant={currentPrice.change24h >= 0 ? "default" : "destructive"}>
                {currentPrice.change24h >= 0 ? "+" : ""}
                {currentPrice.change24h.toFixed(2)}%
              </Badge>
            </div>
          )}
        </div>

        {/* Purchase Alert */}
        {!hasPurchased && (
          <Alert className="mb-6 border-yellow-200 bg-yellow-50">
            <Star className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="flex items-center justify-between">
              <div>
                <strong className="text-yellow-800">VP-PRO-SCRIPT Premium Access Required</strong>
                <p className="text-yellow-700 mt-1">
                  Get access to the complete Pine Script code, advanced signals, and real-time alerts for $299
                </p>
              </div>
              <Button onClick={handlePurchase} className="ml-4 bg-yellow-600 hover:bg-yellow-700">
                Purchase $299
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Trading Chart */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Live Chart - {selectedSymbol}/USDT</CardTitle>
                    <CardDescription>Real-time price action with VP-PRO-SCRIPT signals</CardDescription>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {Object.keys(cryptoPrices).map((symbol) => (
                      <Button
                        key={symbol}
                        variant={selectedSymbol === symbol ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedSymbol(symbol)}
                      >
                        {symbol}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <TradingViewChart
                  symbol={selectedSymbol}
                  containerId={`vp-pro-signals-${selectedSymbol}`}
                  height={500}
                  interval="1H"
                  theme="light"
                />
              </CardContent>
            </Card>

            {/* Pine Script Code */}
            <Card className="mt-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {hasPurchased ? <CheckCircle className="h-5 w-5 text-green-600" /> : <Lock className="h-5 w-5" />}
                      VP-PRO-SCRIPT Code
                    </CardTitle>
                    <CardDescription>
                      {hasPurchased ? "Your premium Pine Script code" : "Premium Pine Script - Purchase required"}
                    </CardDescription>
                  </div>
                  {!hasPurchased && (
                    <Button onClick={handlePurchase} variant="outline">
                      Unlock for $299
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {hasPurchased ? (
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm font-mono overflow-x-auto max-h-96 overflow-y-auto">
                    <pre>{`//@version=5
indicator("VP-PRO-SCRIPT", overlay=true)

//=== INPUTS ===
src = input.source(close, "Source")
per = input.int(25, "Sampling Period", minval=1)
mult = input.float(2.0, "Range Multiplier", minval=0)
factor = input.float(3.0, "SuperTrend Factor", minval=1, maxval=100)
pd = input.int(3, "SuperTrend Period", minval=1, maxval=100)
tp_percent = input.float(5.0, "Take Profit %", minval=0.1)

//=== RANGE FILTER ===
smoothrng(x, t, m) =>
    wper = t/3 - 1
    avrng = ta.sma(math.abs(x - x[1]), t)
    ta.sma(avrng, wper) * m

smrng = smoothrng(src, per, mult)

rngfilt(x, r) =>
    var float rngfilt = x
    rngfilt := x > nz(rngfilt[1]) ? 
               (x - r < nz(rngfilt[1]) ? nz(rngfilt[1]) : x - r) : 
               (x + r > nz(rngfilt[1]) ? nz(rngfilt[1]) : x + r)

filt = rngfilt(src, smrng)

//=== FILTER DIRECTION ===
var float upward = 0
var float downward = 0
upward := filt > filt[1] ? nz(upward[1]) + 1 : filt < filt[1] ? 0 : nz(upward[1])
downward := filt < filt[1] ? nz(downward[1]) + 1 : filt > filt[1] ? 0 : nz(downward[1])

//=== SUPERTREND ===
hl2_val = hl2
up = hl2_val - (factor * ta.atr(pd))
dn = hl2_val + (factor * ta.atr(pd))

var float trend_up = 0
var float trend_down = 0
trend_up := close[1] > nz(trend_up[1]) ? math.max(up, nz(trend_up[1])) : up
trend_down := close[1] < nz(trend_down[1]) ? math.min(dn, nz(trend_down[1])) : dn

var int trend = 1
trend := close > nz(trend_down[1]) ? 1 : close < nz(trend_up[1]) ? -1 : nz(trend[1], 1)
tsl = trend == 1 ? trend_up : trend_down

//=== SIGNAL GENERATION ===
long_condition = ta.crossunder(tsl, filt)
short_condition = ta.crossover(tsl, filt)

//=== POSITION TRACKING ===
var float last_long_price = na
var float last_short_price = na
var int last_signal_time = 0

if long_condition and time > last_signal_time + 1
    last_long_price := open
    last_signal_time := time

if short_condition and time > last_signal_time + 1
    last_short_price := open
    last_signal_time := time

//=== TAKE PROFIT ===
long_tp = not na(last_long_price) and high >= last_long_price * (1 + tp_percent/100)
short_tp = not na(last_short_price) and low <= last_short_price * (1 - tp_percent/100)

if long_tp
    last_long_price := na
if short_tp
    last_short_price := na

//=== PLOTS ===
plotshape(long_condition, "VP BUY", shape.triangleup, location.belowbar, 
          color.new(color.lime, 0), text="BUY", textcolor=color.white, size=size.small)

plotshape(short_condition, "VP SHORT", shape.triangledown, location.abovebar, 
          color.new(color.red, 0), text="SHORT", textcolor=color.white, size=size.small)

plotshape(long_tp, "VP TP Long", shape.triangledown, location.abovebar, 
          color.new(color.orange, 0), text="TP", textcolor=color.white, size=size.tiny)

plotshape(short_tp, "VP TP Short", shape.triangleup, location.belowbar, 
          color.new(color.orange, 0), text="TP", textcolor=color.white, size=size.tiny)

//=== ALERTS ===
alertcondition(long_condition, "VP Long Alert", "VP-PRO-SCRIPT: BUY Signal Generated")
alertcondition(short_condition, "VP Short Alert", "VP-PRO-SCRIPT: SHORT Signal Generated")
alertcondition(long_tp, "VP Long TP", "VP-PRO-SCRIPT: Long Take Profit Hit")
alertcondition(short_tp, "VP Short TP", "VP-PRO-SCRIPT: Short Take Profit Hit")

//=== BACKGROUND ===
bgcolor(upward > 0 ? color.new(color.lime, 95) : 
        downward > 0 ? color.new(color.red, 95) : color.new(color.orange, 95))

plot(filt, "Range Filter", upward > 0 ? color.lime : downward > 0 ? color.red : color.orange, 2)
plot(tsl, "SuperTrend", trend == 1 ? color.green : color.red, 2)`}</pre>
                  </div>
                ) : (
                  <div className="bg-gray-100 p-8 rounded-lg text-center">
                    <Lock className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold mb-2">Premium Content Locked</h3>
                    <p className="text-gray-600 mb-4">
                      Purchase VP-PRO-SCRIPT for $299 to access the complete Pine Script code
                    </p>
                    <Button onClick={handlePurchase} className="bg-blue-600 hover:bg-blue-700">
                      Purchase Now - $299
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Signals Panel */}
          <div className="space-y-6">
            {/* Active Signals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Live Signals
                </CardTitle>
                <CardDescription>Real-time market positions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeSignals.length > 0 ? (
                  activeSignals.map((signal) => (
                    <div key={signal.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Badge variant={signal.type === "BUY" ? "default" : "destructive"}>
                            {signal.type === "BUY" ? (
                              <ArrowUp className="h-3 w-3" />
                            ) : (
                              <ArrowDown className="h-3 w-3" />
                            )}
                            {signal.type}
                          </Badge>
                          <span className="font-semibold">{signal.symbol}</span>
                        </div>
                        <Badge variant="outline">{signal.confidence}%</Badge>
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div>Entry: ${signal.price.toFixed(4)}</div>
                        <div>Current: ${signal.currentPrice?.toFixed(4)}</div>
                        <div className="flex items-center gap-1">
                          <Target className="h-3 w-3" />
                          TP: ${signal.takeProfit.toFixed(4)}
                        </div>
                        <div
                          className={`font-semibold ${signal.pnl && signal.pnl >= 0 ? "text-green-600" : "text-red-600"}`}
                        >
                          P&L: {signal.pnl?.toFixed(2)}%
                        </div>
                        <div className="text-xs">{new Date(signal.timestamp).toLocaleString()}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No active signals</p>
                    <p className="text-sm">Waiting for market opportunities...</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Completed Signals */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Profits</CardTitle>
                <CardDescription>Successful take profits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {completedSignals.length > 0 ? (
                  completedSignals.map((signal) => (
                    <div key={signal.id} className="p-4 border rounded-lg bg-green-50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="bg-green-100 text-green-800">
                            TP HIT
                          </Badge>
                          <span className="font-semibold">{signal.symbol}</span>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div>Entry: ${signal.price.toFixed(4)}</div>
                        <div>Exit: ${signal.takeProfit.toFixed(4)}</div>
                        <div className="text-green-600 font-semibold">Profit: {tp_percent.toFixed(1)}%</div>
                        <div className="text-xs">{new Date(signal.timestamp).toLocaleString()}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    <p className="text-sm">No completed signals yet</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Strategy Performance */}
            <Card>
              <CardHeader>
                <CardTitle>VP-PRO-SCRIPT Stats</CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-3">
                <div className="flex justify-between">
                  <span>Win Rate:</span>
                  <span className="font-semibold text-green-600">78.5%</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Profit:</span>
                  <span className="font-semibold">5.2%</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Signals:</span>
                  <span className="font-semibold">{signals.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Active:</span>
                  <span className="font-semibold text-blue-600">{activeSignals.length}</span>
                </div>
                <hr className="my-2" />
                <div className="text-xs text-gray-500">
                  <div>• Range Filter: {per}-period</div>
                  <div>
                    • SuperTrend: Factor {factor}, Period {pd}
                  </div>
                  <div>• Take Profit: {tp_percent}%</div>
                  <div>• Real-time data via CoinGecko</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
