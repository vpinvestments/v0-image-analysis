"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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

const exchanges = ["Binance", "Coinbase", "Kraken", "Bitfinex", "KuCoin", "Huobi", "OKX", "Gate.io", "Other"]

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
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Validate required fields
      if (!formData.symbol || !formData.quantity || !formData.price || !formData.date) {
        throw new Error("Please fill in all required fields")
      }

      const quantity = Number.parseFloat(formData.quantity)
      const price = Number.parseFloat(formData.price)
      const fees = formData.fees ? Number.parseFloat(formData.fees) : 0

      if (isNaN(quantity) || quantity <= 0) {
        throw new Error("Quantity must be a positive number")
      }

      if (isNaN(price) || price <= 0) {
        throw new Error("Price must be a positive number")
      }

      if (formData.fees && (isNaN(fees) || fees < 0)) {
        throw new Error("Fees must be a non-negative number")
      }

      const total = quantity * price + fees

      const transaction: Omit<Transaction, "id"> = {
        type: formData.type,
        symbol: formData.symbol.toUpperCase(),
        quantity,
        price,
        total,
        date: formData.date,
        exchange: formData.exchange || undefined,
        fees: fees > 0 ? fees : undefined,
      }

      console.log("Submitting transaction:", transaction)
      await onSubmit(transaction)

      // Reset form on success
      setFormData({
        type: "buy",
        symbol: "",
        quantity: "",
        price: "",
        date: new Date().toISOString().split("T")[0],
        exchange: "",
        fees: "",
      })

      onClose()
    } catch (error) {
      console.error("Error in transaction form:", error)
      setError(error instanceof Error ? error.message : "Failed to add transaction")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (!loading) {
      setFormData({
        type: "buy",
        symbol: "",
        quantity: "",
        price: "",
        date: new Date().toISOString().split("T")[0],
        exchange: "",
        fees: "",
      })
      setError(null)
      onClose()
    }
  }

  const calculateTotal = () => {
    const quantity = Number.parseFloat(formData.quantity) || 0
    const price = Number.parseFloat(formData.price) || 0
    const fees = Number.parseFloat(formData.fees) || 0
    return quantity * price + fees
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-white/10 backdrop-blur-md border-white/20 text-white">
        <DialogHeader>
          <DialogTitle className="text-white">Add Transaction</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>
          )}

          {/* Transaction Type */}
          <div className="space-y-2">
            <Label htmlFor="type" className="text-white">
              Transaction Type *
            </Label>
            <Select
              value={formData.type}
              onValueChange={(value: "buy" | "sell") => setFormData({ ...formData, type: value })}
            >
              <SelectTrigger className="border-white/20 text-white bg-white/10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="buy">Buy</SelectItem>
                <SelectItem value="sell">Sell</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Symbol */}
          <div className="space-y-2">
            <Label htmlFor="symbol" className="text-white">
              Cryptocurrency Symbol *
            </Label>
            <Select value={formData.symbol} onValueChange={(value) => setFormData({ ...formData, symbol: value })}>
              <SelectTrigger className="border-white/20 text-white bg-white/10">
                <SelectValue placeholder="Select or type symbol" />
              </SelectTrigger>
              <SelectContent>
                {popularCryptos.map((crypto) => (
                  <SelectItem key={crypto} value={crypto}>
                    {crypto}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              type="text"
              placeholder="Or type custom symbol (e.g., BTC)"
              value={formData.symbol}
              onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
              className="border-white/20 text-white bg-white/10 placeholder:text-slate-400"
            />
          </div>

          {/* Quantity */}
          <div className="space-y-2">
            <Label htmlFor="quantity" className="text-white">
              Quantity *
            </Label>
            <Input
              type="number"
              step="any"
              placeholder="0.00000000"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              className="border-white/20 text-white bg-white/10 placeholder:text-slate-400"
              required
            />
          </div>

          {/* Price */}
          <div className="space-y-2">
            <Label htmlFor="price" className="text-white">
              Price per Unit (USD) *
            </Label>
            <Input
              type="number"
              step="any"
              placeholder="0.00"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="border-white/20 text-white bg-white/10 placeholder:text-slate-400"
              required
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date" className="text-white">
              Transaction Date *
            </Label>
            <Input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="border-white/20 text-white bg-white/10"
              required
            />
          </div>

          {/* Exchange */}
          <div className="space-y-2">
            <Label htmlFor="exchange" className="text-white">
              Exchange (Optional)
            </Label>
            <Select value={formData.exchange} onValueChange={(value) => setFormData({ ...formData, exchange: value })}>
              <SelectTrigger className="border-white/20 text-white bg-white/10">
                <SelectValue placeholder="Select exchange" />
              </SelectTrigger>
              <SelectContent>
                {exchanges.map((exchange) => (
                  <SelectItem key={exchange} value={exchange}>
                    {exchange}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Fees */}
          <div className="space-y-2">
            <Label htmlFor="fees" className="text-white">
              Fees (USD, Optional)
            </Label>
            <Input
              type="number"
              step="any"
              placeholder="0.00"
              value={formData.fees}
              onChange={(e) => setFormData({ ...formData, fees: e.target.value })}
              className="border-white/20 text-white bg-white/10 placeholder:text-slate-400"
            />
          </div>

          {/* Total Calculation */}
          {formData.quantity && formData.price && (
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Total Cost:</span>
                <span className="text-white font-bold">${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              {loading ? "Adding..." : "Add Transaction"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddTransactionModal
