"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import {
  Calculator,
  FileText,
  Download,
  Upload,
  Plus,
  DollarSign,
  TrendingUp,
  AlertCircle,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

// Mock data for crypto transactions
const mockTransactions = [
  {
    id: 1,
    date: "2024-01-15",
    type: "buy",
    asset: "BTC",
    amount: 0.5,
    price: 42000,
    value: 21000,
    exchange: "Coinbase",
    fees: 105,
    taxEvent: false,
  },
  {
    id: 2,
    date: "2024-01-10",
    type: "sell",
    asset: "ETH",
    amount: 5,
    price: 2500,
    value: 12500,
    exchange: "Binance",
    fees: 62.5,
    taxEvent: true,
    gainLoss: 2500,
  },
  {
    id: 3,
    date: "2024-01-08",
    type: "trade",
    asset: "SOL",
    amount: 100,
    price: 95,
    value: 9500,
    exchange: "Kraken",
    fees: 47.5,
    taxEvent: true,
    gainLoss: -500,
  },
  {
    id: 4,
    date: "2024-01-05",
    type: "stake",
    asset: "ADA",
    amount: 1000,
    price: 0.48,
    value: 480,
    exchange: "Cardano Network",
    fees: 2,
    taxEvent: false,
  },
  {
    id: 5,
    date: "2024-01-03",
    type: "mining",
    asset: "BTC",
    amount: 0.01,
    price: 41500,
    value: 415,
    exchange: "Mining Pool",
    fees: 0,
    taxEvent: true,
    gainLoss: 415,
  },
]

const mockTaxSummary = {
  totalGains: 15420,
  totalLosses: -3250,
  netGains: 12170,
  shortTermGains: 8920,
  longTermGains: 3250,
  stakingIncome: 1240,
  miningIncome: 2180,
  defiIncome: 890,
  totalTaxableIncome: 16480,
  estimatedTax: 4944,
  effectiveRate: 30,
}

const taxMethods = [
  { value: "fifo", label: "FIFO (First In, First Out)", description: "Most common method, sells oldest assets first" },
  { value: "lifo", label: "LIFO (Last In, First Out)", description: "Sells newest assets first" },
  { value: "hifo", label: "HIFO (Highest In, First Out)", description: "Sells highest cost basis assets first" },
  { value: "specific", label: "Specific Identification", description: "Manually select which assets to sell" },
]

const supportedCountries = [
  { value: "us", label: "United States", forms: ["Form 8949", "Schedule D"] },
  { value: "uk", label: "United Kingdom", forms: ["Capital Gains Tax"] },
  { value: "ca", label: "Canada", forms: ["Schedule 3"] },
  { value: "au", label: "Australia", forms: ["Capital Gains Tax"] },
  { value: "de", label: "Germany", forms: ["Anlage SO"] },
]

export default function CryptoTaxCalculator() {
  const [activeTab, setActiveTab] = useState("transactions")
  const [selectedCountry, setSelectedCountry] = useState("us")
  const [taxMethod, setTaxMethod] = useState("fifo")
  const [taxYear, setTaxYear] = useState("2024")
  const [isCalculating, setIsCalculating] = useState(false)
  const [includeStaking, setIncludeStaking] = useState(true)
  const [includeMining, setIncludeMining] = useState(true)
  const [includeDefi, setIncludeDefi] = useState(true)

  const [transactions, setTransactions] = useState<any[]>([])

  const calculateTaxes = () => {
    setIsCalculating(true)
    setTimeout(() => {
      setIsCalculating(false)
    }, 3000)
  }

  const getTransactionTypeColor = (type: string) => {
    const colors = {
      buy: "bg-green-500/20 text-green-400 border-green-500/30",
      sell: "bg-red-500/20 text-red-400 border-red-500/30",
      trade: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      stake: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      mining: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      defi: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    }
    return colors[type as keyof typeof colors] || colors.trade
  }

  const getGainLossColor = (gainLoss: number) => {
    return gainLoss >= 0 ? "text-green-400" : "text-red-400"
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-3 text-white">
                <Calculator className="h-8 w-8 text-green-400" />
                Crypto Tax Calculator
              </h1>
              <p className="text-gray-400 mt-1">Calculate your cryptocurrency tax obligations with precision</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent">
              <Upload className="h-4 w-4 mr-2" />
              Import CSV
            </Button>
            <Button onClick={calculateTaxes} disabled={isCalculating} className="bg-green-600 hover:bg-green-700">
              {isCalculating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Calculating...
                </>
              ) : (
                <>
                  <Calculator className="h-4 w-4 mr-2" />
                  Calculate Taxes
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Tax Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Net Capital Gains</p>
                  <p className="text-2xl font-bold text-green-400">${mockTaxSummary.netGains.toLocaleString()}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-400" />
              </div>
              <p className="text-green-400 text-sm mt-2">+12.5% vs last year</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Estimated Tax</p>
                  <p className="text-2xl font-bold text-red-400">${mockTaxSummary.estimatedTax.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-red-400" />
              </div>
              <p className="text-gray-400 text-sm mt-2">{mockTaxSummary.effectiveRate}% effective rate</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Income</p>
                  <p className="text-2xl font-bold text-blue-400">
                    ${mockTaxSummary.totalTaxableIncome.toLocaleString()}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-400" />
              </div>
              <p className="text-gray-400 text-sm mt-2">Staking + Mining + DeFi</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Transactions</p>
                  <p className="text-2xl font-bold text-white">{mockTransactions.length}</p>
                </div>
                <FileText className="h-8 w-8 text-purple-400" />
              </div>
              <p className="text-gray-400 text-sm mt-2">Processed for {taxYear}</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-gray-900 border-gray-800">
            <TabsTrigger value="transactions" className="data-[state=active]:bg-green-600">
              <FileText className="h-4 w-4 mr-2" />
              Transactions
            </TabsTrigger>
            <TabsTrigger value="summary" className="data-[state=active]:bg-green-600">
              <Calculator className="h-4 w-4 mr-2" />
              Tax Summary
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-green-600">
              <Download className="h-4 w-4 mr-2" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-green-600">
              <AlertCircle className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Transaction History</h3>
              <div className="flex items-center gap-3">
                <Select value={taxYear} onValueChange={setTaxYear}>
                  <SelectTrigger className="w-32 bg-gray-800 border-gray-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Transaction
                </Button>
              </div>
            </div>

            <Card className="bg-gray-900 border-gray-800">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-gray-800">
                      <tr>
                        <th className="text-left p-4 text-gray-400 font-medium">Date</th>
                        <th className="text-left p-4 text-gray-400 font-medium">Type</th>
                        <th className="text-left p-4 text-gray-400 font-medium">Asset</th>
                        <th className="text-left p-4 text-gray-400 font-medium">Amount</th>
                        <th className="text-left p-4 text-gray-400 font-medium">Price</th>
                        <th className="text-left p-4 text-gray-400 font-medium">Value</th>
                        <th className="text-left p-4 text-gray-400 font-medium">Gain/Loss</th>
                        <th className="text-left p-4 text-gray-400 font-medium">Tax Event</th>
                        <th className="text-left p-4 text-gray-400 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/*{mockTransactions.map((transaction) => (*/}
                      {/*  <tr key={transaction.id} className="border-b border-gray-800 hover:bg-gray-800/50">*/}
                      {/*    <td className="p-4 text-white">{transaction.date}</td>*/}
                      {/*    <td className="p-4">*/}
                      {/*      <Badge className={getTransactionTypeColor(transaction.type)}>*/}
                      {/*        {transaction.type.toUpperCase()}*/}
                      {/*      </Badge>*/}
                      {/*    </td>*/}
                      {/*    <td className="p-4 text-white font-medium">{transaction.asset}</td>*/}
                      {/*    <td className="p-4 text-white">{transaction.amount}</td>*/}
                      {/*    <td className="p-4 text-white">${transaction.price.toLocaleString()}</td>*/}
                      {/*    <td className="p-4 text-white">${transaction.value.toLocaleString()}</td>*/}
                      {/*    <td className="p-4">*/}
                      {/*      {transaction.gainLoss !== undefined ? (*/}
                      {/*        <span className={getGainLossColor(transaction.gainLoss)}>*/}
                      {/*          {transaction.gainLoss >= 0 ? "+" : ""}${transaction.gainLoss.toLocaleString()}*/}
                      {/*        </span>*/}
                      {/*      ) : (*/}
                      {/*        <span className="text-gray-400">-</span>*/}
                      {/*      )}*/}
                      {/*    </td>*/}
                      {/*    <td className="p-4">*/}
                      {/*      {transaction.taxEvent ? (*/}
                      {/*        <CheckCircle className="h-4 w-4 text-green-400" />*/}
                      {/*      ) : (*/}
                      {/*        <Clock className="h-4 w-4 text-gray-400" />*/}
                      {/*      )}*/}
                      {/*    </td>*/}
                      {/*    <td className="p-4">*/}
                      {/*      <div className="flex items-center gap-2">*/}
                      {/*        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white">*/}
                      {/*          <Edit className="h-4 w-4" />*/}
                      {/*        </Button>*/}
                      {/*        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-red-400">*/}
                      {/*          <Trash2 className="h-4 w-4" />*/}
                      {/*        </Button>*/}
                      {/*      </div>*/}
                      {/*    </td>*/}
                      {/*  </tr>*/}
                      {/*))}*/}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tax Summary Tab */}
          <TabsContent value="summary" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-400" />
                    Capital Gains Summary
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Breakdown of your capital gains and losses
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Total Gains</span>
                      <span className="text-green-400 font-semibold">
                        +${mockTaxSummary.totalGains.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Total Losses</span>
                      <span className="text-red-400 font-semibold">${mockTaxSummary.totalLosses.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-700 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">Net Capital Gains</span>
                        <span className="text-green-400 font-bold text-lg">
                          ${mockTaxSummary.netGains.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-gray-700">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Short-term Gains</span>
                      <span className="text-white">${mockTaxSummary.shortTermGains.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Long-term Gains</span>
                      <span className="text-white">${mockTaxSummary.longTermGains.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-blue-400" />
                    Income Summary
                  </CardTitle>
                  <CardDescription className="text-gray-400">Other taxable crypto income sources</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Staking Rewards</span>
                      <span className="text-white">${mockTaxSummary.stakingIncome.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Mining Income</span>
                      <span className="text-white">${mockTaxSummary.miningIncome.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">DeFi Income</span>
                      <span className="text-white">${mockTaxSummary.defiIncome.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-700 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">Total Income</span>
                        <span className="text-blue-400 font-bold text-lg">
                          ${mockTaxSummary.totalTaxableIncome.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-700">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-medium">Estimated Tax Owed</span>
                      <span className="text-red-400 font-bold text-xl">
                        ${mockTaxSummary.estimatedTax.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={mockTaxSummary.effectiveRate} className="h-2" />
                    <p className="text-gray-400 text-sm mt-1">{mockTaxSummary.effectiveRate}% effective tax rate</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {supportedCountries.map((country) => (
                <Card key={country.value} className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">{country.label}</CardTitle>
                    <CardDescription className="text-gray-400">
                      Tax forms and reports for {country.label}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {country.forms.map((form, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-800 rounded">
                          <span className="text-white text-sm">{form}</span>
                          <Button size="sm" variant="outline" className="bg-transparent border-gray-600 text-gray-300">
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full bg-green-600 hover:bg-green-700">Generate Report</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Tax Calculation Settings</CardTitle>
                  <CardDescription className="text-gray-400">Configure how your taxes are calculated</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-white">Country/Region</Label>
                    <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        {supportedCountries.map((country) => (
                          <SelectItem key={country.value} value={country.value} className="text-white">
                            {country.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white">Cost Basis Method</Label>
                    <Select value={taxMethod} onValueChange={setTaxMethod}>
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        {taxMethods.map((method) => (
                          <SelectItem key={method.value} value={method.value} className="text-white">
                            {method.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-gray-400 text-sm">
                      {taxMethods.find((m) => m.value === taxMethod)?.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-white">Include in Tax Calculations</Label>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="include-staking" className="text-white">
                          Staking Rewards
                        </Label>
                        <Switch id="include-staking" checked={includeStaking} onCheckedChange={setIncludeStaking} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="include-mining" className="text-white">
                          Mining Income
                        </Label>
                        <Switch id="include-mining" checked={includeMining} onCheckedChange={setIncludeMining} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="include-defi" className="text-white">
                          DeFi Income
                        </Label>
                        <Switch id="include-defi" checked={includeDefi} onCheckedChange={setIncludeDefi} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Data Import Settings</CardTitle>
                  <CardDescription className="text-gray-400">Configure automatic data imports</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white">Exchange API Keys</Label>
                      <p className="text-gray-400 text-sm mb-3">
                        Connect your exchanges for automatic transaction import
                      </p>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start bg-transparent border-gray-600">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Coinbase
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent border-gray-600">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Binance
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent border-gray-600">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Kraken
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-white">CSV Import Format</Label>
                      <Select defaultValue="standard">
                        <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          <SelectItem value="standard">Standard Format</SelectItem>
                          <SelectItem value="coinbase">Coinbase Format</SelectItem>
                          <SelectItem value="binance">Binance Format</SelectItem>
                          <SelectItem value="custom">Custom Format</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-white">Notes</Label>
                      <Textarea
                        placeholder="Add any additional notes for your tax professional..."
                        className="bg-gray-800 border-gray-700 text-white"
                        rows={3}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
