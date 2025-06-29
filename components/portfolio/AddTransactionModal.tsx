"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar, DollarSign, TrendingUp, TrendingDown, Plus } from "lucide-react"

interface Transaction {
  id?: string
  type: "buy" | "sell"
  symbol: string
  amount: number
  price: number
  total: number
  date: string
  exchange?: string
  fees?: number
  notes?: string
}

interface AddTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (transaction: Omit<Transaction, "id">) => void
}

const POPULAR_CRYPTOS = [
  { symbol: "BTC", name: "Bitcoin" },
  { symbol: "ETH", name: "Ethereum" },
  { symbol: "BNB", name: "BNB" },
  { symbol: "XRP", name: "XRP" },
  { symbol: "ADA", name: "Cardano" },
  { symbol: "DOGE", name: "Dogecoin" },
  { symbol: "SOL", name: "Solana" },
  { symbol: "TRX", name: "TRON" },
  { symbol: "DOT", name: "Polkadot" },
  { symbol: "MATIC", name: "Polygon" },
  { symbol: "LTC", name: "Litecoin" },
  { symbol: "SHIB", name: "Shiba Inu" },
  { symbol: "AVAX", name: "Avalanche" },
  { symbol: "UNI", name: "Uniswap" },
  { symbol: "LINK", name: "Chainlink" },
  { symbol: "ATOM", name: "Cosmos" },
  { symbol: "XMR", name: "Monero" },
  { symbol: "ETC", name: "Ethereum Classic" },
  { symbol: "BCH", name: "Bitcoin Cash" },
  { symbol: "NEAR", name: "NEAR Protocol" },
]

const EXCHANGES = [
  "Binance",
  "Coinbase",
  "Kraken",
  "Bitfinex",
  "KuCoin",
  "Huobi",
  "OKX",
  "Bybit",
  "Gate.io",
  "Crypto.com",
  "Other",
]

