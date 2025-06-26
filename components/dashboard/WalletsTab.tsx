"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

interface Props {
  wallets: any[]
  isLoadingWallets: boolean
  handleOpenWalletModal: () => void
  handleWalletAction: (action: string, wallet: any) => void
}

export function WalletsTab({ wallets, isLoadingWallets, handleOpenWalletModal, handleWalletAction }: Props) {
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Cryptocurrency Wallets</CardTitle>
        <Button size="sm" onClick={handleOpenWalletModal}>
          <Plus className="h-4 w-4 mr-1" />
          Create Wallet
        </Button>
      </CardHeader>
      <CardContent>
        {isLoadingWallets ? (
          <p className="animate-pulse bg-gray-200 h-6 w-32 rounded" />
        ) : wallets.length === 0 ? (
          <p className="text-sm text-muted-foreground">No wallets created yet.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {wallets.map((w) => (
              <li
                key={w.id}
                className="border rounded p-3 flex justify-between hover:bg-muted cursor-pointer"
                onClick={() => handleWalletAction("viewTransactions", w)}
              >
                <span>{w.name}</span>
                <span>${Number.parseFloat(w.balance.usd).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

export default WalletsTab
