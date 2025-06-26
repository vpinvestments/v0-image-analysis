"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { RefreshCw, TrendingUp, Users, DollarSign, Activity } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface TradingSession {
  id: string
  user_name: string
  user_email: string
  exchange: string
  symbol: string
  side: string
  quantity: number
  price: number
  total_value: number
  fees: number
  status: string
  executed_at: string
}

interface TradingStatistics {
  total_trades: number
  total_volume: number
  total_fees: number
  avg_trade_size: number
  active_traders: number
}

export function TradingManager() {
  const [sessions, setSessions] = useState<TradingSession[]>([])
  const [statistics, setStatistics] = useState<TradingStatistics>({
    total_trades: 0,
    total_volume: 0,
    total_fees: 0,
    avg_trade_size: 0,
    active_traders: 0,
  })
  const [loading, setLoading] = useState(true)

  const fetchTradingData = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/admin/trading")
      if (response.ok) {
        const data = await response.json()
        setSessions(data.sessions)
        setStatistics(data.statistics)
      }
    } catch (error) {
      console.error("Error fetching trading data:", error)
      toast({
        title: "Error",
        description: "Failed to fetch trading data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTradingData()
  }, [])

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

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Trades</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(statistics.total_trades)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(statistics.total_volume)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(statistics.total_fees)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Trade Size</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(statistics.avg_trade_size)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Traders</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(statistics.active_traders)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Trading Sessions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Trading Sessions</CardTitle>
              <CardDescription>Latest trading activity across all users</CardDescription>
            </div>
            <Button onClick={fetchTradingData} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {sessions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No trading sessions found</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Exchange</TableHead>
                  <TableHead>Symbol</TableHead>
                  <TableHead>Side</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Total Value</TableHead>
                  <TableHead>Fees</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.map((session) => (
                  <TableRow key={session.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{session.user_name}</div>
                        <div className="text-sm text-muted-foreground">{session.user_email}</div>
                      </div>
                    </TableCell>
                    <TableCell>{session.exchange}</TableCell>
                    <TableCell className="font-mono">{session.symbol}</TableCell>
                    <TableCell>
                      <Badge variant={session.side === "buy" ? "default" : "destructive"}>{session.side}</Badge>
                    </TableCell>
                    <TableCell>{session.quantity}</TableCell>
                    <TableCell>{formatCurrency(session.price)}</TableCell>
                    <TableCell>{formatCurrency(session.total_value)}</TableCell>
                    <TableCell>{formatCurrency(session.fees)}</TableCell>
                    <TableCell>
                      <Badge variant={session.status === "completed" ? "default" : "secondary"}>{session.status}</Badge>
                    </TableCell>
                    <TableCell>{new Date(session.executed_at).toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default TradingManager
