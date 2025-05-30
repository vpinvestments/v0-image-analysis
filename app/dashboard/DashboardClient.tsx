"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { User } from "@/lib/database"
import { FluidContainer } from "@/components/fluid-container"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  Briefcase,
  CreditCard,
  DollarSign,
  Download,
  LineChart,
  LogOut,
  PieChart,
  Settings,
  UserIcon,
  Wallet,
} from "lucide-react"

type DashboardClientProps = {
  user: Omit<User, "password">
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      })
      router.push("/")
      router.refresh()
    } catch (error) {
      console.error("Logout failed:", error)
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <FluidContainer className="py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
          <p className="text-gray-600">Manage your investments and account settings</p>
        </div>
        <Button variant="outline" onClick={handleLogout} disabled={isLoggingOut}>
          <LogOut className="h-4 w-4 mr-2" />
          {isLoggingOut ? "Signing out..." : "Sign Out"}
        </Button>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="tools">Tools</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
                <DollarSign className="h-4 w-4 text-gray-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$0.00</div>
                <p className="text-xs text-gray-500">Add funds to get started</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Portfolio Performance</CardTitle>
                <LineChart className="h-4 w-4 text-gray-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0.00%</div>
                <p className="text-xs text-gray-500">No investments yet</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Risk Score</CardTitle>
                <PieChart className="h-4 w-4 text-gray-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {user.riskTolerance === "low" ? "Low" : user.riskTolerance === "medium" ? "Medium" : "High"}
                </div>
                <p className="text-xs text-gray-500">Based on your profile</p>
              </CardContent>
            </Card>
          </div>

          <h2 className="text-xl font-bold mt-8">Quick Actions</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto py-4 justify-start" asChild>
              <a href="/portfolio-calculator">
                <BarChart3 className="h-5 w-5 mr-2" />
                <div className="text-left">
                  <div className="font-medium">Portfolio Calculator</div>
                  <div className="text-xs text-gray-500">Plan your investments</div>
                </div>
              </a>
            </Button>
            <Button variant="outline" className="h-auto py-4 justify-start" asChild>
              <a href="/risk-assessment">
                <PieChart className="h-5 w-5 mr-2" />
                <div className="text-left">
                  <div className="font-medium">Risk Assessment</div>
                  <div className="text-xs text-gray-500">Evaluate your profile</div>
                </div>
              </a>
            </Button>
            <Button variant="outline" className="h-auto py-4 justify-start" asChild>
              <a href="/market-overview">
                <LineChart className="h-5 w-5 mr-2" />
                <div className="text-left">
                  <div className="font-medium">Market Overview</div>
                  <div className="text-xs text-gray-500">Latest market data</div>
                </div>
              </a>
            </Button>
            <Button variant="outline" className="h-auto py-4 justify-start" asChild>
              <a href="/todays-gem">
                <Briefcase className="h-5 w-5 mr-2" />
                <div className="text-left">
                  <div className="font-medium">Today's Gem</div>
                  <div className="text-xs text-gray-500">Featured cryptocurrency</div>
                </div>
              </a>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="portfolio" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Portfolio</CardTitle>
              <CardDescription>You haven't added any investments yet.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-10">
              <Wallet className="h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-medium mb-2">Start Building Your Portfolio</h3>
              <p className="text-gray-500 text-center max-w-md mb-6">
                Track your crypto investments, monitor performance, and get insights to optimize your strategy.
              </p>
              <Button>Add Your First Investment</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tools" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Calculator</CardTitle>
                <CardDescription>Plan and project your investment growth</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-end">
                <Button variant="outline" asChild>
                  <a href="/portfolio-calculator">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Open Calculator
                  </a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Risk Assessment</CardTitle>
                <CardDescription>Evaluate your investment risk profile</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-end">
                <Button variant="outline" asChild>
                  <a href="/risk-assessment">
                    <PieChart className="h-4 w-4 mr-2" />
                    Take Assessment
                  </a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>DCA Planner</CardTitle>
                <CardDescription>Dollar-cost averaging strategy calculator</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-end">
                <Button variant="outline" asChild>
                  <a href="/dca-planner">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Open Planner
                  </a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Retirement Planning</CardTitle>
                <CardDescription>Long-term financial planning tools</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-end">
                <Button variant="outline" asChild>
                  <a href="/retirement-planning">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Plan Retirement
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
              <CardDescription>Manage your account information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-gray-500">Name</h3>
                <p>{user.name}</p>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-gray-500">Email</h3>
                <p>{user.email}</p>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-gray-500">Investment Experience</h3>
                <p className="capitalize">{user.investmentExperience}</p>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-gray-500">Risk Tolerance</h3>
                <p className="capitalize">{user.riskTolerance}</p>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-gray-500">Member Since</h3>
                <p>{new Date(user.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="pt-4 flex space-x-4">
                <Button variant="outline">
                  <UserIcon className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Account Settings
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </FluidContainer>
  )
}
