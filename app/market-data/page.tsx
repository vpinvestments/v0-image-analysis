import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { TrendingUp, TrendingDown, Activity, BarChart3, Globe, Zap } from "lucide-react"

export default function MarketDataPage() {
  const marketData = [
    { symbol: "AAPL", name: "Apple Inc.", price: "$175.43", change: "+2.34%", changeValue: "+4.01", trend: "up" },
    {
      symbol: "GOOGL",
      name: "Alphabet Inc.",
      price: "$2,847.92",
      change: "+1.87%",
      changeValue: "+52.34",
      trend: "up",
    },
    { symbol: "TSLA", name: "Tesla Inc.", price: "$248.50", change: "-1.23%", changeValue: "-3.09", trend: "down" },
    { symbol: "MSFT", name: "Microsoft Corp.", price: "$378.85", change: "+0.95%", changeValue: "+3.57", trend: "up" },
    {
      symbol: "AMZN",
      name: "Amazon.com Inc.",
      price: "$3,127.45",
      change: "+2.15%",
      changeValue: "+65.89",
      trend: "up",
    },
    { symbol: "NVDA", name: "NVIDIA Corp.", price: "$875.30", change: "+4.67%", changeValue: "+39.02", trend: "up" },
  ]

  const indices = [
    { name: "S&P 500", value: "4,567.89", change: "+1.24%", trend: "up" },
    { name: "NASDAQ", value: "14,234.56", change: "+1.87%", trend: "up" },
    { name: "DOW JONES", value: "34,567.12", change: "+0.95%", trend: "up" },
    { name: "RUSSELL 2000", value: "1,987.45", change: "-0.34%", trend: "down" },
  ]

  const cryptoData = [
    { symbol: "BTC", name: "Bitcoin", price: "$67,234.50", change: "+3.45%", trend: "up" },
    { symbol: "ETH", name: "Ethereum", price: "$3,456.78", change: "+2.87%", trend: "up" },
    { symbol: "ADA", name: "Cardano", price: "$0.4567", change: "-1.23%", trend: "down" },
    { symbol: "SOL", name: "Solana", price: "$98.76", change: "+5.67%", trend: "up" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <Navigation />

      <main className="relative py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Market Data</h1>
                <p className="text-slate-300">Real-time market data powered by quantum analytics</p>
              </div>
              <div className="flex items-center space-x-4">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  <Activity className="w-4 h-4 mr-2" />
                  Live Data
                </Badge>
                <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                  <Zap className="w-4 h-4 mr-2" />
                  Get Alerts
                </Button>
              </div>
            </div>
          </div>

          {/* Market Indices */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {indices.map((index, i) => (
              <Card
                key={i}
                className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold">{index.name}</h3>
                    {index.trend === "up" ? (
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{index.value}</div>
                  <div className={`text-sm ${index.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                    {index.change}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Stocks */}
            <div className="lg:col-span-2">
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-cyan-400" />
                    Top Stocks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {marketData.map((stock, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center">
                            <span className="text-cyan-400 font-bold text-sm">{stock.symbol}</span>
                          </div>
                          <div>
                            <div className="text-white font-semibold">{stock.symbol}</div>
                            <div className="text-slate-400 text-sm">{stock.name}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-semibold">{stock.price}</div>
                          <div
                            className={`text-sm flex items-center ${
                              stock.trend === "up" ? "text-green-400" : "text-red-400"
                            }`}
                          >
                            {stock.trend === "up" ? (
                              <TrendingUp className="w-4 h-4 mr-1" />
                            ) : (
                              <TrendingDown className="w-4 h-4 mr-1" />
                            )}
                            {stock.change}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Crypto */}
            <div>
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50 mb-6">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Globe className="w-5 h-5 mr-2 text-orange-400" />
                    Cryptocurrency
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cryptoData.map((crypto, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-full flex items-center justify-center">
                            <span className="text-orange-400 font-bold text-xs">{crypto.symbol}</span>
                          </div>
                          <div>
                            <div className="text-white text-sm font-semibold">{crypto.symbol}</div>
                            <div className="text-slate-400 text-xs">{crypto.name}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-white text-sm font-semibold">{crypto.price}</div>
                          <div className={`text-xs ${crypto.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                            {crypto.change}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Market Status */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Market Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">NYSE</span>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Open</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">NASDAQ</span>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Open</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Crypto</span>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">24/7</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Forex</span>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">24/5</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
