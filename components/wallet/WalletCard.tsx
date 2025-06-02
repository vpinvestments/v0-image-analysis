"use client"

import { memo } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Wallet as WalletType } from "@/lib/wallet-storage"
import { ArrowUpRight, Clock, Shield, Wallet, Trash2, History } from "lucide-react"

interface WalletCardProps {
  wallet: WalletType
  onSend: (wallet: WalletType) => void
  onDelete: (walletId: string) => void
  onViewTransactions: (wallet: WalletType) => void
}

function WalletCard({ wallet, onSend, onDelete, onViewTransactions }: WalletCardProps) {
  const getNetworkColor = (network: string) => {
    switch (network.toLowerCase()) {
      case "mainnet":
        return "bg-blue-100 text-blue-800"
      case "goerli":
        return "bg-yellow-100 text-yellow-800"
      case "polygon":
        return "bg-purple-100 text-purple-800"
      case "arbitrum":
        return "bg-blue-100 text-blue-800"
      case "optimism":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getDeploymentStatusColor = (status?: string) => {
    switch (status) {
      case "deployed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-green-100 text-green-800"
    }
  }

  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
  }

  return (
    <Card className={wallet.type === "multisig" ? "border-blue-200" : ""}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-2">
              {wallet.type === "multisig" ? (
                <Shield className="h-5 w-5 text-blue-600" />
              ) : (
                <Wallet className="h-5 w-5 text-gray-600" />
              )}
              {wallet.name}
            </CardTitle>
            <p className="text-sm text-gray-500 mt-1">{formatAddress(wallet.address)}</p>
          </div>
          <div className="flex gap-1">
            <Badge className={getNetworkColor(wallet.network)}>{wallet.network}</Badge>
            {wallet.type === "multisig" && (
              <Badge variant="outline" className="border-blue-200 text-blue-700">
                {wallet.threshold} of {wallet.owners?.length}
              </Badge>
            )}
            {wallet.deploymentStatus && wallet.deploymentStatus !== "deployed" && (
              <Badge className={getDeploymentStatusColor(wallet.deploymentStatus)}>
                {wallet.deploymentStatus === "pending" ? (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> Deploying
                  </span>
                ) : (
                  wallet.deploymentStatus
                )}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Balance</span>
            <span className="font-medium">
              {Number.parseFloat(wallet.balance.eth).toFixed(4)} ETH ($
              {Number.parseFloat(wallet.balance.usd).toFixed(2)})
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Type</span>
            <span className="font-medium capitalize">{wallet.type}</span>
          </div>
          {wallet.type === "multisig" && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Safe Version</span>
              <span className="font-medium">{wallet.safeVersion}</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between pt-2">
        <Button variant="outline" size="sm" onClick={() => onViewTransactions(wallet)} className="text-gray-600">
          <History className="h-4 w-4 mr-1" />
          History
        </Button>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(wallet.id)}
            className="text-red-600 border-red-200 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            onClick={() => onSend(wallet)}
            disabled={wallet.deploymentStatus === "pending"}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <ArrowUpRight className="h-4 w-4 mr-1" />
            Send
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

// Memoize the component to prevent unnecessary re-renders
export default memo(WalletCard)
