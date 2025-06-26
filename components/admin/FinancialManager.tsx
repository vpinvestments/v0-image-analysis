"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { RefreshCw, DollarSign, TrendingUp, Users, Wallet } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface FinancialOverview {
  total_aum: number
  total_deposits: number
  total_withdrawals: number
  total_volume: number
  total_fees: number
  total_pnl: number
  total_users: number
}

interface SubscriptionRevenue {
  subscription_type: string
  subscriber_count: number
  total_revenue: number
  avg_revenue: number
}

interface PortfolioData {
  user_id: string
  user_name: string
  user_email: string
  total_portfolio_value: number
  total_deposits: number
  total_withdrawals: number
  profit_loss: number
}

export function FinancialManager() {
  const [overview, setOverview] = useState<FinancialOverview>({
    total_aum: 0,
    total_deposits: 0,
    total_withdrawals: 0,
    total_volume: 0,
    total_fees: 0,
    total_pnl: 0,
    total_users: 0,
  })
  const [subscriptionRevenue, setSubscriptionRevenue] = useState<SubscriptionRevenue[]>([])
  const [portfolioData, setPortfolioData] = useState<PortfolioData[]>([])
  const [loading, setLoading] = useState(true)

  const fetchFinancialData = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/admin/financial")
      if (response.ok) {
        const data = await response.json()
        setOverview(data.overview)
        setSubscriptionRevenue(data.subscriptionRevenue)
        setPortfolioData(data.portfolioData)
      }
    } catch (error) {
      console.error("Error fetching financial data:", error)
      toast({
        title: "Error",
        description: "Failed to fetch financial data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFinancialData()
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
      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total AUM</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(overview.total_aum)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Deposits</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(overview.total_deposits)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(overview.total_fees)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(overview.total_users)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Subscription Revenue */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Subscription Revenue</CardTitle>
              <CardDescription>Revenue breakdown by subscription type</CardDescription>
            </div>
            <Button onClick={fetchFinancialData} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {subscriptionRevenue.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No subscription revenue data found</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subscription Type</TableHead>
                  <TableHead>Subscribers</TableHead>
                  <TableHead>Total Revenue</TableHead>
                  <TableHead>Average Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subscriptionRevenue.map((sub) => (
                  <TableRow key={sub.subscription_type}>
                    <TableCell className="font-medium">{sub.subscription_type}</TableCell>
                    <TableCell>{formatNumber(sub.subscriber_count)}</TableCell>
                    <TableCell>{formatCurrency(sub.total_revenue)}</TableCell>
                    <TableCell>{formatCurrency(sub.avg_revenue)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Top User Portfolios */}
      <Card>
        <CardHeader>
          <CardTitle>Top User Portfolios</CardTitle>
          <CardDescription>Users with highest portfolio values</CardDescription>
        </CardHeader>
        <CardContent>
          {portfolioData.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No portfolio data found</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Portfolio Value</TableHead>
                  <TableHead>Total Deposits</TableHead>
                  <TableHead>Total Withdrawals</TableHead>
                  <TableHead>P&L</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {portfolioData.slice(0, 10).map((portfolio) => (
                  <TableRow key={portfolio.user_id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{portfolio.user_name}</div>
                        <div className="text-sm text-muted-foreground">{portfolio.user_email}</div>
                      </div>
                    </TableCell>
                    <TableCell>{formatCurrency(portfolio.total_portfolio_value)}</TableCell>
                    <TableCell>{formatCurrency(portfolio.total_deposits)}</TableCell>
                    <TableCell>{formatCurrency(portfolio.total_withdrawals)}</TableCell>
                    <TableCell>
                      <span
                        className={
                          portfolio.profit_loss >= 0 ? "text-green-600 font-medium" : "text-red-600 font-medium"
                        }
                      >
                        {formatCurrency(portfolio.profit_loss)}
                      </span>
                    </TableCell>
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

export default FinancialManager