export function AddTransactionModal({ isOpen, onClose, onSubmit }: AddTransactionModalProps) {
  const [formData, setFormData] = useState<Omit<Transaction, "id">>({
    type: "buy",
    symbol: "",
    amount: 0,
    price: 0,
    total: 0,
    date: new Date().toISOString().split("T")[0],
    exchange: "",
    fees: 0,
    notes: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: keyof typeof formData, value: string | number) => {
    const newFormData = { ...formData, [field]: value }

    // Auto-calculate total when amount or price changes
    if (field === "amount" || field === "price") {
      const amount = field === "amount" ? Number(value) : formData.amount
      const price = field === "price" ? Number(value) : formData.price
      newFormData.total = amount * price
    }

    // Auto-calculate amount when total or price changes
    if (field === "total" && formData.price > 0) {
      newFormData.amount = Number(value) / formData.price
    }

    setFormData(newFormData)

    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.symbol) newErrors.symbol = "Please select a cryptocurrency"
    if (formData.amount <= 0) newErrors.amount = "Amount must be greater than 0"
    if (formData.price <= 0) newErrors.price = "Price must be greater than 0"
    if (!formData.date) newErrors.date = "Please select a date"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      onSubmit(formData)
      handleClose()
    } catch (error) {
      console.error("Error submitting transaction:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setFormData({
      type: "buy",
      symbol: "",
      amount: 0,
      price: 0,
      total: 0,
      date: new Date().toISOString().split("T")[0],
      exchange: "",
      fees: 0,
      notes: "",
    })
    setErrors({})
    setIsSubmitting(false)
    onClose()
  }

  const selectedCrypto = POPULAR_CRYPTOS.find((crypto) => crypto.symbol === formData.symbol)

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] bg-slate-900 border-slate-700 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center text-xl">
            <Plus className="h-5 w-5 mr-2 text-blue-400" />
            Add Transaction
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Transaction Type */}
          <div className="space-y-2">
            <Label className="text-white">Transaction Type</Label>
            <div className="flex space-x-2">
              <Button
                type="button"
                variant={formData.type === "buy" ? "default" : "outline"}
                className={`flex-1 ${
                  formData.type === "buy"
                    ? "bg-green-600 hover:bg-green-700"
                    : "border-slate-600 text-slate-300 hover:bg-slate-800"
                }`}
                onClick={() => handleInputChange("type", "buy")}
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Buy
              </Button>
              <Button
                type="button"
                variant={formData.type === "sell" ? "default" : "outline"}
                className={`flex-1 ${
                  formData.type === "sell"
                    ? "bg-red-600 hover:bg-red-700"
                    : "border-slate-600 text-slate-300 hover:bg-slate-800"
                }`}
                onClick={() => handleInputChange("type", "sell")}
              >
                <TrendingDown className="h-4 w-4 mr-2" />
                Sell
              </Button>
            </div>
          </div>

          {/* Cryptocurrency Selection */}
          <div className="space-y-2">
            <Label htmlFor="symbol" className="text-white">
              Cryptocurrency *
            </Label>
            <Select onValueChange={(value) => handleInputChange("symbol", value)}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Select cryptocurrency" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                {POPULAR_CRYPTOS.map((crypto) => (
                  <SelectItem key={crypto.symbol} value={crypto.symbol} className="text-white hover:bg-slate-700">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-xs font-bold">
                        {crypto.symbol.slice(0, 2)}
                      </div>
                      <span>{crypto.symbol}</span>
                      <span className="text-slate-400">- {crypto.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.symbol && <p className="text-red-400 text-sm">{errors.symbol}</p>}
          </div>

          {/* Selected Crypto Display */}
          {selectedCrypto && (
            <div className="p-3 bg-slate-800 rounded-lg border border-slate-600">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {selectedCrypto.symbol.slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{selectedCrypto.name}</h3>
                  <p className="text-slate-400 text-sm">{selectedCrypto.symbol}</p>
                </div>
                <Badge className="ml-auto bg-blue-600 text-white">
                  {formData.type === "buy" ? "Buying" : "Selling"}
                </Badge>
              </div>
            </div>
          )}

          {/* Amount and Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-white">
                Amount *
              </Label>
              <div className="relative">
                <Input
                  id="amount"
                  type="number"
                  step="any"
                  min="0"
                  value={formData.amount || ""}
                  onChange={(e) => handleInputChange("amount", Number(e.target.value))}
                  className="bg-slate-800 border-slate-600 text-white pr-16"
                  placeholder="0.00"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">
                  {formData.symbol || "CRYPTO"}
                </div>
              </div>
              {errors.amount && <p className="text-red-400 text-sm">{errors.amount}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="price" className="text-white">
                Price per Unit *
              </Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  id="price"
                  type="number"
                  step="any"
                  min="0"
                  value={formData.price || ""}
                  onChange={(e) => handleInputChange("price", Number(e.target.value))}
                  className="bg-slate-800 border-slate-600 text-white pl-10"
                  placeholder="0.00"
                />
              </div>
              {errors.price && <p className="text-red-400 text-sm">{errors.price}</p>}
            </div>
          </div>

          {/* Total Value */}
          <div className="space-y-2">
            <Label htmlFor="total" className="text-white">
              Total Value
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="total"
                type="number"
                step="any"
                min="0"
                value={formData.total || ""}
                onChange={(e) => handleInputChange("total", Number(e.target.value))}
                className="bg-slate-800 border-slate-600 text-white pl-10 text-lg font-semibold"
                placeholder="0.00"
              />
            </div>
            <p className="text-slate-400 text-sm">
              {formData.amount > 0 && formData.price > 0
                ? `${formData.amount} ${formData.symbol} × $${formData.price} = $${formData.total.toFixed(2)}`
                : "Enter amount and price to calculate total"}
            </p>
          </div>

          {/* Date and Exchange */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-white">
                Transaction Date *
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                  className="bg-slate-800 border-slate-600 text-white pl-10"
                />
              </div>
              {errors.date && <p className="text-red-400 text-sm">{errors.date}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="exchange" className="text-white">
                Exchange
              </Label>
              <Select onValueChange={(value) => handleInputChange("exchange", value)}>
                <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                  <SelectValue placeholder="Select exchange" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-600">
                  {EXCHANGES.map((exchange) => (
                    <SelectItem key={exchange} value={exchange} className="text-white hover:bg-slate-700">
                      {exchange}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Fees */}
          <div className="space-y-2">
            <Label htmlFor="fees" className="text-white">
              Transaction Fees
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="fees"
                type="number"
                step="any"
                min="0"
                value={formData.fees || ""}
                onChange={(e) => handleInputChange("fees", Number(e.target.value))}
                className="bg-slate-800 border-slate-600 text-white pl-10"
                placeholder="0.00"
              />
            </div>
            <p className="text-slate-400 text-sm">Optional: Enter any trading fees or commissions</p>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-white">
              Notes
            </Label>
            <Textarea
              id="notes"
              value={formData.notes || ""}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              className="bg-slate-800 border-slate-600 text-white"
              placeholder="Add any additional notes about this transaction..."
              rows={3}
            />
          </div>

          {/* Transaction Summary */}
          {formData.symbol && formData.amount > 0 && formData.price > 0 && (
            <div className="p-4 bg-slate-800 rounded-lg border border-slate-600">
              <h3 className="font-semibold text-white mb-3">Transaction Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Type:</span>
                  <Badge className={formData.type === "buy" ? "bg-green-600" : "bg-red-600"}>
                    {formData.type.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Asset:</span>
                  <span className="text-white">{formData.symbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Amount:</span>
                  <span className="text-white">
                    {formData.amount} {formData.symbol}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Price:</span>
                  <span className="text-white">${formData.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total:</span>
                  <span className="text-white font-semibold">${formData.total.toLocaleString()}</span>
                </div>
                {formData.fees && formData.fees > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Fees:</span>
                    <span className="text-white">${formData.fees.toLocaleString()}</span>
                  </div>
                )}
                {formData.exchange && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Exchange:</span>
                    <span className="text-white">{formData.exchange}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="border-slate-600 text-slate-300 hover:bg-slate-800 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !formData.symbol || formData.amount <= 0 || formData.price <= 0}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Adding...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Transaction
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddTransactionModal
