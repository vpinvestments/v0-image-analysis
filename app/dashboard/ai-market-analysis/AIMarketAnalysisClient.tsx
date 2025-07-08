"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Brain,
  TrendingUp,
  TrendingDown,
  Minus,
  Download,
  RefreshCw,
  ArrowLeft,
  AlertTriangle,
  Target,
  Shield,
  Lightbulb,
} from "lucide-react"
import { jsPDF } from "jspdf"

interface Analysis {
  id: string
  timestamp: string
  marketOutlook: "bullish" | "bearish" | "neutral"
  confidence: number
  summary: string
  keyInsights: string[]
  predictions: {
    oneMonth: {
      direction: string
      probability: number
      priceTarget: string
    }
    threeMonth: {
      direction: string
      probability: number
      priceTarget: string
    }
  }
  riskFactors: string[]
  recommendations: string[]
  dataSource: string
  aiModel: string
}

export default function AIMarketAnalysisClient() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  const generateAnalysis = async () => {
    setIsGenerating(true)
    setError(null)

    try {
      const response = await fetch("/api/ai-analysis/generate")
      const data = await response.json()

      if (data.success) {
        setAnalysis(data.analysis)
      } else {
        setError(data.error || "Failed to generate analysis")
      }
    } catch (err) {
      setError("Network error occurred")
    } finally {
      setIsGenerating(false)
    }
  }

  const exportAnalysisPDF = () => {
    if (!analysis) return

    const doc = new jsPDF({
      unit: "pt",
      format: "a4",
      compress: true,
    })

    const pageWidth = doc.internal.pageSize.getWidth()
    let cursorY = 60

    // Header
    doc.setFontSize(24)
    doc.setFont("helvetica", "bold")
    doc.text("AI Market Analysis Report", pageWidth / 2, cursorY, { align: "center" })
    cursorY += 30

    doc.setFontSize(12)
    doc.setFont("helvetica", "normal")
    doc.text(`Generated on ${new Date(analysis.timestamp).toLocaleString()}`, pageWidth / 2, cursorY, {
      align: "center",
    })
    cursorY += 15
    doc.text(`Confidence Level: ${analysis.confidence}%`, pageWidth / 2, cursorY, { align: "center" })
    cursorY += 40

    // Market Outlook
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Market Outlook", 40, cursorY)
    cursorY += 20

    doc.setFontSize(12)
    doc.setFont("helvetica", "normal")
    doc.text(`Overall Sentiment: ${analysis.marketOutlook.toUpperCase()}`, 40, cursorY)
    cursorY += 30

    // Executive Summary
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Executive Summary", 40, cursorY)
    cursorY += 20

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    const summaryLines = doc.splitTextToSize(analysis.summary, pageWidth - 80)
    summaryLines.forEach((line: string) => {
      if (cursorY > 750) {
        doc.addPage()
        cursorY = 40
      }
      doc.text(line, 40, cursorY)
      cursorY += 14
    })
    cursorY += 20

    // Key Insights
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Key Market Insights", 40, cursorY)
    cursorY += 20

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    analysis.keyInsights.forEach((insight, index) => {
      if (cursorY > 750) {
        doc.addPage()
        cursorY = 40
      }
      const insightText = `${index + 1}. ${insight}`
      const insightLines = doc.splitTextToSize(insightText, pageWidth - 80)
      insightLines.forEach((line: string) => {
        doc.text(line, 40, cursorY)
        cursorY += 14
      })
      cursorY += 5
    })
    cursorY += 20

    // Predictions
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Market Predictions", 40, cursorY)
    cursorY += 20

    // 1-Month Prediction
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.text("1-Month Outlook:", 40, cursorY)
    cursorY += 18

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    doc.text(`Direction: ${analysis.predictions.oneMonth.direction}`, 60, cursorY)
    cursorY += 14
    doc.text(`Probability: ${analysis.predictions.oneMonth.probability}%`, 60, cursorY)
    cursorY += 14
    doc.text(`Price Target: ${analysis.predictions.oneMonth.priceTarget}`, 60, cursorY)
    cursorY += 25

    // 3-Month Prediction
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.text("3-Month Outlook:", 40, cursorY)
    cursorY += 18

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    doc.text(`Direction: ${analysis.predictions.threeMonth.direction}`, 60, cursorY)
    cursorY += 14
    doc.text(`Probability: ${analysis.predictions.threeMonth.probability}%`, 60, cursorY)
    cursorY += 14
    doc.text(`Price Target: ${analysis.predictions.threeMonth.priceTarget}`, 60, cursorY)
    cursorY += 30

    // Risk Factors
    if (cursorY > 650) {
      doc.addPage()
      cursorY = 40
    }

    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Risk Factors", 40, cursorY)
    cursorY += 20

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    analysis.riskFactors.forEach((risk) => {
      if (cursorY > 750) {
        doc.addPage()
        cursorY = 40
      }
      const riskText = `• ${risk}`
      const riskLines = doc.splitTextToSize(riskText, pageWidth - 80)
      riskLines.forEach((line: string) => {
        doc.text(line, 40, cursorY)
        cursorY += 14
      })
      cursorY += 5
    })
    cursorY += 20

    // Recommendations
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Investment Recommendations", 40, cursorY)
    cursorY += 20

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    analysis.recommendations.forEach((recommendation) => {
      if (cursorY > 750) {
        doc.addPage()
        cursorY = 40
      }
      const recText = `• ${recommendation}`
      const recLines = doc.splitTextToSize(recText, pageWidth - 80)
      recLines.forEach((line: string) => {
        doc.text(line, 40, cursorY)
        cursorY += 14
      })
      cursorY += 5
    })

    // Footer with disclaimer
    if (cursorY > 700) {
      doc.addPage()
      cursorY = 40
    } else {
      cursorY += 30
    }

    doc.setFontSize(10)
    doc.setFont("helvetica", "italic")
    const disclaimer =
      "DISCLAIMER: This analysis is for informational purposes only and should not be considered as financial advice. Cryptocurrency investments carry significant risk and you should conduct your own research before making any investment decisions."
    const disclaimerLines = doc.splitTextToSize(disclaimer, pageWidth - 80)
    disclaimerLines.forEach((line: string) => {
      doc.text(line, 40, cursorY)
      cursorY += 12
    })

    cursorY += 20
    doc.setFontSize(8)
    doc.setFont("helvetica", "normal")
    doc.text(`Data Source: ${analysis.dataSource} | AI Model: ${analysis.aiModel}`, pageWidth / 2, cursorY, {
      align: "center",
    })

    // Save the PDF
    doc.save(`ai-market-analysis-${new Date().toISOString().split("T")[0]}.pdf`)
  }

  const getOutlookIcon = (outlook: string) => {
    switch (outlook) {
      case "bullish":
        return <TrendingUp className="h-5 w-5 text-green-600" />
      case "bearish":
        return <TrendingDown className="h-5 w-5 text-red-600" />
      default:
        return <Minus className="h-5 w-5 text-yellow-600" />
    }
  }

  const getOutlookColor = (outlook: string) => {
    switch (outlook) {
      case "bullish":
        return "bg-green-100 text-green-800 border-green-200"
      case "bearish":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => router.push("/dashboard")} className="flex items-center">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                  <Brain className="h-8 w-8 mr-3 text-blue-600" />
                  AI Market Analysis
                </h1>
                <p className="text-gray-600 mt-1">AI-powered cryptocurrency market insights and predictions</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button
                onClick={generateAnalysis}
                disabled={isGenerating}
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    Generate New Analysis
                  </>
                )}
              </Button>
              {analysis && (
                <Button variant="outline" onClick={exportAnalysisPDF}>
                  <Download className="h-4 w-4 mr-2" />
                  Export PDF Report
                </Button>
              )}
            </div>
          </div>
        </div>

        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">{error}</AlertDescription>
          </Alert>
        )}

        {!analysis && !isGenerating && (
          <Card className="text-center py-12">
            <CardContent>
              <Brain className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Generate Your First AI Analysis</h3>
              <p className="text-gray-600 mb-6">
                Get comprehensive AI-powered insights based on real-time cryptocurrency market data from CoinGecko.
              </p>
              <Button
                onClick={generateAnalysis}
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white"
              >
                <Brain className="h-4 w-4 mr-2" />
                Generate Analysis
              </Button>
            </CardContent>
          </Card>
        )}

        {analysis && (
          <div className="space-y-6">
            {/* Market Outlook Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  {getOutlookIcon(analysis.marketOutlook)}
                  <span className="ml-2">Market Outlook</span>
                  <Badge className={`ml-3 ${getOutlookColor(analysis.marketOutlook)}`}>
                    {analysis.marketOutlook.toUpperCase()}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Generated on {new Date(analysis.timestamp).toLocaleString()} • Confidence: {analysis.confidence}%
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{analysis.summary}</p>
              </CardContent>
            </Card>

            {/* Key Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lightbulb className="h-5 w-5 mr-2 text-yellow-600" />
                  Key Market Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {analysis.keyInsights.map((insight, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{insight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Predictions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2 text-blue-600" />
                    1-Month Prediction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Direction:</span>
                      <Badge className={getOutlookColor(analysis.predictions.oneMonth.direction.toLowerCase())}>
                        {analysis.predictions.oneMonth.direction}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Probability:</span>
                      <span className="font-semibold">{analysis.predictions.oneMonth.probability}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Price Target:</span>
                      <span className="font-semibold text-blue-600">{analysis.predictions.oneMonth.priceTarget}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2 text-green-600" />
                    3-Month Prediction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Direction:</span>
                      <Badge className={getOutlookColor(analysis.predictions.threeMonth.direction.toLowerCase())}>
                        {analysis.predictions.threeMonth.direction}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Probability:</span>
                      <span className="font-semibold">{analysis.predictions.threeMonth.probability}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Price Target:</span>
                      <span className="font-semibold text-green-600">
                        {analysis.predictions.threeMonth.priceTarget}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Risk Factors & Recommendations */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-red-600" />
                    Risk Factors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysis.riskFactors.map((risk, index) => (
                      <li key={index} className="flex items-start">
                        <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{risk}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lightbulb className="h-5 w-5 mr-2 text-green-600" />
                    Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysis.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{recommendation}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Data Source */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>Data Source: {analysis.dataSource}</span>
                  <span>AI Model: {analysis.aiModel}</span>
                </div>
                <Separator className="my-3" />
                <p className="text-xs text-gray-400">
                  <strong>Disclaimer:</strong> This analysis is for informational purposes only and should not be
                  considered as financial advice. Cryptocurrency investments carry significant risk and you should
                  conduct your own research before making any investment decisions.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
