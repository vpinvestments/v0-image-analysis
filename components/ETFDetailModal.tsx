"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, PieChart, AlertTriangle, RefreshCw, Info } from "lucide-react"

interface ETFDetails {
  ticker: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: string
  nav: number
  premium: number
  aum: string
  expenseRatio: string
  inceptionDate: string
  ytdReturn: string
  oneYearReturn: string
  threeYearReturn: string
  holdings: Array<{
    name: string
    weight: number
    shares?: number
  }>
  fundFacts: {
    cusip: string
    isin: string
    exchange: string
    currency: string
    dividendYield: string
    peRatio: string
    beta: string
  }
  description: string
  strategy: string
  risks: string[]
  fees: {
    managementFee: string
    totalExpenseRatio: string
    creationRedemptionFee: string
  }
  performance: {
    oneDay: string
    oneWeek: string
    oneMonth: string
    threeMonth: string
    sixMonth: string
    ytd: string
    oneYear: string
    threeYear: string
    fiveYear: string
  }
  lastUpdated: string
}

interface ETFDetailModalProps {
  isOpen: boolean
  onClose: () => void
  ticker: string
}

export default function ETFDetailModal({ isOpen, onClose, ticker }: ETFDetailModalProps) {
  const [etfData, setEtfData] = useState<ETFDetails | null>(null)
  const [loading, setLoading] = useState(false)
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null)

  const fetchETFData = async () => {
    if (!ticker) return

    setLoading(true)
    try {
      const response = await fetch(`/api/etf-details?ticker=${ticker}`)
      if (response.ok) {
        const data = await response.json()
        setEtfData(data)
        setLastRefresh(new Date())
      }
    } catch (error) {
      console.error("Error fetching ETF data:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isOpen && ticker) {
      fetchETFData()

      // Set up auto-refresh every 5 minutes
      const interval = setInterval(fetchETFData, 5 * 60 * 1000)

      return () => clearInterval(interval)
    }
  }, [isOpen, ticker])

  if (!etfData) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-center h-64">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  const isPositive = etfData.changePercent >= 0

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl">{etfData.name}</DialogTitle>
              <p className="text-gray-500 font-mono">{etfData.ticker}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchETFData}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </DialogHeader>

        {/* Price Header */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">${etfData.price}</div>
              <div className={`flex items-center gap-1 text-sm ${isPositive ? "text-green-600" : "text-red-600"}`}>
                {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {etfData.change >= 0 ? "+" : ""}
                {etfData.change} ({etfData.changePercent >= 0 ? "+" : ""}
                {etfData.changePercent}%)
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-sm text-gray-500">NAV</div>
              <div className="text-xl font-semibold">${etfData.nav}</div>
              <div className="text-sm text-gray-500">Premium: {etfData.premium}%</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-sm text-gray-500">Volume</div>
              <div className="text-xl font-semibold">{etfData.volume.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-sm text-gray-500">AUM</div>
              <div className="text-xl font-semibold">{etfData.aum}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="fees">Fees & Facts</TabsTrigger>
            <TabsTrigger value="risks">Risks</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  Fund Description
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{etfData.description}</p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Investment Strategy</h4>
                  <p className="text-sm text-gray-700">{etfData.strategy}</p>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Key Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Expense Ratio</span>
                    <span className="font-medium">{etfData.expenseRatio}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Inception Date</span>
                    <span className="font-medium">{new Date(etfData.inceptionDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Exchange</span>
                    <span className="font-medium">{etfData.fundFacts.exchange}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Beta</span>
                    <span className="font-medium">{etfData.fundFacts.beta}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Returns</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">YTD</span>
                    <Badge variant={etfData.ytdReturn.includes("+") ? "default" : "destructive"}>
                      {etfData.ytdReturn}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">1 Year</span>
                    <Badge variant={etfData.oneYearReturn.includes("+") ? "default" : "destructive"}>
                      {etfData.oneYearReturn}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">3 Year</span>
                    <Badge variant={etfData.threeYearReturn.includes("+") ? "default" : "destructive"}>
                      {etfData.threeYearReturn}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="holdings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Top Holdings
                </CardTitle>
                <CardDescription>As of {new Date(etfData.lastUpdated).toLocaleDateString()}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {etfData.holdings.map((holding, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{holding.name}</span>
                        <span className="text-sm text-gray-500">{holding.weight}%</span>
                      </div>
                      <Progress value={holding.weight} className="h-2" />
                      {holding.shares && (
                        <div className="text-xs text-gray-500">Shares: {holding.shares.toLocaleString()}</div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Performance History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(etfData.performance).map(([period, return_]) => (
                    <div key={period} className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm text-gray-500 capitalize">{period.replace(/([A-Z])/g, " $1").trim()}</div>
                      <div
                        className={`text-lg font-semibold ${return_.includes("+") ? "text-green-600" : return_.includes("-") ? "text-red-600" : "text-gray-600"}`}
                      >
                        {return_}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fees" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Fee Structure</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Management Fee</span>
                    <span className="font-medium">{etfData.fees.managementFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Total Expense Ratio</span>
                    <span className="font-medium">{etfData.fees.totalExpenseRatio}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Creation/Redemption Fee</span>
                    <span className="font-medium">{etfData.fees.creationRedemptionFee}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fund Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">CUSIP</span>
                    <span className="font-mono text-sm">{etfData.fundFacts.cusip}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">ISIN</span>
                    <span className="font-mono text-sm">{etfData.fundFacts.isin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Currency</span>
                    <span className="font-medium">{etfData.fundFacts.currency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Dividend Yield</span>
                    <span className="font-medium">{etfData.fundFacts.dividendYield}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="risks" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Risk Factors
                </CardTitle>
                <CardDescription>Important risks to consider before investing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {etfData.risks.map((risk, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{risk}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t text-sm text-gray-500">
          <span>Last updated: {lastRefresh ? lastRefresh.toLocaleTimeString() : "Loading..."}</span>
          <span>Data refreshes every 5 minutes</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
