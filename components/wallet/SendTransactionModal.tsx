"use client"

import type React from "react"

import { useState, useCallback, memo } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { Send, AlertTriangle, Users, ExternalLink, Loader2 } from "lucide-react"
import { validateAddress } from "@/lib/wallet-storage"
import type { Wallet } from "@/lib/wallet-storage"
import { useToast } from "@/components/ui/use-toast"

interface SendTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  wallet: Wallet | null
  onTransactionSent: () => void
}

function SendTransactionModal({ isOpen, onClose, wallet, onTransactionSent }: SendTransactionModalProps) {
  const { toast } = useToast()
  const [to, setTo] = useState("")
  const [amount, setAmount] = useState("")
  const [gasPrice, setGasPrice] = useState("20")
  const [gasLimit, setGasLimit] = useState("21000")
  const [data, setData] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState("")
  const [txHash, setTxHash] = useState("")
  const [step, setStep] = useState<"form" | "confirm" | "sending" | "success">("form")

  const validateForm = useCallback(() => {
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

    if (wallet && Number.parseFloat(amount) > Number.parseFloat(wallet.balance.eth || "0")) {
      setError("Insufficient balance")
      return false
    }

    if (!gasPrice || Number.parseFloat(gasPrice) <= 0) {
      setError("Gas price must be greater than 0")
      return false
    }

    if (!gasLimit || Number.parseInt(gasLimit) <= 0) {
      setError("Gas limit must be greater than 0")
      return false
    }

    setError("")
    return true
  }, [to, amount, gasPrice, gasLimit, wallet])

  const calculateFee = useCallback(() => {
    const gasPriceGwei = Number.parseFloat(gasPrice)
    const gasLimitNum = Number.parseInt(gasLimit)
    const feeEth = (gasPriceGwei * gasLimitNum) / 1e9
    return feeEth.toFixed(6)
  }, [gasPrice, gasLimit])

  const calculateTotal = useCallback(() => {
    const amountEth = Number.parseFloat(amount || "0")
    const feeEth = Number.parseFloat(calculateFee())
    return (amountEth + feeEth).toFixed(6)
  }, [amount, calculateFee])

  const handleNext = useCallback(() => {
    if (!validateForm()) return
    setStep("confirm")
  }, [validateForm])

  const handleSend = useCallback(async () => {
    if (!wallet || !validateForm()) return

    setIsSending(true)
    setStep("sending")

    try {
      const response = await fetch(`/api/wallet/${wallet.id}/transactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to,
          value: (Number.parseFloat(amount) * 1e18).toString(), // Convert to wei
          gasPrice: (Number.parseFloat(gasPrice) * 1e9).toString(), // Convert to wei
          gasLimit: gasLimit,
          data: data || "0x",
        }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setTxHash(result.transaction.hash)
        setStep("success")
        toast({
          title: "Transaction Sent",
          description: `Transaction submitted successfully${wallet.type === "multisig" ? " and awaiting confirmations" : ""}`,
        })
        onTransactionSent()
      } else {
        throw new Error(result.error || "Failed to send transaction")
      }
    } catch (error) {
      console.error("Send transaction error:", error)
      setError("Failed to send transaction. Please try again.")
      setStep("form")
      toast({
        title: "Transaction Failed",
        description: "Failed to send transaction. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSending(false)
    }
  }, [wallet, validateForm, to, amount, gasPrice, gasLimit, data, toast, onTransactionSent])

  const resetForm = useCallback(() => {
    setTo("")
    setAmount("")
    setGasPrice("20")
    setGasLimit("21000")
    setData("")
    setError("")
    setTxHash("")
    setStep("form")
  }, [])

  const handleClose = useCallback(() => {
    onClose()
    resetForm()
  }, [onClose, resetForm])

  const getExplorerUrl = useCallback((network: string, txHash: string) => {
    const explorers: Record<string, string> = {
      mainnet: `https://etherscan.io/tx/${txHash}`,
      goerli: `https://goerli.etherscan.io/tx/${txHash}`,
      sepolia: `https://sepolia.etherscan.io/tx/${txHash}`,
      polygon: `https://polygonscan.com/tx/${txHash}`,
      arbitrum: `https://arbiscan.io/tx/${txHash}`,
      optimism: `https://optimistic.etherscan.io/tx/${txHash}`,
    }
    return explorers[network?.toLowerCase()] || explorers.mainnet
  }, [])

  const handleToChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setTo(e.target.value)
  }, [])

  const handleAmountChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value)
  }, [])

  const handleGasPriceChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setGasPrice(e.target.value)
  }, [])

  const handleGasLimitChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setGasLimit(e.target.value)
  }, [])

  const handleDataChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setData(e.target.value)
  }, [])

  const handleBackClick = useCallback(() => {
    setStep("form")
  }, [])

  const handleViewExplorer = useCallback(() => {
    if (wallet && txHash) {
      window.open(getExplorerUrl(wallet.network, txHash), "_blank")
    }
  }, [wallet, txHash, getExplorerUrl])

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
          {/* Wallet Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">From</span>
              <div className="flex gap-1">
                <Badge variant="outline">{wallet.type}</Badge>
                <Badge className="bg-blue-100 text-blue-800">{wallet.network}</Badge>
              </div>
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

          {step === "form" && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="to">Recipient Address</Label>
                <Input
                  id="to"
                  value={to}
                  onChange={handleToChange}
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
                  onChange={handleAmountChange}
                  placeholder="0.0"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="gasPrice">Gas Price (Gwei)</Label>
                  <Input
                    id="gasPrice"
                    type="number"
                    value={gasPrice}
                    onChange={handleGasPriceChange}
                    placeholder="20"
                  />
                </div>
                <div>
                  <Label htmlFor="gasLimit">Gas Limit</Label>
                  <Input
                    id="gasLimit"
                    type="number"
                    value={gasLimit}
                    onChange={handleGasLimitChange}
                    placeholder="21000"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="data">Data (Optional)</Label>
                <Textarea id="data" value={data} onChange={handleDataChange} placeholder="0x..." rows={2} />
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
                <Button onClick={handleNext} disabled={!validateForm()}>
                  Review Transaction
                </Button>
              </div>
            </div>
          )}

          {step === "confirm" && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">To:</span>
                  <code className="text-sm font-mono">
                    {to.substring(0, 10)}...{to.substring(to.length - 8)}
                  </code>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Amount:</span>
                  <span className="text-sm font-medium">{amount} ETH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Network Fee:</span>
                  <span className="text-sm">{calculateFee()} ETH</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-medium">
                  <span>Total:</span>
                  <span>{calculateTotal()} ETH</span>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={handleBackClick}>
                  Back
                </Button>
                <Button onClick={handleSend} disabled={isSending}>
                  {isSending ? "Sending..." : "Send Transaction"}
                </Button>
              </div>
            </div>
          )}

          {step === "sending" && (
            <div className="text-center py-8">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
              <p className="text-gray-600">
                {wallet.type === "multisig" ? "Proposing transaction to Safe..." : "Broadcasting transaction..."}
              </p>
            </div>
          )}

          {step === "success" && (
            <div className="text-center py-4 space-y-4">
              <div className="text-green-600 text-center">
                <Send className="h-12 w-12 mx-auto mb-2" />
                <h3 className="text-lg font-semibold">Transaction Sent!</h3>
                <p className="text-sm text-gray-600">
                  {wallet.type === "multisig"
                    ? "Transaction proposed and awaiting confirmations"
                    : "Transaction has been broadcast to the network"}
                </p>
              </div>

              {txHash && (
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-sm text-gray-600 mb-2">Transaction Hash:</p>
                  <code className="text-xs font-mono break-all">{txHash}</code>
                  <div className="mt-2">
                    <Button variant="outline" size="sm" onClick={handleViewExplorer}>
                      <ExternalLink className="h-4 w-4 mr-1" />
                      View on Explorer
                    </Button>
                  </div>
                </div>
              )}

              <Button onClick={handleClose} className="w-full">
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Memoize the component to prevent unnecessary re-renders
export default memo(SendTransactionModal)
