"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, DollarSign, Hash, TrendingUp, TrendingDown } from "lucide-react"

interface Transaction {
  id: string
  type: "buy" | "sell"
  symbol: string
  quantity: number
  price: number
  total: number
  date: string
  exchange?: string
  fees?: number
}

interface AddTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (transaction: Omit<Transaction, "id">) => Promise<void>
  userId: string
}

const popularCryptos = [
  "BTC",
  "ETH",
  "BNB",
  "SOL",
  "ADA",
  "XRP",
  "DOT",
  "DOGE",
  "AVAX",
  "MATIC",
  "LINK",
  "UNI",
  "LTC",
  "BCH",
  "ATOM",
  "FTM",
  "ALGO",
  "VET",
  "ICP",
  "NEAR",
]

const exchanges = [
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

export function AddTransactionModal({ isOpen, onClose, onSubmit, userId }: AddTransactionModalProps) {
  const [formData, setFormData] = useState({
    type: "buy" as "buy" | "sell",
    symbol: "",
    quantity: "",
    price: "",
    date: new Date().toISOString().split("T")[0],
    exchange: "",
    fees: "",
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.symbol.trim()) {
      newErrors.symbol = "Symbol is required"
    }
    if (!formData.quantity || Number(formData.quantity) <= 0) {
      newErrors.quantity = "Quantity must be greater than 0"
    }
    if (!formData.price || Number(formData.price) <= 0) {
      newErrors.price = "Price must be greater than 0"
    }
    if (!formData.date) {
      newErrors.date = "Date is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      const quantity = Number(formData.quantity)
      const price = Number(formData.price)
      const fees = formData.fees ? Number(formData.fees) : 0
      const total = quantity * price + (formData.type === "buy" ? fees : -fees)

      await onSubmit({
        type: formData.type,
        symbol: formData.symbol.toUpperCase(),
        quantity,
        price,
        total,
        date: formData.date,
        exchange: formData.exchange || undefined,
        fees: fees || undefined,
      })

      // Reset form
      setFormData({
        type: "buy",
        symbol: "",
        quantity: "",
        price: "",
        date: new Date().toISOString().split("T")[0],
        exchange: "",
        fees: "",
      })
      setErrors({})
    } catch (error) {
      console.error("Error submitting transaction:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (!loading) {
      onClose()
      setErrors({})
    }
  }

  const total =
    formData.quantity && formData.price
      ? Number(formData.quantity) * Number(formData.price) + (formData.fees ? Number(formData.fees) : 0)
      : 0

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-slate-900 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center">
            {formData.type === "buy" ? (
              <TrendingUp className="h-5 w-5 mr-2 text-green-400" />
            ) : (
              <TrendingDown className="h-5 w-5 mr-2 text-red-400" />
            )}
            Add {formData.type === "buy" ? "Buy" : "Sell"} Transaction
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Transaction Type */}
          <div className="space-y-2">
            <Label className="text-white">Transaction Type</Label>
            <Select
              value={formData.type}
              onValueChange={(value: "buy" | "sell") => setFormData({ ...formData, type: value })}
            >
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                <SelectItem value="buy" className="text-white hover:bg-slate-700">
                  <div className="flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2 text-green-400" />
                    Buy
                  </div>
                </SelectItem>
                <SelectItem value="sell" className="text-white hover:bg-slate-700">
                  <div className="flex items-center">
                    <TrendingDown className="h-4 w-4 mr-2 text-red-400" />
                    Sell
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Symbol */}
          <div className="space-y-2">
            <Label className="text-white">Cryptocurrency Symbol</Label>
            <Select value={formData.symbol} onValueChange={(value) => setFormData({ ...formData, symbol: value })}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Select or type symbol" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                {popularCryptos.map((crypto) => (
                  <SelectItem key={crypto} value={crypto} className="text-white hover:bg-slate-700">
                    {crypto}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              placeholder="Or type custom symbol (e.g., BTC)"
              value={formData.symbol}
              onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
              className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400"
            />
            {errors.symbol && <p className="text-red-400 text-sm">{errors.symbol}</p>}
          </div>

          {/* Quantity and Price */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-white flex items-center">
                <Hash className="h-4 w-4 mr-1" />
                Quantity
              </Label>
              <Input
                type="number"
                step="any"
                placeholder="0.00000000"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400"
              />
              {errors.quantity && <p className="text-red-400 text-sm">{errors.quantity}</p>}
            </div>

            <div className="space-y-2">
              <Label className="text-white flex items-center">
                <DollarSign className="h-4 w-4 mr-1" />
                Price per Unit
              </Label>
              <Input
                type="number"
                step="any"
                placeholder="0.00"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400"
              />
              {errors.price && <p className="text-red-400 text-sm">{errors.price}</p>}
            </div>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label className="text-white flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              Transaction Date
            </Label>
            <Input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="bg-slate-800 border-slate-600 text-white"
            />
            {errors.date && <p className="text-red-400 text-sm">{errors.date}</p>}
          </div>

          {/* Exchange */}
          <div className="space-y-2">
            <Label className="text-white">Exchange (Optional)</Label>
            <Select value={formData.exchange} onValueChange={(value) => setFormData({ ...formData, exchange: value })}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Select exchange" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                {exchanges.map((exchange) => (
                  <SelectItem key={exchange} value={exchange} className="text-white hover:bg-slate-700">
                    {exchange}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Fees */}
          <div className="space-y-2">
            <Label className="text-white">Fees (Optional)</Label>
            <Input
              type="number"
              step="any"
              placeholder="0.00"
              value={formData.fees}
              onChange={(e) => setFormData({ ...formData, fees: e.target.value })}
              className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400"
            />
          </div>

          {/* Total */}
          {total > 0 && (
            <div className="p-4 bg-slate-800 rounded-lg border border-slate-600">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Total {formData.type === "buy" ? "Cost" : "Received"}:</span>
                <span className="text-white font-bold text-lg">
                  ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              {formData.fees && Number(formData.fees) > 0 && (
                <div className="flex justify-between items-center text-sm mt-1">
                  <span className="text-slate-400">Including fees:</span>
                  <span className="text-slate-400">${Number(formData.fees).toFixed(2)}</span>
                </div>
              )}
            </div>
          )}

          {/* Buttons */}
          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 border-slate-600 text-white hover:bg-slate-800 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className={`flex-1 ${
                formData.type === "buy" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {loading ? "Adding..." : `Add ${formData.type === "buy" ? "Buy" : "Sell"} Transaction`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddTransactionModal
