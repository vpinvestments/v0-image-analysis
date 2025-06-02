"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Send, AlertTriangle, Users } from "lucide-react"
import { validateAddress } from "@/lib/wallet-storage"
import type { Wallet } from "@/lib/wallet-storage"

interface SendTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  wallet: Wallet | null
  onTransactionSent: () => void
}

export default function SendTransactionModal({
  isOpen,
  onClose,
  wallet,
  onTransactionSent,
}: SendTransactionModalProps) {
  const [to, setTo] = useState("")
  const [amount, setAmount] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState("")

  const validateForm = () => {
    if (!to.trim()) {
      setError("Recipient address is required")
      return false
    }

    if (!validateAddress(to)) {
      setError("Invalid recipient address")
      return false
    }

    if (!amount || Number.parseFloat(amount) <= 0) {
      setError("Amount must be greater than 0")
      return false
    }

    if (Number.parseFloat(amount) > Number.parseFloat(wallet?.balance.eth || "0")) {
      setError("Insufficient balance")
      return false
    }

    setError("")
    return true
  }

  const handleSend = async () => {
    if (!wallet || !validateForm()) return

    setIsSending(true)
    try {
      const response = await fetch(`/api/wallet/${wallet.id}/transactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to,
          value: (Number.parseFloat(amount) * 1e18).toString(), // Convert to wei
        }),
      })

      if (response.ok) {
        onTransactionSent()
        onClose()
        resetForm()
      } else {
        throw new Error("Failed to send transaction")
      }
    } catch (error) {
      console.error("Send transaction error:", error)
      setError("Failed to send transaction. Please try again.")
    } finally {
      setIsSending(false)
    }
  }

  const resetForm = () => {
    setTo("")
    setAmount("")
    setError("")
  }

  const handleClose = () => {
    onClose()
    resetForm()
  }

  if (!wallet) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Send Transaction
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">From</span>
              <Badge variant="outline">{wallet.type}</Badge>
            </div>
            <div className="font-mono text-sm">{wallet.name}</div>
            <div className="text-sm text-gray-600">
              Balance: {wallet.balance.eth} ETH (${wallet.balance.usd})
            </div>
          </div>

          {wallet.type === "multisig" && (
            <Alert>
              <Users className="h-4 w-4" />
              <AlertDescription>
                This transaction will require {wallet.threshold} of {wallet.owners?.length} signatures to execute.
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <div>
              <Label htmlFor="to">Recipient Address</Label>
              <Input
                id="to"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="0x..."
                className={to && !validateAddress(to) ? "border-red-500" : ""}
              />
            </div>

            <div>
              <Label htmlFor="amount">Amount (ETH)</Label>
              <Input
                id="amount"
                type="number"
                step="0.000001"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.0"
              />
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleSend} disabled={isSending || !validateForm()}>
              {isSending ? "Sending..." : "Send Transaction"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
