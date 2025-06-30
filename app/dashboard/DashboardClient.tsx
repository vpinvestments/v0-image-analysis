"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, LineChart, UserIcon, LifeBuoy, LogOut, Wallet } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { PortfolioCharts } from "@/components/portfolio/PortfolioCharts"
import { AssetsTable } from "@/components/portfolio/AssetsTable"
import { TransactionsTab } from "@/components/portfolio/TransactionsTab"
import { TradingAPIsClient } from "./trading-apis/TradingAPIsClient"
import { ProfileClient } from "./profile/ProfileClient"
import { DashboardSupportClient } from "./support/DashboardSupportClient"
import { WalletCreationModal } from "@/components/wallet/WalletCreationModal"
import { SendTransactionModal } from "@/components/wallet/SendTransactionModal"
import { TransactionHistoryModal } from "@/components/wallet/TransactionHistoryModal"

type DashboardUser = {
  id: string
  name?: string | null
  email?: string | null
}

export default function DashboardClient({ user }: { user: DashboardUser }) {
  const { logout } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState({
    totalPortfolioValue: 12345.67,
    activeWallets: 3,
    tradingPnL: 1250.45,
    referralEarnings: 300,
  })

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleWalletCreated = () => {
    // Refetch stats or update state
    setStats((prev) => ({ ...prev, activeWallets: prev.activeWallets + 1 }))
  }

  return (
    <div className="flex min-h-screen w-full bg-gray-100/40 dark:bg-gray-800/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
        <nav className="flex flex-col gap-2 p-4">
          <h3 className="text-lg font-semibold mb-2">Dashboard</h3>
          <Tabs defaultValue="portfolio" orientation="vertical">
            <TabsList className="flex flex-col items-start justify-start h-auto">
              <TabsTrigger value="portfolio" className="w-full justify-start">
                <BarChart className="mr-2 h-4 w-4" />
                Portfolio
              </TabsTrigger>
              <TabsTrigger value="wallets" className="w-full justify-start">
                <Wallet className="mr-2 h-4 w-4" />
                Wallets
              </TabsTrigger>
              <TabsTrigger value="trading" className="w-full justify-start">
                <LineChart className="mr-2 h-4 w-4" />
                Trading APIs
              </TabsTrigger>
              <TabsTrigger value="profile" className="w-full justify-start">
                <UserIcon className="mr-2 h-4 w-4" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="support" className="w-full justify-start">
                <LifeBuoy className="mr-2 h-4 w-4" />
                Support
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </nav>
        <div className="mt-auto p-4">
          <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-64 w-full">
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <Tabs defaultValue="portfolio">
            <TabsContent value="portfolio">
              <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">${stats.totalPortfolioValue.toLocaleString()}</div>
                    </CardContent>
                  </Card>
                  {/* Other stat cards */}
                </div>
                <PortfolioCharts />
                <AssetsTable />
                <TransactionsTab />
              </div>
            </TabsContent>
            <TabsContent value="wallets">
              <Card>
                <CardHeader>
                  <CardTitle>My Wallets</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-end gap-2">
                    <WalletCreationModal onWalletCreated={handleWalletCreated} />
                    <SendTransactionModal />
                    <TransactionHistoryModal />
                  </div>
                  {/* Wallet list would go here */}
                  <div className="border rounded-lg p-4 text-center">
                    <p className="text-muted-foreground">You have {stats.activeWallets} wallets.</p>
                    <p className="text-sm text-muted-foreground">Wallet display coming soon.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="trading">
              <TradingAPIsClient />
            </TabsContent>
            <TabsContent value="profile">
              <ProfileClient user={user} />
            </TabsContent>
            <TabsContent value="support">
              <DashboardSupportClient />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
