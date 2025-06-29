"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowUpRight, ArrowDownRight, Calculator, Calendar, Building2 } from "lucide-react"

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
  { symbol: "BTC", name: "Bitcoin" },
  { symbol: "ETH", name: "Ethereum" },
  { symbol: "BNB", name: "Binance Coin" },
  { symbol: "SOL", name: "Solana" },
  { symbol: "ADA", name: "Cardano" },
  { symbol: "XRP", name: "Ripple" },
  { symbol: "DOT", name: "Polkadot" },
  { symbol: "DOGE", name: "Dogecoin" },
  { symbol: "AVAX", name: "Avalanche" },
  { symbol: "MATIC", name: "Polygon" },
  { symbol: "LINK", name: "Chainlink" },
  { symbol: "UNI", name: "Uniswap" },
  { symbol: "LTC", name: "Litecoin" },
  { symbol: "BCH", name: "Bitcoin Cash" },
  { symbol: "ATOM", name: "Cosmos" },
  { symbol: "FTM", name: "Fantom" },
  { symbol: "ALGO", name: "Algorand" },
  { symbol: "VET", name: "VeChain" },
  { symbol: "ICP", name: "Internet Computer" },
  { symbol: "NEAR", name: "NEAR Protocol" },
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
  const [type, setType] = useState<"buy" | "sell">("buy")
  const [symbol, setSymbol] = useState("")
  const [customSymbol, setCustomSymbol] = useState("")
  const [quantity, setQuantity] = useState("")
  const [price, setPrice] = useState("")
  const [fees, setFees] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [exchange, setExchange] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const finalSymbol = symbol === "custom" ? customSymbol.toUpperCase() : symbol
  const numQuantity = Number.parseFloat(quantity) || 0
  const numPrice = Number.parseFloat(price) || 0
  const numFees = Number.parseFloat(fees) || 0
  const subtotal = numQuantity * numPrice
  const total = type === "buy" ? subtotal + numFees : subtotal - numFees

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!finalSymbol || !quantity || !price || !date) {
      setError("Please fill in all required fields")
      return
    }

    if (numQuantity <= 0 || numPrice <= 0) {
      setError("Quantity and price must be greater than 0")
      return
    }

    setLoading(true)

    try {
      await onSubmit({
        type,
        symbol: finalSymbol,
        quantity: numQuantity,
        price: numPrice,
        total: Math.abs(total),
        date,
        exchange: exchange || undefined,
        fees: numFees > 0 ? numFees : undefined,
      })

      // Reset form
      setType("buy")
      setSymbol("")
      setCustomSymbol("")
      setQuantity("")
      setPrice("")
      setFees("")
      setDate(new Date().toISOString().split("T")[0])
      setExchange("")
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to add transaction")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (!loading) {
      onClose()
      setError("")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center">
            {type === "buy" ? (
              <ArrowUpRight className="h-5 w-5 mr-2 text-green-400" />
            ) : (
              <ArrowDownRight className="h-5 w-5 mr-2 text-red-400" />
            )}
            Add {type === "buy" ? "Buy" : "Sell"} Transaction
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Transaction Type */}
          <div className="flex space-x-2">
            <Button
              type="button"
              variant={type === "buy" ? "default" : "outline"}
              className={`flex-1 ${
                type === "buy"
                  ? "bg-green-600 hover:bg-green-700"
                  : "border-slate-600 text-slate-300 hover:bg-slate-800"
              }`}
              onClick={() => setType("buy")}
            >
              <ArrowUpRight className="h-4 w-4 mr-2" />
              Buy
            </Button>
            <Button
              type="button"
              variant={type === "sell" ? "default" : "outline"}
              className={`flex-1 ${
                type === "sell" ? "bg-red-600 hover:bg-red-700" : "border-slate-600 text-slate-300 hover:bg-slate-800"
              }`}
              onClick={() => setType("sell")}
            >
              <ArrowDownRight className="h-4 w-4 mr-2" />
              Sell
            </Button>
          </div>

          {/* Cryptocurrency Selection */}
          <div className="space-y-2">
            <Label htmlFor="symbol" className="text-slate-300">
              Cryptocurrency *
            </Label>
            <Select value={symbol} onValueChange={setSymbol}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Select cryptocurrency" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                {popularCryptos.map((crypto) => (
                  <SelectItem key={crypto.symbol} value={crypto.symbol} className="text-white hover:bg-slate-700">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {crypto.symbol.slice(0, 2)}
                      </div>
                      <span className="font-medium">{crypto.symbol}</span>
                      <span className="text-slate-400 text-sm">{crypto.name}</span>
                    </div>
                  </SelectItem>
                ))}
                <SelectItem value="custom" className="text-white hover:bg-slate-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-slate-600 rounded-full flex items-center justify-center text-white text-xs">
                      ?
                    </div>
                    <span>Other (Custom)</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            {symbol === "custom" && (
              <Input
                placeholder="Enter symbol (e.g., CUSTOM)"
                value={customSymbol}
                onChange={(e) => setCustomSymbol(e.target.value)}
                className="bg-slate-800 border-slate-600 text-white placeholder-slate-400"
              />
            )}
          </div>

          {/* Quantity and Price */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-slate-300">
                Quantity *
              </Label>
              <Input
                id="quantity"
                type="number"
                step="any"
                placeholder="0.00"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="bg-slate-800 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price" className="text-slate-300">
                Price (USD) *
              </Label>
              <Input
                id="price"
                type="number"
                step="any"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="bg-slate-800 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
          </div>

          {/* Date and Exchange */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-slate-300 flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                Date *
              </Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-slate-800 border-slate-600 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="exchange" className="text-slate-300 flex items-center">
                <Building2 className="h-4 w-4 mr-1" />
                Exchange
              </Label>
              <Select value={exchange} onValueChange={setExchange}>
                <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                  <SelectValue placeholder="Select exchange" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-600">
                  {exchanges.map((ex) => (
                    <SelectItem key={ex} value={ex} className="text-white hover:bg-slate-700">
                      {ex}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Fees */}
          <div className="space-y-2">
            <Label htmlFor="fees" className="text-slate-300">
              Fees (USD)
            </Label>
            <Input
              id="fees"
              type="number"
              step="any"
              placeholder="0.00"
              value={fees}
              onChange={(e) => setFees(e.target.value)}
              className="bg-slate-800 border-slate-600 text-white placeholder-slate-400"
            />
          </div>

          {/* Transaction Summary */}
          {numQuantity > 0 && numPrice > 0 && (
            <div className="bg-slate-800/50 rounded-lg p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">Subtotal:</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              {numFees > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">Fees:</span>
                  <span className="text-white">${numFees.toFixed(2)}</span>
                </div>
              )}
              <div className="flex items-center justify-between font-medium border-t border-slate-600 pt-2">
                <span className="text-slate-300 flex items-center">
                  <Calculator className="h-4 w-4 mr-1" />
                  Total {type === "buy" ? "Cost" : "Received"}:
                </span>
                <span className={`text-lg ${type === "buy" ? "text-red-400" : "text-green-400"}`}>
                  ${Math.abs(total).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-800 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || !finalSymbol || !quantity || !price}
              className={`flex-1 ${type === "buy" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}`}
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Adding...
                </div>
              ) : (
                `Add ${type === "buy" ? "Buy" : "Sell"} Transaction`
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddTransactionModal
