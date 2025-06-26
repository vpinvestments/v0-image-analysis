"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"

export function TradingTab({
  handleNavigateToTradingAPIs,
}: {
  handleNavigateToTradingAPIs: () => void
}) {
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Trading APIs</CardTitle>
        <Button onClick={handleNavigateToTradingAPIs}>
          <Settings className="h-4 w-4 mr-1" />
          Manage APIs
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Connect Binance, KuCoin and OKX for automated trading.</p>
      </CardContent>
    </Card>
  )
}

export default TradingTab
