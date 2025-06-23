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
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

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
  totalGains: number
  totalLosses: number
  netGains: number
  taxableIncome: number
  transactions: Transaction[]
  generatedAt: string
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

  const exportReport = (report: TaxReport, format: "pdf" | "csv" | "xlsx") => {
    // Create export data
    const exportData = {
      report,
      format,
      generatedBy: "VP Investments Crypto Tax Calculator",
      exportedAt: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `crypto-tax-report-${report.year}.${format}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: "Success",
      description: `Tax report exported as ${format.toUpperCase()}`,
    })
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
              {selectedCountry} Tax Rules
            </Badge>
          </div>
        </div>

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
              <div className="text-2xl font-bold text-green-600">${totalGains.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">From sales</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Costs</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">${totalLosses.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">From purchases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Net Gains</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${netGains >= 0 ? "text-green-600" : "text-red-600"}`}>
                ${netGains.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">Taxable amount</p>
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
                          <SelectItem value="IE">🇮🇪 Ireland</SelectItem>
                          <SelectItem value="LU">🇱🇺 Luxembourg</SelectItem>
                          <SelectItem value="PL">🇵🇱 Poland</SelectItem>
                          <SelectItem value="CZ">🇨🇿 Czech Republic</SelectItem>
                          <SelectItem value="HU">🇭🇺 Hungary</SelectItem>
                          <SelectItem value="SK">🇸🇰 Slovakia</SelectItem>
                          <SelectItem value="SI">🇸🇮 Slovenia</SelectItem>
                          <SelectItem value="HR">🇭🇷 Croatia</SelectItem>
                          <SelectItem value="BG">🇧🇬 Bulgaria</SelectItem>
                          <SelectItem value="RO">🇷🇴 Romania</SelectItem>
                          <SelectItem value="GR">🇬🇷 Greece</SelectItem>
                          <SelectItem value="CY">🇨🇾 Cyprus</SelectItem>
                          <SelectItem value="MT">🇲🇹 Malta</SelectItem>
                          <SelectItem value="EE">🇪🇪 Estonia</SelectItem>
                          <SelectItem value="LV">🇱🇻 Latvia</SelectItem>
                          <SelectItem value="LT">🇱🇹 Lithuania</SelectItem>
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

                  <Button
                    onClick={generateTaxReport}
                    disabled={isGenerating || currentYearTransactions.length === 0}
                    className="w-full"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Generating Report...
                      </>
                    ) : (
                      <>
                        <Calculator className="h-4 w-4 mr-2" />
                        Generate Tax Report
                      </>
                    )}
                  </Button>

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
                      <span className="text-sm">Support for 30+ countries including all EU nations</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">FIFO, LIFO, and HIFO cost basis methods</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">Capital gains and losses calculation</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">DeFi, staking, and mining income</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">Direct API integration with major exchanges</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm">EU tax compliance and reporting</span>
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
                    {taxReports.slice(0, 3).map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">{report.year} Tax Report</h4>
                          <p className="text-sm text-gray-600">
                            Net Gains: ${report.netGains.toLocaleString()} • {report.transactions.length} transactions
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
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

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
                    <Label htmlFor="price">Price (USD)</Label>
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
                    <Label htmlFor="fee">Fee (USD)</Label>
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
                                    ${tx.price.toLocaleString()} • {new Date(tx.date).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-medium">${(tx.amount * tx.price).toLocaleString()}</p>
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
                    {taxReports.map((report) => (
                      <div key={report.id} className="border rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold">{report.year} Tax Report</h3>
                            <p className="text-sm text-gray-600">
                              Generated on {new Date(report.generatedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant="secondary">{report.transactions.length} transactions</Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                          <div className="text-center p-3 bg-green-50 rounded-lg">
                            <p className="text-sm text-green-600 font-medium">Total Gains</p>
                            <p className="text-lg font-bold text-green-700">${report.totalGains.toLocaleString()}</p>
                          </div>
                          <div className="text-center p-3 bg-red-50 rounded-lg">
                            <p className="text-sm text-red-600 font-medium">Total Losses</p>
                            <p className="text-lg font-bold text-red-700">${report.totalLosses.toLocaleString()}</p>
                          </div>
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm text-blue-600 font-medium">Net Gains</p>
                            <p className="text-lg font-bold text-blue-700">${report.netGains.toLocaleString()}</p>
                          </div>
                          <div className="text-center p-3 bg-purple-50 rounded-lg">
                            <p className="text-sm text-purple-600 font-medium">Taxable Income</p>
                            <p className="text-lg font-bold text-purple-700">
                              ${report.taxableIncome.toLocaleString()}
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
                    ))}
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
                      <SelectItem value="IE">🇮🇪 Ireland</SelectItem>
                      <SelectItem value="LU">🇱🇺 Luxembourg</SelectItem>
                      <SelectItem value="PL">🇵🇱 Poland</SelectItem>
                      <SelectItem value="CZ">🇨🇿 Czech Republic</SelectItem>
                      <SelectItem value="HU">🇭🇺 Hungary</SelectItem>
                      <SelectItem value="SK">🇸🇰 Slovakia</SelectItem>
                      <SelectItem value="SI">🇸🇮 Slovenia</SelectItem>
                      <SelectItem value="HR">🇭🇷 Croatia</SelectItem>
                      <SelectItem value="BG">🇧🇬 Bulgaria</SelectItem>
                      <SelectItem value="RO">🇷🇴 Romania</SelectItem>
                      <SelectItem value="GR">🇬🇷 Greece</SelectItem>
                      <SelectItem value="CY">🇨🇾 Cyprus</SelectItem>
                      <SelectItem value="MT">🇲🇹 Malta</SelectItem>
                      <SelectItem value="EE">🇪🇪 Estonia</SelectItem>
                      <SelectItem value="LV">🇱🇻 Latvia</SelectItem>
                      <SelectItem value="LT">🇱🇹 Lithuania</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="currency">Base Currency</Label>
                  <Select defaultValue="USD">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                      <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                      <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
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
