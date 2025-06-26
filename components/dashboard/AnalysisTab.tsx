"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp } from "lucide-react"

export function AnalysisTab({
  handleNavigateToTechnicalAnalysis,
}: {
  handleNavigateToTechnicalAnalysis: () => void
}) {
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>AI Technical Analysis</CardTitle>
        <Button onClick={handleNavigateToTechnicalAnalysis}>
          <TrendingUp className="h-4 w-4 mr-1" />
          Open Tool
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Get BUY/SELL signals with real-time market data and sentiment analysis.
        </p>
      </CardContent>
    </Card>
  )
}

export default AnalysisTab
