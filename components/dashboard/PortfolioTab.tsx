"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Props {
  portfolioData: any
  isLoadingPortfolio: boolean
  handleNavigateToPortfolio: () => void
}

export function PortfolioTab({ portfolioData, isLoadingPortfolio, handleNavigateToPortfolio }: Props) {
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Investment Portfolio</CardTitle>
        <Button onClick={handleNavigateToPortfolio}>Open Tracker</Button>
      </CardHeader>
      <CardContent>
        {isLoadingPortfolio ? (
          <p className="animate-pulse bg-gray-200 h-6 w-32 rounded" />
        ) : portfolioData ? (
          <div className="space-y-2 text-sm">
            <p>
              Current Value: <span className="font-semibold">${portfolioData.totalValue.toLocaleString()}</span>
            </p>
            <p className={portfolioData.totalProfitLoss >= 0 ? "text-green-600" : "text-red-600"}>
              P/L: {portfolioData.totalProfitLossPercent.toFixed(2)}%
            </p>
          </div>
        ) : (
          <p>No portfolio data.</p>
        )}
      </CardContent>
    </Card>
  )
}

export default PortfolioTab
