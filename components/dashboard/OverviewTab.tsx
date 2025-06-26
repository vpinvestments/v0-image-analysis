"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Props {
  portfolioStats: any
  isLoadingPortfolio: boolean
  subscriptions: any[]
  wallets: any[]
  handleNavigateToSubscription: () => void
}

export function OverviewTab({
  portfolioStats,
  isLoadingPortfolio,
  subscriptions,
  wallets,
  handleNavigateToSubscription,
}: Props) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Total Portfolio</p>
            {isLoadingPortfolio ? (
              <p className="animate-pulse bg-gray-200 h-4 w-20 rounded" />
            ) : (
              <p className="font-semibold">${portfolioStats.totalPortfolioValue.toLocaleString()}</p>
            )}
          </div>
          <div>
            <p className="text-muted-foreground">Monthly Growth</p>
            {isLoadingPortfolio ? (
              <p className="animate-pulse bg-gray-200 h-4 w-16 rounded" />
            ) : (
              <p className={portfolioStats.monthlyGrowth >= 0 ? "text-green-600" : "text-red-600"}>
                {portfolioStats.monthlyGrowth.toFixed(2)}%
              </p>
            )}
          </div>
          <div>
            <p className="text-muted-foreground">Active Subs</p>
            <p className="font-semibold">{portfolioStats.activeSubscriptions}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Wallets</p>
            <p className="font-semibold">{portfolioStats.totalWallets}</p>
          </div>
        </CardContent>
      </Card>

      {subscriptions.length === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>No Active Subscription</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">Start your investment journey with VP Vault.</p>
            <Button onClick={handleNavigateToSubscription}>Subscribe to VP Vault</Button>
          </CardContent>
        </Card>
      )}

      {/* Wallet preview grid (simple placeholder) */}
      {wallets.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Wallets</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {wallets.slice(0, 2).map((w) => (
              <div key={w.id} className="border rounded p-3 text-xs flex justify-between">
                <span>{w.name}</span>
                <span>${Number.parseFloat(w.balance.usd).toLocaleString()}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default OverviewTab
