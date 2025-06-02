"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Wallet, Shield, Users, Send, MoreVertical, Copy, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Wallet as WalletType } from "@/lib/wallet-storage"

interface WalletCardProps {
  wallet: WalletType
  onSend: (wallet: WalletType) => void
  onDelete: (walletId: string) => void
  onViewTransactions: (wallet: WalletType) => void
}

export default function WalletCard({ wallet, onSend, onDelete, onViewTransactions }: WalletCardProps) {
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    await navigator.clipboard.writeText(wallet.address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const getWalletIcon = () => {
    if (wallet.type === "multisig") {
      return <Shield className="h-5 w-5" />
    }
    return <Wallet className="h-5 w-5" />
  }

  const getNetworkBadge = () => {
    const colors = {
      mainnet: "bg-blue-100 text-blue-800",
      goerli: "bg-yellow-100 text-yellow-800",
      polygon: "bg-purple-100 text-purple-800",
      arbitrum: "bg-blue-100 text-blue-800",
      optimism: "bg-red-100 text-red-800",
    }

    return (
      <Badge className={colors[wallet.network as keyof typeof colors] || "bg-gray-100 text-gray-800"}>
        {wallet.network}
      </Badge>
    )
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          {getWalletIcon()}
          {wallet.name}
        </CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={copyAddress}>
              <Copy className="h-4 w-4 mr-2" />
              {copied ? "Copied!" : "Copy Address"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onViewTransactions(wallet)}>
              <Send className="h-4 w-4 mr-2" />
              View Transactions
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(wallet.id)} className="text-red-600">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Wallet
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Address</span>
            {getNetworkBadge()}
          </div>
          <div className="font-mono text-sm bg-gray-50 p-2 rounded">{formatAddress(wallet.address)}</div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Balance</span>
            <div className="text-right">
              <div className="font-semibold">{wallet.balance.eth} ETH</div>
              <div className="text-sm text-gray-600">${wallet.balance.usd}</div>
            </div>
          </div>
        </div>

        {wallet.type === "multisig" && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="text-sm">
                {wallet.threshold} of {wallet.owners?.length} signatures required
              </span>
            </div>
            <Badge variant="outline" className="text-xs">
              Safe Multisig
            </Badge>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button onClick={() => onSend(wallet)} className="flex-1" size="sm">
            <Send className="h-4 w-4 mr-2" />
            Send
          </Button>
          <Button variant="outline" onClick={() => onViewTransactions(wallet)} className="flex-1" size="sm">
            History
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
