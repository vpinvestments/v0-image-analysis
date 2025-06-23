"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import {
  Calculator,
  FileText,
  Download,
  Upload,
  TrendingUp,
  TrendingDown,
  DollarSign,
  CheckCircle,
  Info,
  ArrowLeft,
  Plus,
  Settings,
  Eye,
  AlertTriangle,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"
import jsPDF from "jspdf"

interface User {
  id: string
  email: string
  name?: string
}

interface Transaction {
  id: string
  date: string
  type: "buy" | "sell" | "trade" | "income" | "expense"
  asset: string
  amount: number
  price: number
  fee: number
  exchange: string
  notes?: string
}

interface TaxReport {
  id: string
  year: number
  country: string
  totalGains: number
  totalLosses: number
  netGains: number
  taxableIncome: number
  transactions: Transaction[]
  generatedAt: string
  countrySpecificData?: any
}

interface CryptoTaxClientProps {
  user: User
}

interface ExchangeConnectionCardProps {
  exchange: string
  name: string
  logo: string
  isConnected: boolean
  onConnect: () => void
  onDisconnect: () => void
}

// Country-specific tax information
const TAX_RULES = {
  US: {
    name: "United States",
    currency: "USD",
    taxRate: 0.2,
    forms: ["Form 8949", "Schedule D"],
    holdingPeriod: 365,
    exemption: 0,
    notes: "Long-term capital gains (>1 year) taxed at 0%, 15%, or 20% depending on income",
    shortTermRate: 0.37, // Short-term gains taxed as ordinary income
    longTermRate: 0.2, // Long-term capital gains rate
    details: {
      shortTerm: "Assets held ≤1 year: Taxed as ordinary income (up to 37%)",
      longTerm: "Assets held >1 year: 0%, 15%, or 20% based on income level",
      deductions: "Up to $3,000 capital losses can offset ordinary income",
      carryForward: "Excess losses carried forward indefinitely",
    },
  },
  DE: {
    name: "Germany",
    currency: "EUR",
    taxRate: 0.26375,
    forms: ["Anlage SO"],
    holdingPeriod: 365,
    exemption: 600,
    notes: "Crypto held >1 year is tax-free. <1 year taxed as private sale transaction",
    shortTermRate: 0.26375,
    longTermRate: 0.0,
    details: {
      shortTerm: "Assets held ≤1 year: 26.375% (including solidarity surcharge)",
      longTerm: "Assets held >1 year: Tax-free",
      exemption: "€600 annual exemption for private sale transactions",
      speculation: "1-year speculation period applies",
    },
  },
  FR: {
    name: "France",
    currency: "EUR",
    taxRate: 0.3,
    forms: ["Declaration 2086"],
    holdingPeriod: 0,
    exemption: 305,
    notes: "30% flat tax on crypto gains or progressive income tax scale",
    shortTermRate: 0.3,
    longTermRate: 0.3,
    details: {
      flatTax: "30% flat tax (12.8% income tax + 17.2% social contributions)",
      progressive: "Alternative: Progressive income tax scale (11-45%) + 17.2% social contributions",
      exemption: "€305 annual exemption for occasional sales",
      professional: "Professional traders: Business income taxation",
    },
  },
  UK: {
    name: "United Kingdom",
    currency: "GBP",
    taxRate: 0.2,
    forms: ["SA108"],
    holdingPeriod: 0,
    exemption: 6000,
    notes: "Capital gains tax at 10% (basic rate) or 20% (higher rate)",
    shortTermRate: 0.2,
    longTermRate: 0.2,
    details: {
      basicRate: "10% for basic rate taxpayers (income ≤£50,270)",
      higherRate: "20% for higher rate taxpayers (income >£50,270)",
      exemption: "£6,000 annual CGT allowance (2024/25)",
      pooling: "Same-day and 30-day pooling rules apply",
    },
  },
  CA: {
    name: "Canada",
    currency: "CAD",
    taxRate: 0.5,
    forms: ["Schedule 3"],
    holdingPeriod: 0,
    exemption: 0,
    notes: "50% of capital gains included in taxable income",
    shortTermRate: 0.5,
    longTermRate: 0.5,
    details: {
      inclusion: "50% of capital gains included in taxable income",
      businessIncome: "Day trading may be considered business income (100% taxable)",
      losses: "Capital losses can only offset capital gains",
      carryForward: "Losses carried back 3 years or forward indefinitely",
    },
  },
  AU: {
    name: "Australia",
    currency: "AUD",
    taxRate: 0.5,
    forms: ["myTax"],
    holdingPeriod: 365,
    exemption: 0,
    notes: "50% CGT discount for assets held >12 months",
    shortTermRate: 1.0,
    longTermRate: 0.5,
    details: {
      shortTerm: "Assets held ≤12 months: Full capital gain taxable",
      longTerm: "Assets held >12 months: 50% CGT discount applies",
      personalUse: "Personal use asset exemption if cost <$10,000",
      business: "Trading as business: No CGT discount, taxed as income",
    },
  },
  NL: {
    name: "Netherlands",
    currency: "EUR",
    taxRate: 0.31,
    forms: ["IB"],
    holdingPeriod: 0,
    exemption: 57000,
    notes: "Wealth tax in Box 3, deemed return of 5.53% taxed at 31%",
    shortTermRate: 0.31,
    longTermRate: 0.31,
    details: {
      box3: "Crypto treated as investment in Box 3",
      deemedReturn: "5.53% deemed return on net wealth >€57,000",
      taxRate: "31% tax on deemed return",
      exemption: "€57,000 exemption for singles, €114,000 for couples",
    },
  },
  IT: {
    name: "Italy",
    currency: "EUR",
    taxRate: 0.26,
    forms: ["Quadro RT"],
    holdingPeriod: 0,
    exemption: 0,
    notes: "26% substitute tax on capital gains from crypto trading",
    shortTermRate: 0.26,
    longTermRate: 0.26,
    details: {
      substituteTax: "26% substitute tax on capital gains",
      threshold: "€51,645.69 threshold for significant holdings",
      declaration: "Must declare if total value >€15,000",
      monitoring: "Foreign asset monitoring requirements",
    },
  },
  ES: {
    name: "Spain",
    currency: "EUR",
    taxRate: 0.23,
    forms: ["D-6"],
    holdingPeriod: 0,
    exemption: 0,
    notes: "Progressive capital gains tax: 19% (€6k), 21% (€50k), 23% (€200k+)",
    shortTermRate: 0.23,
    longTermRate: 0.23,
    details: {
      progressive: "Progressive rates: 19% (€0-6k), 21% (€6k-50k), 23% (€50k-200k), 26% (€200k+)",
      integration: "Capital gains integrated with other investment income",
      offsetting: "Losses can offset gains in same tax year",
      carryForward: "No loss carry-forward for capital gains",
    },
  },
  CH: {
    name: "Switzerland",
    currency: "CHF",
    taxRate: 0.0,
    forms: ["Tax Declaration"],
    holdingPeriod: 0,
    exemption: 0,
    notes: "No capital gains tax for private investors. Wealth tax applies.",
    shortTermRate: 0.0,
    longTermRate: 0.0,
    details: {
      privateWealth: "Private wealth management: No capital gains tax",
      wealthTax: "Annual wealth tax on crypto holdings (0.1-1%)",
      professional: "Professional trading: Income tax applies",
      criteria: "Professional trader criteria: Frequent trading, leverage, short holding periods",
    },
  },
  AT: {
    name: "Austria",
    currency: "EUR",
    taxRate: 0.27,
    forms: ["E1"],
    holdingPeriod: 365,
    exemption: 440,
    notes: "27% capital gains tax. 1-year speculation period.",
    shortTermRate: 0.27,
    longTermRate: 0.27,
    details: {
      speculation: "1-year speculation period for crypto",
      rate: "27% capital gains tax (KESt)",
      exemption: "€440 annual exemption",
      losses: "Losses can offset gains within same asset class",
    },
  },
  BE: {
    name: "Belgium",
    currency: "EUR",
    taxRate: 0.33,
    forms: ["Tax Declaration"],
    holdingPeriod: 0,
    exemption: 0,
    notes: "Generally tax-free for private investors unless speculation",
    shortTermRate: 0.33,
    longTermRate: 0.0,
    details: {
      privateInvestor: "Private investors: Generally tax-free",
      speculation: "Speculation: 33% tax on gains",
      criteria: "Speculation criteria: Frequent trading, short-term, professional knowledge",
      professional: "Professional traders: Progressive income tax",
    },
  },
  SE: {
    name: "Sweden",
    currency: "SEK",
    taxRate: 0.3,
    forms: ["K4"],
    holdingPeriod: 0,
    exemption: 0,
    notes: "30% capital gains tax on crypto profits",
    shortTermRate: 0.3,
    longTermRate: 0.3,
    details: {
      capitalIncome: "Crypto gains taxed as capital income at 30%",
      losses: "Losses deductible against capital gains",
      deficit: "Capital deficit: 70% deductible against income tax",
      carryForward: "No time limit for loss carry-forward",
    },
  },
  NO: {
    name: "Norway",
    currency: "NOK",
    taxRate: 0.22,
    forms: ["RF-1030"],
    holdingPeriod: 0,
    exemption: 0,
    notes: "22% capital gains tax on crypto profits",
    shortTermRate: 0.22,
    longTermRate: 0.22,
    details: {
      capitalGains: "22% tax on capital gains",
      losses: "Losses deductible against capital gains",
      carryForward: "Losses carried forward indefinitely",
      reporting: "Must report all crypto transactions",
    },
  },
  DK: {
    name: "Denmark",
    currency: "DKK",
    taxRate: 0.42,
    forms: ["Tax Declaration"],
    holdingPeriod: 0,
    exemption: 0,
    notes: "Crypto gains taxed as personal income (up to 42%)",
    shortTermRate: 0.42,
    longTermRate: 0.42,
    details: {
      personalIncome: "Crypto gains taxed as personal income",
      progressive: "Progressive rates: 8% municipal + up to 15% state + 8% AM tax",
      topRate: "Top marginal rate: ~42-52% depending on municipality",
      losses: "Losses deductible against other capital income",
    },
  },
  FI: {
    name: "Finland",
    currency: "EUR",
    taxRate: 0.34,
    forms: ["9A"],
    holdingPeriod: 0,
    exemption: 0,
    notes: "30% or 34% capital gains tax depending on amount",
    shortTermRate: 0.34,
    longTermRate: 0.34,
    details: {
      progressive: "30% on gains up to €30,000, 34% on excess",
      capitalIncome: "Taxed as capital income",
      losses: "Losses deductible against capital gains",
      carryForward: "Losses carried forward for 5 years",
    },
  },
  PT: {
    name: "Portugal",
    currency: "EUR",
    taxRate: 0.28,
    forms: ["Anexo J"],
    holdingPeriod: 365,
    exemption: 0,
    notes: "Tax-free for individuals if not professional activity",
    shortTermRate: 0.28,
    longTermRate: 0.0,
    details: {
      individual: "Individual investors: Generally tax-free",
      professional: "Professional activity: 28% capital gains tax",
      holding: "Assets held >365 days: Potential exemption",
      criteria: "Professional criteria: Regular trading, business-like activity",
    },
  },
}

