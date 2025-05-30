"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { FluidContainer } from "@/components/fluid-container"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  Bell,
  CreditCard,
  DollarSign,
  LineChart,
  LogOut,
  PieChart,
  Shield,
  Wallet,
  ArrowUpRight,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import KYCForm from "@/components/KYCForm"
import { useState } from "react"

interface DashboardUser {
  id: string
  email: string
  name: string
  investmentExperience: "beginner" | "intermediate" | "advanced"
  riskTolerance: "low" | "medium" | "high"
  createdAt: Date
}

interface DashboardClientProps {
  user: DashboardUser
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const { logout } = useAuth()

  const [refreshKey, setRefreshKey] = useState(0)

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleKYCSubmitted = () => {
    setRefreshKey((prev) => prev + 1)
    // In a real app, you would refetch user data here
  }

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <FluidContainer>
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                VP Investments
              </Link>
              <Badge variant="outline" className="text-blue-600 border-blue-200">
                Dashboard
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </FluidContainer>
      </div>

      <FluidContainer className="py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
          <p className="text-gray-600 mt-2">Manage your investments and explore new opportunities</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white border">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$0.00</div>
                  <p className="text-xs text-muted-foreground">Start investing to see your portfolio grow</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Performance</CardTitle>
                  <LineChart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">0.00%</div>
                  <p className="text-xs text-muted-foreground">No active investments yet</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Risk Profile</CardTitle>
                  <Shield className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold capitalize">{user.riskTolerance}</div>
                  <p className="text-xs text-muted-foreground">Based on your profile</p>
                </CardContent>
              </Card>
            </div>

            {/* VP Vault Featured Product */}
            <Card className="border-0 shadow-sm bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center text-blue-900">
                      <Shield className="h-6 w-6 mr-2" />
                      VP Vault - Premium Investment Solution
                    </CardTitle>
                    <CardDescription className="text-blue-700">
                      Institutional-grade cryptocurrency security with professional management
                    </CardDescription>
                  </div>
                  <Badge className="bg-blue-600 text-white">Featured</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-900">Up to 20x</div>
                    <p className="text-sm text-blue-700">Potential Returns in 3 Years</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-900">Multi-Sig</div>
                    <p className="text-sm text-blue-700">Enterprise Security</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-900">24/7</div>
                    <p className="text-sm text-blue-700">Professional Management</p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={() => router.push("/dashboard/vp-vault-subscription")}
                    className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 flex-1"
                  >
                    Start VP Vault Subscription
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Link href="/vp-vault">
                    <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Get started with these popular features</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Link href="/dashboard/vp-vault-subscription">
                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center">
                      <Wallet className="h-6 w-6 mb-2" />
                      <span>VP Vault</span>
                    </Button>
                  </Link>
                  <Link href="/portfolio-calculator">
                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center">
                      <BarChart3 className="h-6 w-6 mb-2" />
                      <span>Portfolio Calculator</span>
                    </Button>
                  </Link>
                  <Link href="/crypto-cards">
                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center">
                      <CreditCard className="h-6 w-6 mb-2" />
                      <span>Crypto Cards</span>
                    </Button>
                  </Link>
                  <Link href="/risk-assessment">
                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center">
                      <PieChart className="h-6 w-6 mb-2" />
                      <span>Risk Assessment</span>
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-6">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Your Portfolio</CardTitle>
                <CardDescription>Track your investments and performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Wallet className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No investments yet</h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Start building your crypto portfolio with our secure platform
                  </p>
                  <Link href="/dashboard/vp-vault-subscription">
                    <Button className="bg-gradient-to-r from-blue-600 to-blue-700">
                      Start Investing with VP Vault
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <div className="space-y-6">
              <KYCForm user={user} onKYCSubmitted={handleKYCSubmitted} />

              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Your account details and preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Personal Information</h3>
                      <div className="space-y-2">
                        <p>
                          <span className="font-medium">Name:</span> {user.name}
                        </p>
                        <p>
                          <span className="font-medium">Email:</span> {user.email}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Investment Profile</h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">Experience:</span>
                          <Badge className="bg-blue-100 text-blue-800">{user.investmentExperience}</Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">Risk Tolerance:</span>
                          <Badge className={getRiskBadgeColor(user.riskTolerance)}>{user.riskTolerance}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </FluidContainer>
    </div>
  )
}
