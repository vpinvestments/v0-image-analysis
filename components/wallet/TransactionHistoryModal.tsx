"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ExternalLink, Clock, CheckCircle, XCircle, Users, ArrowUpRight, ArrowDownLeft } from "lucide-react"
import type { Wallet, Transaction } from "@/lib/wallet-storage"

interface TransactionHistoryModalProps {
  isOpen: boolean
  onClose: () => void
  wallet: Wallet | null
}

export default function TransactionHistoryModal({ isOpen, onClose, wallet }: TransactionHistoryModalProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (isOpen && wallet) {
      fetchTransactions()
    }
  }, [isOpen, wallet])

  const fetchTransactions = async () => {
    if (!wallet) return

    setIsLoading(true)
    try {
      const response = await fetch(`/api/wallet/${wallet.id}/transactions`)
      if (response.ok) {
        const data = await response.json()
        setTransactions(data.transactions)
      }
    } catch (error) {
      console.error("Failed to fetch transactions:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const formatAmount = (value: string) => {
    const eth = Number.parseFloat(value) / 1e18
    return eth.toFixed(6)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      confirmed: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      failed: "bg-red-100 text-red-800",
    }

    return <Badge className={variants[status as keyof typeof variants] || "bg-gray-100 text-gray-800"}>{status}</Badge>
  }

  const getTransactionDirection = (tx: Transaction) => {
    if (!wallet) return "unknown"

    if (tx.from.toLowerCase() === wallet.address.toLowerCase()) {
      return "sent"
    } else if (tx.to.toLowerCase() === wallet.address.toLowerCase()) {
      return "received"
    }
    return "unknown"
  }

  const getDirectionIcon = (direction: string) => {
    switch (direction) {
      case "sent":
        return <ArrowUpRight className="h-4 w-4 text-red-500" />
      case "received":
        return <ArrowDownLeft className="h-4 w-4 text-green-500" />
      default:
        return <Users className="h-4 w-4 text-blue-500" />
    }
  }

  const openInExplorer = (hash: string) => {
    const explorerUrls = {
      mainnet: "https://etherscan.io",
      goerli: "https://goerli.etherscan.io",
      polygon: "https://polygonscan.com",
      arbitrum: "https://arbiscan.io",
      optimism: "https://optimistic.etherscan.io",
    }

    const baseUrl = explorerUrls[wallet?.network as keyof typeof explorerUrls] || explorerUrls.mainnet
    window.open(`${baseUrl}/tx/${hash}`, "_blank")
  }

  if (!wallet) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Transaction History - {wallet.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No transactions found</div>
          ) : (
            <ScrollArea className="h-96">
              <div className="space-y-3">
                {transactions.map((tx) => {
                  const direction = getTransactionDirection(tx)

                  return (
                    <div key={tx.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {getDirectionIcon(direction)}
                          <span className="font-medium capitalize">{direction}</span>
                          {tx.type === "multisig" && (
                            <Badge variant="outline" className="text-xs">
                              <Users className="h-3 w-3 mr-1" />
                              Multisig
                            </Badge>
                          )}
                        </div>
                        {getStatusBadge(tx.status)}
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Amount:</span>
                          <div className="font-mono">{formatAmount(tx.value)} ETH</div>
                        </div>
                        <div>
                          <span className="text-gray-600">{direction === "sent" ? "To:" : "From:"}</span>
                          <div className="font-mono">{formatAddress(direction === "sent" ? tx.to : tx.from)}</div>
                        </div>
                      </div>

                      {tx.type === "multisig" && (
                        <div className="mt-2 text-sm">
                          <span className="text-gray-600">Confirmations:</span>
                          <span className="ml-2">
                            {tx.confirmations} of {tx.requiredConfirmations}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-gray-500">{new Date(tx.timestamp).toLocaleString()}</span>
                        <Button variant="ghost" size="sm" onClick={() => openInExplorer(tx.hash)}>
                          <ExternalLink className="h-3 w-3 mr-1" />
                          Explorer
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>
          )}
        </div>

        <div className="flex justify-end">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
