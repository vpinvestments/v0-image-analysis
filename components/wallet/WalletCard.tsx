"use client"

import { memo, useState, useCallback } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Wallet as WalletType } from "@/lib/wallet-storage"
import { ArrowUpRight, Clock, Shield, Wallet, Trash2, History, Copy, Check, Eye, EyeOff } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

interface WalletCardProps {
  wallet: WalletType
  onUpdate: (action: string, wallet: WalletType) => void
}

function WalletCard({ wallet, onUpdate }: WalletCardProps) {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  const [showFullAddress, setShowFullAddress] = useState(false)
  const [showAddressDialog, setShowAddressDialog] = useState(false)

  const getNetworkColor = (network: string) => {
    switch (network?.toLowerCase()) {
      case "mainnet":
        return "bg-blue-100 text-blue-800"
      case "goerli":
        return "bg-yellow-100 text-yellow-800"
      case "sepolia":
        return "bg-green-100 text-green-800"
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

  const formatAddress = (address: string, showFull = false) => {
    if (!address) return "Unknown Address"
    if (showFull) return address
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
  }

  const copyAddress = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(wallet.address)
      setCopied(true)
      toast({
        title: "Address Copied",
        description: "Wallet address has been copied to clipboard",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy address to clipboard",
        variant: "destructive",
      })
    }
  }, [wallet.address, toast])

  const getExplorerUrl = useCallback((network: string, address: string) => {
    const explorers: Record<string, string> = {
      mainnet: `https://etherscan.io/address/${address}`,
      goerli: `https://goerli.etherscan.io/address/${address}`,
      sepolia: `https://sepolia.etherscan.io/address/${address}`,
      polygon: `https://polygonscan.com/address/${address}`,
      arbitrum: `https://arbiscan.io/address/${address}`,
      optimism: `https://optimistic.etherscan.io/address/${address}`,
    }
    return explorers[network?.toLowerCase()] || explorers.mainnet
  }, [])

  const handleSendClick = useCallback(() => {
    onUpdate("send", wallet)
  }, [onUpdate, wallet])

  const handleHistoryClick = useCallback(() => {
    onUpdate("viewTransactions", wallet)
  }, [onUpdate, wallet])

  const handleDeleteClick = useCallback(() => {
    onUpdate("delete", wallet)
  }, [onUpdate, wallet])

  const toggleFullAddress = useCallback(() => {
    setShowFullAddress((prev) => !prev)
  }, [])

  const openAddressDialog = useCallback(() => {
    setShowAddressDialog(true)
  }, [])

  const closeAddressDialog = useCallback(() => {
    setShowAddressDialog(false)
  }, [])

  return (
    <>
      <Card className={wallet.type === "multisig" ? "border-blue-200" : ""}>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <CardTitle className="flex items-center gap-2">
                {wallet.type === "multisig" ? (
                  <Shield className="h-5 w-5 text-blue-600" />
                ) : (
                  <Wallet className="h-5 w-5 text-gray-600" />
                )}
                {wallet.name}
              </CardTitle>

              {/* Address Display with Copy Function */}
              <div className="mt-2 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Address:</span>
                  <Button variant="ghost" size="sm" className="h-auto p-1 text-xs" onClick={toggleFullAddress}>
                    {showFullAddress ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  </Button>
                </div>

                <div className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                  <code className="text-xs font-mono flex-1 break-all">
                    {formatAddress(wallet.address, showFullAddress)}
                  </code>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={copyAddress}>
                    {copied ? <Check className="h-3 w-3 text-green-600" /> : <Copy className="h-3 w-3" />}
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={openAddressDialog}>
                    <Eye className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1 ml-2">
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
              <span className="font-medium">{Number.parseFloat(wallet.balance?.eth || "0").toFixed(4)} ETH</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">USD Value</span>
              <span className="font-medium">${Number.parseFloat(wallet.balance?.usd || "0").toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Type</span>
              <span className="font-medium capitalize">{wallet.type}</span>
            </div>
            {wallet.type === "multisig" && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Safe Version</span>
                <span className="font-medium">{wallet.safeVersion || "1.3.0"}</span>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex justify-between pt-2">
          <Button variant="outline" size="sm" onClick={handleHistoryClick} className="text-gray-600">
            <History className="h-4 w-4 mr-1" />
            History
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDeleteClick}
              className="text-red-600 border-red-200 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              onClick={handleSendClick}
              disabled={wallet.deploymentStatus === "pending"}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <ArrowUpRight className="h-4 w-4 mr-1" />
              Send
            </Button>
          </div>
        </CardFooter>
      </Card>

      {/* Full Address Dialog */}
      <Dialog open={showAddressDialog} onOpenChange={closeAddressDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Wallet Address Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Wallet Name</label>
              <p className="mt-1 text-sm text-gray-900">{wallet.name}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Network</label>
              <p className="mt-1 text-sm text-gray-900 capitalize">{wallet.network}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Full Address</label>
              <div className="mt-1 flex items-center gap-2 bg-gray-50 p-3 rounded border">
                <code className="text-sm font-mono flex-1 break-all">{wallet.address}</code>
                <Button variant="outline" size="sm" onClick={copyAddress} className="shrink-0">
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-1" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Blockchain Explorer</label>
              <div className="mt-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(getExplorerUrl(wallet.network, wallet.address), "_blank")}
                >
                  View on Explorer
                </Button>
              </div>
            </div>

            {wallet.type === "multisig" && wallet.owners && (
              <div>
                <label className="text-sm font-medium text-gray-700">Multisig Owners</label>
                <div className="mt-1 space-y-2">
                  {wallet.owners.map((owner, index) => (
                    <div key={index} className="flex items-center gap-2 bg-gray-50 p-2 rounded text-xs">
                      <code className="font-mono flex-1">{owner}</code>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={() => navigator.clipboard.writeText(owner)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  <p className="text-xs text-gray-500">
                    Requires {wallet.threshold} of {wallet.owners.length} signatures
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <Button onClick={closeAddressDialog}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

// Memoize the component to prevent unnecessary re-renders
export default memo(WalletCard)