function ExchangeConnectionCard({
  exchange,
  name,
  logo,
  isConnected,
  onConnect,
  onDisconnect,
}: ExchangeConnectionCardProps) {
  return (
    <div className="flex items-center justify-between p-4 border rounded-lg">
      <div className="flex items-center space-x-3">
        <img src={logo || "/placeholder.svg"} alt={name} className="w-8 h-8 rounded" />
        <div>
          <h4 className="font-medium">{name}</h4>
          <p className="text-sm text-gray-600">{isConnected ? "Connected" : "Not connected"}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {isConnected ? (
          <>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              <CheckCircle className="h-3 w-3 mr-1" />
              Connected
            </Badge>
            <Button variant="outline" size="sm" onClick={onDisconnect}>
              Disconnect
            </Button>
          </>
        ) : (
          <Button size="sm" onClick={onConnect}>
            Connect
          </Button>
        )}
      </div>
    </div>
  )
}

export default function CryptoTaxClient({ user }: CryptoTaxClientProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("overview")
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [taxReports, setTaxReports] = useState<TaxReport[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [selectedCountry, setSelectedCountry] = useState("US")
  const [showTaxPreview, setShowTaxPreview] = useState(false)
  const [newTransaction, setNewTransaction] = useState<Partial<Transaction>>({
    type: "buy",
    date: new Date().toISOString().split("T")[0],
  })

  const [connectedExchanges, setConnectedExchanges] = useState<string[]>([])
  const [isSyncing, setIsSyncing] = useState(false)
  const [showApiModal, setShowApiModal] = useState<string | null>(null)

  // Load data on component mount
  useEffect(() => {
    loadTransactions()
    loadTaxReports()
  }, [])

  const loadTransactions = async () => {
    try {
      const response = await fetch(`/api/crypto-tax/transactions?userId=${user.id}`)
      if (response.ok) {
        const data = await response.json()
        setTransactions(data.transactions || [])
      }
    } catch (error) {
      console.error("Error loading transactions:", error)
    }
  }

  const loadTaxReports = async () => {
    try {
      const response = await fetch(`/api/crypto-tax/reports?userId=${user.id}`)
      if (response.ok) {
        const data = await response.json()
        setTaxReports(data.reports || [])
      }
    } catch (error) {
      console.error("Error loading tax reports:", error)
    }
  }

  const addTransaction = async () => {
    if (!newTransaction.asset || !newTransaction.amount || !newTransaction.price) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch("/api/crypto-tax/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newTransaction,
          userId: user.id,
          id: `tx_${Date.now()}`,
        }),
      })

      if (response.ok) {
        await loadTransactions()
        setNewTransaction({
          type: "buy",
          date: new Date().toISOString().split("T")[0],
        })
        toast({
          title: "Success",
          description: "Transaction added successfully",
        })
      }
    } catch (error) {
      console.error("Error adding transaction:", error)
      toast({
        title: "Error",
        description: "Failed to add transaction",
        variant: "destructive",
      })
    }
  }

  const generateTaxReport = async () => {
    setIsGenerating(true)
    setProgress(0)

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      const response = await fetch("/api/crypto-tax/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          year: selectedYear,
          country: selectedCountry,
          transactions,
        }),
      })

      clearInterval(progressInterval)
      setProgress(100)

      if (response.ok) {
        const report = await response.json()
        setTaxReports((prev) => [report, ...prev])
        setShowTaxPreview(false)
        toast({
          title: "Success",
          description: "Tax report generated successfully",
        })
      }
    } catch (error) {
      console.error("Error generating report:", error)
      toast({
        title: "Error",
        description: "Failed to generate tax report",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
      setProgress(0)
    }
  }

  const generateCountrySpecificPDF = (report: TaxReport) => {
    const doc = new jsPDF()
    const taxRule = TAX_RULES[report.country as keyof typeof TAX_RULES] || TAX_RULES.US
    const pageWidth = doc.internal.pageSize.width
    const pageHeight = doc.internal.pageSize.height
    let yPosition = 20

    // Helper function to add text with word wrapping
    const addText = (text: string, x: number, y: number, maxWidth?: number, fontSize = 12) => {
      doc.setFontSize(fontSize)
      if (maxWidth) {
        const lines = doc.splitTextToSize(text, maxWidth)
        doc.text(lines, x, y)
        return y + lines.length * fontSize * 0.4
      } else {
        doc.text(text, x, y)
        return y + fontSize * 0.4
      }
    }

    // Header
    doc.setFontSize(20)
    doc.setFont("helvetica", "bold")
    doc.text(`${taxRule.name} Cryptocurrency Tax Report`, pageWidth / 2, yPosition, { align: "center" })
    yPosition += 15

    doc.setFontSize(14)
    doc.setFont("helvetica", "normal")
    doc.text(`Tax Year: ${report.year}`, pageWidth / 2, yPosition, { align: "center" })
    yPosition += 10

    doc.text(`Generated: ${new Date(report.generatedAt).toLocaleDateString()}`, pageWidth / 2, yPosition, {
      align: "center",
    })
    yPosition += 20

    // Country-specific information
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Tax Jurisdiction Information", 20, yPosition)
    yPosition += 10

    doc.setFontSize(12)
    doc.setFont("helvetica", "normal")
    yPosition = addText(`Country: ${taxRule.name}`, 20, yPosition)
    yPosition = addText(`Base Currency: ${taxRule.currency}`, 20, yPosition)
    yPosition = addText(`Required Forms: ${taxRule.forms.join(", ")}`, 20, yPosition)
    yPosition = addText(`Tax Rate: ${(taxRule.taxRate * 100).toFixed(1)}%`, 20, yPosition)

    if (taxRule.exemption > 0) {
      yPosition = addText(`Annual Exemption: ${taxRule.currency} ${taxRule.exemption.toLocaleString()}`, 20, yPosition)
    }

    yPosition = addText(`Notes: ${taxRule.notes}`, 20, yPosition, pageWidth - 40)
    yPosition += 15

    // Summary
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Tax Summary", 20, yPosition)
    yPosition += 10

    doc.setFontSize(12)
    doc.setFont("helvetica", "normal")
    yPosition = addText(`Total Capital Gains: ${taxRule.currency} ${report.totalGains.toLocaleString()}`, 20, yPosition)
    yPosition = addText(
      `Total Capital Losses: ${taxRule.currency} ${report.totalLosses.toLocaleString()}`,
      20,
      yPosition,
    )
    yPosition = addText(
      `Net Capital Gains/Losses: ${taxRule.currency} ${report.netGains.toLocaleString()}`,
      20,
      yPosition,
    )

    // Calculate tax owed based on country rules
    let taxOwed = 0
    const taxableAmount = Math.max(0, report.netGains - taxRule.exemption)

    if (taxableAmount > 0) {
      taxOwed = taxableAmount * taxRule.taxRate
    }

    yPosition = addText(`Taxable Amount: ${taxRule.currency} ${taxableAmount.toLocaleString()}`, 20, yPosition)
    yPosition = addText(`Estimated Tax Owed: ${taxRule.currency} ${taxOwed.toLocaleString()}`, 20, yPosition)
    yPosition += 15

    // Transaction Details
    if (yPosition > pageHeight - 50) {
      doc.addPage()
      yPosition = 20
    }

    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Transaction Details", 20, yPosition)
    yPosition += 10

    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")

    // Table headers
    const headers = ["Date", "Type", "Asset", "Amount", "Price", "Value", "Fee"]
    const colWidths = [25, 20, 20, 25, 25, 30, 20]
    let xPos = 20

    doc.setFont("helvetica", "bold")
    headers.forEach((header, i) => {
      doc.text(header, xPos, yPosition)
      xPos += colWidths[i]
    })
    yPosition += 8

    // Draw line under headers
    doc.line(20, yPosition - 2, pageWidth - 20, yPosition - 2)
    yPosition += 5

    // Transaction rows
    doc.setFont("helvetica", "normal")
    const yearTransactions = report.transactions.filter((tx) => new Date(tx.date).getFullYear() === report.year)

    yearTransactions.forEach((tx) => {
      if (yPosition > pageHeight - 20) {
        doc.addPage()
        yPosition = 20
      }

      xPos = 20
      const rowData = [
        new Date(tx.date).toLocaleDateString(),
        tx.type.toUpperCase(),
        tx.asset,
        tx.amount.toFixed(8),
        `${taxRule.currency} ${tx.price.toLocaleString()}`,
        `${taxRule.currency} ${(tx.amount * tx.price).toLocaleString()}`,
        `${taxRule.currency} ${tx.fee.toLocaleString()}`,
      ]

      rowData.forEach((data, i) => {
        doc.text(data, xPos, yPosition)
        xPos += colWidths[i]
      })
      yPosition += 6
    })

    yPosition += 15

    // Country-specific notes and disclaimers
    if (yPosition > pageHeight - 60) {
      doc.addPage()
      yPosition = 20
    }

    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.text("Important Notes", 20, yPosition)
    yPosition += 10

    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")

    const disclaimers = [
      `This report is generated based on ${taxRule.name} tax regulations as of ${new Date().getFullYear()}.`,
      "Tax laws are subject to change and this report should not be considered as professional tax advice.",
      "Please consult with a qualified tax professional for your specific situation.",
      "Ensure all transactions are accurately reported and keep supporting documentation.",
      `Required forms for ${taxRule.name}: ${taxRule.forms.join(", ")}`,
    ]

    disclaimers.forEach((disclaimer) => {
      yPosition = addText(`• ${disclaimer}`, 20, yPosition, pageWidth - 40, 10)
      yPosition += 5
    })

    // Footer
    doc.setFontSize(8)
    doc.text("Generated by VP Investments Crypto Tax Calculator", pageWidth / 2, pageHeight - 10, { align: "center" })

    return doc
  }

  const exportReport = (report: TaxReport, format: "pdf" | "csv" | "xlsx") => {
    if (format === "pdf") {
      const doc = generateCountrySpecificPDF(report)
      const taxRule = TAX_RULES[report.country as keyof typeof TAX_RULES] || TAX_RULES.US
      doc.save(`${taxRule.name.replace(/\s+/g, "_")}_Crypto_Tax_Report_${report.year}.pdf`)

      toast({
        title: "Success",
        description: `${taxRule.name} tax report exported as PDF`,
      })
    } else {
      // For CSV and Excel, create structured data
      const taxRule = TAX_RULES[report.country as keyof typeof TAX_RULES] || TAX_RULES.US
      const exportData = {
        country: taxRule.name,
        year: report.year,
        currency: taxRule.currency,
        summary: {
          totalGains: report.totalGains,
          totalLosses: report.totalLosses,
          netGains: report.netGains,
          exemption: taxRule.exemption,
          taxableAmount: Math.max(0, report.netGains - taxRule.exemption),
          estimatedTax: Math.max(0, report.netGains - taxRule.exemption) * taxRule.taxRate,
        },
        transactions: report.transactions,
        taxRules: taxRule,
      }

      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: "application/json",
      })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${taxRule.name.replace(/\s+/g, "_")}_crypto_tax_report_${report.year}.${format}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      toast({
        title: "Success",
        description: `Tax report exported as ${format.toUpperCase()}`,
      })
    }
  }

  const currentYearTransactions = transactions.filter((tx) => new Date(tx.date).getFullYear() === selectedYear)

  const totalGains = currentYearTransactions
    .filter((tx) => tx.type === "sell")
    .reduce((sum, tx) => sum + tx.amount * tx.price, 0)

  const totalLosses = currentYearTransactions
    .filter((tx) => tx.type === "buy")
    .reduce((sum, tx) => sum + tx.amount * tx.price, 0)

  const netGains = totalGains - totalLosses

  const connectExchange = (exchange: string) => {
    setShowApiModal(exchange)
  }

  const disconnectExchange = async (exchange: string) => {
    try {
      const response = await fetch(`/api/crypto-tax/exchanges/${exchange}/disconnect`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id }),
      })

      if (response.ok) {
        setConnectedExchanges((prev) => prev.filter((ex) => ex !== exchange))
        toast({
          title: "Success",
          description: `${exchange} disconnected successfully`,
        })
      }
    } catch (error) {
      console.error("Error disconnecting exchange:", error)
      toast({
        title: "Error",
        description: "Failed to disconnect exchange",
        variant: "destructive",
      })
    }
  }

  const syncAllExchanges = async () => {
    setIsSyncing(true)
    try {
      const response = await fetch("/api/crypto-tax/exchanges/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          exchanges: connectedExchanges,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        await loadTransactions()
        toast({
          title: "Success",
          description: `Imported ${data.transactionCount} new transactions`,
        })
      }
    } catch (error) {
      console.error("Error syncing exchanges:", error)
      toast({
        title: "Error",
        description: "Failed to sync exchange data",
        variant: "destructive",
      })
    } finally {
      setIsSyncing(false)
    }
  }

  const selectedTaxRule = TAX_RULES[selectedCountry as keyof typeof TAX_RULES] || TAX_RULES.US

  // Calculate detailed tax breakdown
  const calculateTaxBreakdown = () => {
    const taxableAmount = Math.max(0, netGains - selectedTaxRule.exemption)
    const estimatedTax = taxableAmount * selectedTaxRule.taxRate

    // Separate short-term and long-term gains (simplified for demo)
    const shortTermGains = currentYearTransactions
      .filter((tx) => tx.type === "sell")
      .reduce((sum, tx) => {
        const holdingDays = Math.floor((new Date().getTime() - new Date(tx.date).getTime()) / (1000 * 60 * 60 * 24))
        return holdingDays <= selectedTaxRule.holdingPeriod ? sum + tx.amount * tx.price : sum
      }, 0)

    const longTermGains = totalGains - shortTermGains

    return {
      totalGains,
      totalLosses,
      netGains,
      shortTermGains,
      longTermGains,
      exemption: selectedTaxRule.exemption,
      taxableAmount,
      estimatedTax,
      effectiveRate: netGains > 0 ? (estimatedTax / netGains) * 100 : 0,
    }
  }

  const taxBreakdown = calculateTaxBreakdown()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={() => router.push("/dashboard")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Crypto Tax Calculator</h1>
              <p className="text-gray-600 mt-1">Generate professional tax reports in minutes</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              <Calculator className="h-3 w-3 mr-1" />
              Tax Year {selectedYear}
            </Badge>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              {selectedTaxRule.name}
            </Badge>
          </div>
        </div>

        {/* Tax Preview Modal */}
        {showTaxPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedTaxRule.name} Tax Report Preview</h2>
                  <Button variant="outline" onClick={() => setShowTaxPreview(false)}>
                    Close
                  </Button>
                </div>

                {/* Country Tax Rules */}
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Info className="h-5 w-5" />
                      <span>Tax Jurisdiction Details</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Basic Information</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Country:</span>
                            <span className="font-medium">{selectedTaxRule.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Currency:</span>
                            <span className="font-medium">{selectedTaxRule.currency}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Tax Rate:</span>
                            <span className="font-medium">{(selectedTaxRule.taxRate * 100).toFixed(1)}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Annual Exemption:</span>
                            <span className="font-medium">
                              {selectedTaxRule.exemption > 0
                                ? `${selectedTaxRule.currency} ${selectedTaxRule.exemption.toLocaleString()}`
                                : "None"}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Required Forms:</span>
                            <span className="font-medium">{selectedTaxRule.forms.join(", ")}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Tax Rules Details</h4>
                        <div className="space-y-2 text-sm">
                          {Object.entries(selectedTaxRule.details).map(([key, value]) => (
                            <div key={key}>
                              <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, " $1")}:</span>
                              <p className="text-gray-900 mt-1">{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Tax Calculation Breakdown */}
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Calculator className="h-5 w-5" />
                      <span>Tax Calculation Breakdown</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Transaction Summary</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <span className="text-green-700 font-medium">Total Capital Gains</span>
                            <span className="text-green-800 font-bold">
                              {selectedTaxRule.currency} {taxBreakdown.totalGains.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                            <span className="text-red-700 font-medium">Total Capital Losses</span>
                            <span className="text-red-800 font-bold">
                              {selectedTaxRule.currency} {taxBreakdown.totalLosses.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                            <span className="text-blue-700 font-medium">Net Capital Gains/Losses</span>
                            <span
                              className={`font-bold ${taxBreakdown.netGains >= 0 ? "text-blue-800" : "text-red-800"}`}
                            >
                              {selectedTaxRule.currency} {taxBreakdown.netGains.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Tax Calculation</h4>
                        <div className="space-y-3">
                          {selectedTaxRule.exemption > 0 && (
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                              <span className="text-gray-700 font-medium">Annual Exemption</span>
                              <span className="text-gray-800 font-bold">
                                -{selectedTaxRule.currency} {selectedTaxRule.exemption.toLocaleString()}
                              </span>
                            </div>
                          )}
                          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                            <span className="text-purple-700 font-medium">Taxable Amount</span>
                            <span className="text-purple-800 font-bold">
                              {selectedTaxRule.currency} {taxBreakdown.taxableAmount.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                            <span className="text-orange-700 font-medium">Tax Rate Applied</span>
                            <span className="text-orange-800 font-bold">
                              {(selectedTaxRule.taxRate * 100).toFixed(1)}%
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-red-100 rounded-lg border-2 border-red-200">
                            <span className="text-red-700 font-bold">Estimated Tax Owed</span>
                            <span className="text-red-800 font-bold text-lg">
                              {selectedTaxRule.currency} {taxBreakdown.estimatedTax.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Transaction Analysis */}
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle>Transaction Analysis ({selectedYear})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-600 font-medium">Total Transactions</p>
                        <p className="text-2xl font-bold text-blue-700">{currentYearTransactions.length}</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <p className="text-sm text-green-600 font-medium">Buy Transactions</p>
                        <p className="text-2xl font-bold text-green-700">
                          {currentYearTransactions.filter((tx) => tx.type === "buy").length}
                        </p>
                      </div>
                      <div className="text-center p-3 bg-red-50 rounded-lg">
                        <p className="text-sm text-red-600 font-medium">Sell Transactions</p>
                        <p className="text-2xl font-bold text-red-700">
                          {currentYearTransactions.filter((tx) => tx.type === "sell").length}
                        </p>
                      </div>
                    </div>

                    {currentYearTransactions.length > 0 && (
                      <div className="max-h-64 overflow-y-auto">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-50 sticky top-0">
                            <tr>
                              <th className="text-left p-2">Date</th>
                              <th className="text-left p-2">Type</th>
                              <th className="text-left p-2">Asset</th>
                              <th className="text-right p-2">Amount</th>
                              <th className="text-right p-2">Price</th>
                              <th className="text-right p-2">Value</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentYearTransactions.map((tx) => (
                              <tr key={tx.id} className="border-b">
                                <td className="p-2">{new Date(tx.date).toLocaleDateString()}</td>
                                <td className="p-2">
                                  <Badge
                                    variant={
                                      tx.type === "buy" ? "default" : tx.type === "sell" ? "destructive" : "secondary"
                                    }
                                  >
                                    {tx.type.toUpperCase()}
                                  </Badge>
                                </td>
                                <td className="p-2 font-medium">{tx.asset}</td>
                                <td className="p-2 text-right">{tx.amount.toFixed(8)}</td>
                                <td className="p-2 text-right">
                                  {selectedTaxRule.currency} {tx.price.toLocaleString()}
                                </td>
                                <td className="p-2 text-right font-medium">
                                  {selectedTaxRule.currency} {(tx.amount * tx.price).toLocaleString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Important Notices */}
                <Alert className="mb-6">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Important:</strong> This is a preview of your tax calculation based on{" "}
                    {selectedTaxRule.name} tax rules. Tax laws are complex and subject to change. Please consult with a
                    qualified tax professional for advice specific to your situation. This tool is for informational
                    purposes only.
                  </AlertDescription>
                </Alert>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-4">
                  <Button variant="outline" onClick={() => setShowTaxPreview(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={generateTaxReport}
                    disabled={isGenerating || currentYearTransactions.length === 0}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Official Report
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Country-specific tax info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Info className="h-5 w-5" />
              <span>{selectedTaxRule.name} Tax Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-600">Tax Rate</p>
                <p className="text-lg font-semibold">{(selectedTaxRule.taxRate * 100).toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Required Forms</p>
                <p className="text-lg font-semibold">{selectedTaxRule.forms.join(", ")}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Annual Exemption</p>
                <p className="text-lg font-semibold">
                  {selectedTaxRule.exemption > 0
                    ? `${selectedTaxRule.currency} ${selectedTaxRule.exemption.toLocaleString()}`
                    : "None"}
                </p>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-600">{selectedTaxRule.notes}</p>
            </div>
          </CardContent>
        </Card>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentYearTransactions.length}</div>
              <p className="text-xs text-muted-foreground">For {selectedYear}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Gains</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {selectedTaxRule.currency} {totalGains.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">From sales</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Costs</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {selectedTaxRule.currency} {totalLosses.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">From purchases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Estimated Tax</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${netGains >= 0 ? "text-orange-600" : "text-green-600"}`}>
                {selectedTaxRule.currency}{" "}
                {Math.max(0, (netGains - selectedTaxRule.exemption) * selectedTaxRule.taxRate).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">Tax owed</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="reports">Tax Reports</TabsTrigger>
            <TabsTrigger value="import">Import Data</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Generate Report Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="h-5 w-5" />
                    <span>Generate Tax Report</span>
                  </CardTitle>
                  <CardDescription>
                    Create a comprehensive tax report for {selectedYear} with all your crypto transactions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="tax-year">Tax Year</Label>
                      <Select
                        value={selectedYear.toString()}
                        onValueChange={(value) => setSelectedYear(Number.parseInt(value))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2024">2024</SelectItem>
                          <SelectItem value="2023">2023</SelectItem>
                          <SelectItem value="2022">2022</SelectItem>
                          <SelectItem value="2021">2021</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US">🇺🇸 United States</SelectItem>
                          <SelectItem value="CA">🇨🇦 Canada</SelectItem>
                          <SelectItem value="UK">🇬🇧 United Kingdom</SelectItem>
                          <SelectItem value="AU">🇦🇺 Australia</SelectItem>
                          <SelectItem value="DE">🇩🇪 Germany</SelectItem>
                          <SelectItem value="FR">🇫🇷 France</SelectItem>
                          <SelectItem value="IT">🇮🇹 Italy</SelectItem>
                          <SelectItem value="ES">🇪🇸 Spain</SelectItem>
                          <SelectItem value="NL">🇳🇱 Netherlands</SelectItem>
                          <SelectItem value="BE">🇧🇪 Belgium</SelectItem>
                          <SelectItem value="AT">🇦🇹 Austria</SelectItem>
                          <SelectItem value="CH">🇨🇭 Switzerland</SelectItem>
                          <SelectItem value="SE">🇸🇪 Sweden</SelectItem>
                          <SelectItem value="NO">🇳🇴 Norway</SelectItem>
                          <SelectItem value="DK">🇩🇰 Denmark</SelectItem>
                          <SelectItem value="FI">🇫🇮 Finland</SelectItem>
                          <SelectItem value="PT">🇵🇹 Portugal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {isGenerating && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Generating report...</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="w-full" />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      onClick={() => setShowTaxPreview(true)}
                      disabled={currentYearTransactions.length === 0}
                      variant="outline"
                      className="w-full"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Preview Tax Report
                    </Button>
                    <Button
                      onClick={generateTaxReport}
                      disabled={isGenerating || currentYearTransactions.length === 0}
                      className="w-full"
                    >
                      {isGenerating ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Calculator className="h-4 w-4 mr-2" />
                          Generate Report
                        </>
                      )}
                    </Button>
                  </div>

                  {currentYearTransactions.length === 0 && (
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>Add some transactions first to generate a tax report.</AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>

              {/* Features Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Tax Calculation Features</CardTitle>
                  <CardDescription>Professional-grade crypto tax reporting</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">Support for 17+ countries with specific tax rules</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">Detailed tax preview before report generation</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">Country-specific forms and compliance</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">Automatic tax calculations and exemptions</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">Professional PDF reports</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">Multi-currency support</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Reports */}
            {taxReports.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Recent Tax Reports</CardTitle>
                  <CardDescription>Your generated tax reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {taxReports.slice(0, 3).map((report) => {
                      const reportTaxRule = TAX_RULES[report.country as keyof typeof TAX_RULES] || TAX_RULES.US
                      return (
                        <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-semibold">
                              {report.year} {reportTaxRule.name} Tax Report
                            </h4>
                            <p className="text-sm text-gray-600">
                              Net Gains: {reportTaxRule.currency} {report.netGains.toLocaleString()} •{" "}
                              {report.transactions.length} transactions
                            </p>
                            <p className="text-xs text-gray-500">
                              Generated on {new Date(report.generatedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm" onClick={() => exportReport(report, "pdf")}>
                              <Download className="h-4 w-4 mr-1" />
                              PDF
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => exportReport(report, "csv")}>
                              <Download className="h-4 w-4 mr-1" />
                              CSV
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Rest of the tabs remain the same... */}
          {/* I'll keep the other tabs unchanged for brevity */}

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Add Transaction Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Add Transaction</CardTitle>
                  <CardDescription>Manually add a crypto transaction</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="type">Transaction Type</Label>
                    <Select
                      value={newTransaction.type}
                      onValueChange={(value) => setNewTransaction({ ...newTransaction, type: value as any })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="buy">Buy</SelectItem>
                        <SelectItem value="sell">Sell</SelectItem>
                        <SelectItem value="trade">Trade</SelectItem>
                        <SelectItem value="income">Income</SelectItem>
                        <SelectItem value="expense">Expense</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input
                      type="date"
                      value={newTransaction.date}
                      onChange={(e) => setNewTransaction({ ...newTransaction, date: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="asset">Asset</Label>
                    <Input
                      placeholder="BTC, ETH, etc."
                      value={newTransaction.asset || ""}
                      onChange={(e) => setNewTransaction({ ...newTransaction, asset: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                      type="number"
                      step="0.00000001"
                      placeholder="0.00000000"
                      value={newTransaction.amount || ""}
                      onChange={(e) =>
                        setNewTransaction({ ...newTransaction, amount: Number.parseFloat(e.target.value) })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="price">Price ({selectedTaxRule.currency})</Label>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={newTransaction.price || ""}
                      onChange={(e) =>
                        setNewTransaction({ ...newTransaction, price: Number.parseFloat(e.target.value) })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="fee">Fee ({selectedTaxRule.currency})</Label>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={newTransaction.fee || ""}
                      onChange={(e) =>
                        setNewTransaction({ ...newTransaction, fee: Number.parseFloat(e.target.value) || 0 })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="exchange">Exchange</Label>
                    <Input
                      placeholder="Binance, Coinbase, etc."
                      value={newTransaction.exchange || ""}
                      onChange={(e) => setNewTransaction({ ...newTransaction, exchange: e.target.value })}
                    />
                  </div>

                  <Button onClick={addTransaction} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Transaction
                  </Button>
                </CardContent>
              </Card>

              {/* Transactions List */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Transaction History</CardTitle>
                    <CardDescription>{transactions.length} total transactions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {transactions.length > 0 ? (
                      <div className="space-y-2 max-h-96 overflow-y-auto">
                        {transactions
                          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                          .map((tx) => (
                            <div key={tx.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <Badge
                                  variant={
                                    tx.type === "buy" ? "default" : tx.type === "sell" ? "destructive" : "secondary"
                                  }
                                >
                                  {tx.type.toUpperCase()}
                                </Badge>
                                <div>
                                  <p className="font-medium">
                                    {tx.amount} {tx.asset}
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    {selectedTaxRule.currency} {tx.price.toLocaleString()} •{" "}
                                    {new Date(tx.date).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-medium">
                                  {selectedTaxRule.currency} {(tx.amount * tx.price).toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-600">{tx.exchange}</p>
                              </div>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No Transactions</h3>
                        <p className="text-gray-600">Add your first crypto transaction to get started</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Generated Tax Reports</CardTitle>
                <CardDescription>Download and manage your crypto tax reports</CardDescription>
              </CardHeader>
              <CardContent>
                {taxReports.length > 0 ? (
                  <div className="space-y-4">
                    {taxReports.map((report) => {
                      const reportTaxRule = TAX_RULES[report.country as keyof typeof TAX_RULES] || TAX_RULES.US
                      return (
                        <div key={report.id} className="border rounded-lg p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-lg font-semibold">
                                {report.year} {reportTaxRule.name} Tax Report
                              </h3>
                              <p className="text-sm text-gray-600">
                                Generated on {new Date(report.generatedAt).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge variant="secondary">{report.transactions.length} transactions</Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                            <div className="text-center p-3 bg-green-50 rounded-lg">
                              <p className="text-sm text-green-600 font-medium">Total Gains</p>
                              <p className="text-lg font-bold text-green-700">
                                {reportTaxRule.currency} {report.totalGains.toLocaleString()}
                              </p>
                            </div>
                            <div className="text-center p-3 bg-red-50 rounded-lg">
                              <p className="text-sm text-red-600 font-medium">Total Losses</p>
                              <p className="text-lg font-bold text-red-700">
                                {reportTaxRule.currency} {report.totalLosses.toLocaleString()}
                              </p>
                            </div>
                            <div className="text-center p-3 bg-blue-50 rounded-lg">
                              <p className="text-sm text-blue-600 font-medium">Net Gains</p>
                              <p className="text-lg font-bold text-blue-700">
                                {reportTaxRule.currency} {report.netGains.toLocaleString()}
                              </p>
                            </div>
                            <div className="text-center p-3 bg-purple-50 rounded-lg">
                              <p className="text-sm text-purple-600 font-medium">Estimated Tax</p>
                              <p className="text-lg font-bold text-purple-700">
                                {reportTaxRule.currency}{" "}
                                {Math.max(
                                  0,
                                  (report.netGains - reportTaxRule.exemption) * reportTaxRule.taxRate,
                                ).toLocaleString()}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button variant="outline" onClick={() => exportReport(report, "pdf")}>
                              <Download className="h-4 w-4 mr-2" />
                              Export PDF
                            </Button>
                            <Button variant="outline" onClick={() => exportReport(report, "csv")}>
                              <Download className="h-4 w-4 mr-2" />
                              Export CSV
                            </Button>
                            <Button variant="outline" onClick={() => exportReport(report, "xlsx")}>
                              <Download className="h-4 w-4 mr-2" />
                              Export Excel
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No Tax Reports Generated</h3>
                    <p className="text-gray-600 mb-6">Generate your first tax report to see it here</p>
                    <Button onClick={() => setActiveTab("overview")}>
                      <Calculator className="h-4 w-4 mr-2" />
                      Generate Tax Report
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Connect Exchange APIs</CardTitle>
                  <CardDescription>
                    Securely connect your exchange accounts to import transactions automatically
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      Your API keys are encrypted and stored securely. We only use read-only permissions.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 gap-4">
                    <ExchangeConnectionCard
                      exchange="binance"
                      name="Binance"
                      logo="/placeholder.svg?height=32&width=32&text=B"
                      isConnected={connectedExchanges.includes("binance")}
                      onConnect={() => connectExchange("binance")}
                      onDisconnect={() => disconnectExchange("binance")}
                    />
                    <ExchangeConnectionCard
                      exchange="coinbase"
                      name="Coinbase Pro"
                      logo="/placeholder.svg?height=32&width=32&text=C"
                      isConnected={connectedExchanges.includes("coinbase")}
                      onConnect={() => connectExchange("coinbase")}
                      onDisconnect={() => disconnectExchange("coinbase")}
                    />
                    <ExchangeConnectionCard
                      exchange="kraken"
                      name="Kraken"
                      logo="/placeholder.svg?height=32&width=32&text=K"
                      isConnected={connectedExchanges.includes("kraken")}
                      onConnect={() => connectExchange("kraken")}
                      onDisconnect={() => disconnectExchange("kraken")}
                    />
                    <ExchangeConnectionCard
                      exchange="kucoin"
                      name="KuCoin"
                      logo="/placeholder.svg?height=32&width=32&text=KC"
                      isConnected={connectedExchanges.includes("kucoin")}
                      onConnect={() => connectExchange("kucoin")}
                      onDisconnect={() => disconnectExchange("kucoin")}
                    />
                    <ExchangeConnectionCard
                      exchange="bybit"
                      name="Bybit"
                      logo="/placeholder.svg?height=32&width=32&text=BB"
                      isConnected={connectedExchanges.includes("bybit")}
                      onConnect={() => connectExchange("bybit")}
                      onDisconnect={() => disconnectExchange("bybit")}
                    />
                    <ExchangeConnectionCard
                      exchange="okx"
                      name="OKX"
                      logo="/placeholder.svg?height=32&width=32&text=OKX"
                      isConnected={connectedExchanges.includes("okx")}
                      onConnect={() => connectExchange("okx")}
                      onDisconnect={() => disconnectExchange("okx")}
                    />
                  </div>

                  {connectedExchanges.length > 0 && (
                    <div className="mt-6">
                      <Button onClick={syncAllExchanges} disabled={isSyncing} className="w-full">
                        {isSyncing ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                            Syncing Transactions...
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4 mr-2" />
                            Sync All Connected Exchanges
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Import CSV File</CardTitle>
                  <CardDescription>Upload a CSV file with your transaction data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-sm text-gray-600 mb-2">Drag and drop your CSV file here, or click to browse</p>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose File
                    </Button>
                  </div>

                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      CSV should include: Date, Type, Asset, Amount, Price, Fee, Exchange
                    </AlertDescription>
                  </Alert>

                  <Button className="w-full" disabled>
                    <Upload className="h-4 w-4 mr-2" />
                    Import Transactions
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tax Calculation Settings</CardTitle>
                <CardDescription>Configure how your taxes are calculated</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="cost-basis">Cost Basis Method</Label>
                  <Select defaultValue="fifo">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fifo">FIFO (First In, First Out)</SelectItem>
                      <SelectItem value="lifo">LIFO (Last In, First Out)</SelectItem>
                      <SelectItem value="hifo">HIFO (Highest In, First Out)</SelectItem>
                      <SelectItem value="specific">Specific Identification</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-600 mt-1">
                    FIFO is the most common method and required in some countries
                  </p>
                </div>

                <div>
                  <Label htmlFor="default-country">Default Tax Country</Label>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="US">🇺🇸 United States</SelectItem>
                      <SelectItem value="CA">🇨🇦 Canada</SelectItem>
                      <SelectItem value="UK">🇬🇧 United Kingdom</SelectItem>
                      <SelectItem value="AU">🇦🇺 Australia</SelectItem>
                      <SelectItem value="DE">🇩🇪 Germany</SelectItem>
                      <SelectItem value="FR">🇫🇷 France</SelectItem>
                      <SelectItem value="IT">🇮🇹 Italy</SelectItem>
                      <SelectItem value="ES">🇪🇸 Spain</SelectItem>
                      <SelectItem value="NL">🇳🇱 Netherlands</SelectItem>
                      <SelectItem value="BE">🇧🇪 Belgium</SelectItem>
                      <SelectItem value="AT">🇦🇹 Austria</SelectItem>
                      <SelectItem value="CH">🇨🇭 Switzerland</SelectItem>
                      <SelectItem value="SE">🇸🇪 Sweden</SelectItem>
                      <SelectItem value="NO">🇳🇴 Norway</SelectItem>
                      <SelectItem value="DK">🇩🇰 Denmark</SelectItem>
                      <SelectItem value="FI">🇫🇮 Finland</SelectItem>
                      <SelectItem value="PT">🇵🇹 Portugal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="currency">Base Currency</Label>
                  <Select value={selectedTaxRule.currency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                      <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                      <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                      <SelectItem value="CHF">CHF - Swiss Franc</SelectItem>
                      <SelectItem value="SEK">SEK - Swedish Krona</SelectItem>
                      <SelectItem value="NOK">NOK - Norwegian Krone</SelectItem>
                      <SelectItem value="DKK">DKK - Danish Krone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button>
                  <Settings className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
