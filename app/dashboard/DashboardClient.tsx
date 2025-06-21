"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { BarChart, CreditCard, LayoutDashboard, Settings, TrendingUp } from "lucide-react"

const DashboardClient = () => {
  const router = useRouter()

  return (
    <div className="space-y-4">
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => router.push("/dashboard/overview")}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <LayoutDashboard className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-lg">Overview</CardTitle>
                <CardDescription>General statistics</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12,245</div>
            <p className="text-sm text-gray-500">Total views</p>
          </CardContent>
        </Card>
        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => router.push("/dashboard/sales")}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <BarChart className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-lg">Sales</CardTitle>
                <CardDescription>Sales statistics</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+550</div>
            <p className="text-sm text-gray-500">New subscribers this month</p>
          </CardContent>
        </Card>
        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => router.push("/dashboard/products")}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <CreditCard className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-lg">Products</CardTitle>
                <CardDescription>Manage your products</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+1,223,456</div>
            <p className="text-sm text-gray-500">Active products</p>
          </CardContent>
        </Card>
        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => router.push("/dashboard/settings")}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <Settings className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-lg">Settings</CardTitle>
                <CardDescription>Manage your account settings</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Personalize</div>
            <p className="text-sm text-gray-500">Account & Profile Settings</p>
          </CardContent>
        </Card>
        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => router.push("/dashboard/trading-apis")}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Trading APIs</CardTitle>
                <CardDescription>Connect exchange accounts</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Connect Binance, KuCoin, and OKX to trade Bitcoin and Ethereum futures across multiple exchanges
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DashboardClient
