"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useToast } from "@/components/ui/use-toast"
import WalletCard from "@/components/wallet/WalletCard"
import WalletCreationModal from "@/components/wallet/WalletCreationModal"
import SendTransactionModal from "@/components/wallet/SendTransactionModal"
import TransactionHistoryModal from "@/components/wallet/TransactionHistoryModal"
import type { Wallet, Transaction } from "@/lib/wallet-storage"
import { ArrowLeft, Plus, WalletIcon, Shield, AlertTriangle, Trash2 } from "lucide-react"

interface User {
  id: string
  email: string
  name: string
}

interface WalletsClientProps {
  user: User
}

export default function WalletsClient({ user }: WalletsClientProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [wallets, setWallets] = useState<Wallet[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showSendModal, setShowSendModal] = useState(false)
  const [showHistoryModal, setShowHistoryModal] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [selectedWallet, setSelectedWallet] = useState<Wallet | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])

  const fetchWallets = useCallback(async () => {
    try {
      setLoading(true)
      console.log("Fetching wallets for user:", user.id)

      const response = await fetch(`/api/wallet/user/${user.id}`)
      console.log("Fetch response status:", response.status)

      if (response.ok) {
        const data = await response.json()
        console.log("Fetched wallets:", data)
        setWallets(data.wallets || [])
      } else {
        console.error("Failed to fetch wallets:", response.statusText)
        toast({
          title: "Error",
          description: "Failed to load wallets",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error fetching wallets:", error)
      toast({
        title: "Error",
        description: "Failed to load wallets",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }, [user.id, toast])

  const fetchTransactions = useCallback(
    async (walletId: string) => {
      try {
        const response = await fetch(`/api/wallet/${walletId}/transactions`)
        if (response.ok) {
          const data = await response.json()
          setTransactions(data.transactions || [])
        } else {
          console.error("Failed to fetch transactions")
          toast({
            title: "Error",
            description: "Failed to load transaction history",
            variant: "destructive",
          })
        }
      } catch (error) {
        console.error("Error fetching transactions:", error)
        toast({
          title: "Error",
          description: "Failed to load transaction history",
          variant: "destructive",
        })
      }
    },
    [toast],
  )

  useEffect(() => {
    fetchWallets()
  }, [fetchWallets])

  const handleWalletAction = useCallback(
    (action: string, wallet: Wallet) => {
      setSelectedWallet(wallet)

      switch (action) {
        case "send":
          setShowSendModal(true)
          break
        case "viewTransactions":
          fetchTransactions(wallet.id)
          setShowHistoryModal(true)
          break
        case "delete":
          setShowDeleteDialog(true)
          break
        default:
          console.log("Unknown action:", action)
      }
    },
    [fetchTransactions],
  )

  const handleDeleteWallet = async () => {
    if (!selectedWallet) return

    try {
      const response = await fetch(`/api/wallet/${selectedWallet.id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Wallet deleted successfully",
        })
        fetchWallets()
      } else {
        throw new Error("Failed to delete wallet")
      }
    } catch (error) {
      console.error("Error deleting wallet:", error)
      toast({
        title: "Error",
        description: "Failed to delete wallet",
        variant: "destructive",
      })
    } finally {
      setShowDeleteDialog(false)
      setSelectedWallet(null)
    }
  }

  const handleWalletCreated = () => {
    fetchWallets()
    setShowCreateModal(false)
  }

  const handleTransactionSent = () => {
    if (selectedWallet) {
      fetchTransactions(selectedWallet.id)
    }
    fetchWallets() // Refresh wallet balances
    setShowSendModal(false)
  }

  const getWalletStats = () => {
    const totalWallets = wallets.length
    const singleSigWallets = wallets.filter((w) => w.type === "single").length
    const multiSigWallets = wallets.filter((w) => w.type === "multisig").length
    const totalBalance = wallets.reduce((sum, wallet) => {
      return sum + Number.parseFloat(wallet.balance?.usd || "0")
    }, 0)

    return { totalWallets, singleSigWallets, multiSigWallets, totalBalance }
  }

  const stats = getWalletStats()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Cryptocurrency Wallets</h1>
              <p className="text-gray-300 mt-1">Manage your digital assets securely</p>
            </div>
          </div>
          <Button onClick={() => setShowCreateModal(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Create Wallet
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/10 border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Total Wallets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.totalWallets}</div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Single Signature</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <WalletIcon className="h-4 w-4 text-gray-400" />
                <span className="text-2xl font-bold text-white">{stats.singleSigWallets}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Multi Signature</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-blue-400" />
                <span className="text-2xl font-bold text-white">{stats.multiSigWallets}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Total Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">${stats.totalBalance.toFixed(2)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Wallets Grid */}
        {wallets.length === 0 ? (
          <Card className="bg-white/10 border-white/20">
            <CardHeader>
              <CardTitle className="text-center text-white">No Wallets Found</CardTitle>
              <CardDescription className="text-center text-gray-300">
                Create your first cryptocurrency wallet to get started
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button onClick={() => setShowCreateModal(true)} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Wallet
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wallets.map((wallet) => (
              <WalletCard key={wallet.id} wallet={wallet} onUpdate={handleWalletAction} />
            ))}
          </div>
        )}

        {/* Information Alert */}
        <Alert className="mt-8 bg-blue-900/50 border-blue-500/50">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-blue-100">
            <strong>Security Notice:</strong> Always verify wallet addresses before sending transactions. Multisig
            wallets require multiple signatures for enhanced security but may take longer to execute transactions.
          </AlertDescription>
        </Alert>
      </div>

      {/* Modals */}
      <WalletCreationModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={handleWalletCreated}
        userId={user.id}
      />

      {selectedWallet && (
        <>
          <SendTransactionModal
            isOpen={showSendModal}
            onClose={() => setShowSendModal(false)}
            onSuccess={handleTransactionSent}
            wallet={selectedWallet}
          />

          <TransactionHistoryModal
            isOpen={showHistoryModal}
            onClose={() => setShowHistoryModal(false)}
            wallet={selectedWallet}
            transactions={transactions}
          />
        </>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">Delete Wallet</DialogTitle>
            <DialogDescription className="text-gray-300">
              Are you sure you want to delete "{selectedWallet?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
              className="border-slate-600 text-white hover:bg-slate-700"
            >
              Cancel
            </Button>
            <Button onClick={handleDeleteWallet} className="bg-red-600 hover:bg-red-700">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Wallet
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
