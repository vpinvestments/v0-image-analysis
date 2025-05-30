"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { FluidContainer } from "@/components/fluid-container"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  CreditCard,
  DollarSign,
  Download,
  LineChart,
  LogOut,
  PieChart,
  Settings,
  Shield,
  User,
  Wallet,
} from "lucide-react"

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
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      })
      router.push("/")
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      setIsLoggingOut(false)
    }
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

  const getExperienceBadgeColor = (experience: string) => {
    switch (experience) {
      case "beginner":
        return "bg-blue-100 text-blue-800"
      case "intermediate":
        return "bg-purple-100 text-purple-800"
      case "advanced":
        return "bg-orange-100 text-orange-800"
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
              <Button variant="outline" onClick={handleLogout} disabled={isLoggingOut}>
                <LogOut className="h-4 w-4 mr-2" />
                {isLoggingOut ? "Signing Out..." : "Sign Out"}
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
            <TabsTrigger value="market">Market Data</TabsTrigger>
            <TabsTrigger value="tools">Tools</TabsTrigger>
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

            {/* Market Summary */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Market Summary</CardTitle>
                <CardDescription>Latest cryptocurrency market data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Bitcoin (BTC)</p>
                      <p className="text-lg font-medium">$61,245.32</p>
                      <Badge className="bg-green-100 text-green-800 font-medium">+2.4%</Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Ethereum (ETH)</p>
                      <p className="text-lg font-medium">$3,142.18</p>
                      <Badge className="bg-green-100 text-green-800 font-medium">+1.8%</Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Binance Coin (BNB)</p>
                      <p className="text-lg font-medium">$412.75</p>
                      <Badge className="bg-red-100 text-red-800 font-medium">-0.6%</Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Solana (SOL)</p>
                      <p className="text-lg font-medium">$102.33</p>
                      <Badge className="bg-green-100 text-green-800 font-medium">+3.2%</Badge>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Link href="/market-overview">
                      <Button variant="outline" size="sm" className="text-sm">
                        View Full Market Data
                        <ArrowUpRight className="ml-1 h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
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
                  <Link href="/vp-vault">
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
                  <Link href="/vp-vault">
                    <Button className="bg-gradient-to-r from-blue-600 to-blue-700">Start Investing</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="market" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Crypto Rankings</CardTitle>
                  <CardDescription>Top cryptocurrencies by market cap</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b">
                      <div className="font-medium">Bitcoin (BTC)</div>
                      <div className="text-right">
                        <div className="font-medium">$61,245.32</div>
                        <Badge className="bg-green-100 text-green-800">+2.4%</Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <div className="font-medium">Ethereum (ETH)</div>
                      <div className="text-right">
                        <div className="font-medium">$3,142.18</div>
                        <Badge className="bg-green-100 text-green-800">+1.8%</Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <div className="font-medium">Binance Coin (BNB)</div>
                      <div className="text-right">
                        <div className="font-medium">$412.75</div>
                        <Badge className="bg-red-100 text-red-800">-0.6%</Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <div className="font-medium">Solana (SOL)</div>
                      <div className="text-right">
                        <div className="font-medium">$102.33</div>
                        <Badge className="bg-green-100 text-green-800">+3.2%</Badge>
                      </div>
                    </div>
                    <div className="pt-2">
                      <Link href="/crypto-rankings">
                        <Button variant="outline" size="sm" className="w-full">
                          View All Rankings
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Latest News</CardTitle>
                  <CardDescription>Recent cryptocurrency news and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h3 className="font-medium">Bitcoin Surpasses $60,000 as Institutional Interest Grows</h3>
                      <p className="text-sm text-gray-500">2 hours ago</p>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-medium">Ethereum 2.0 Upgrade: What Investors Need to Know</h3>
                      <p className="text-sm text-gray-500">5 hours ago</p>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-medium">Regulatory Developments: New Crypto Policies in Europe</h3>
                      <p className="text-sm text-gray-500">8 hours ago</p>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-medium">DeFi Market Reaches New All-Time High in Total Value Locked</h3>
                      <p className="text-sm text-gray-500">1 day ago</p>
                    </div>
                    <div className="pt-2">
                      <Link href="/crypto-news">
                        <Button variant="outline" size="sm" className="w-full">
                          Read All News
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tools" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Planning Tools
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/portfolio-calculator" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      Portfolio Calculator
                      <ArrowUpRight className="ml-auto h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/risk-assessment" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      Risk Assessment
                      <ArrowUpRight className="ml-auto h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/dca-planner" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      DCA Planner
                      <ArrowUpRight className="ml-auto h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/retirement-planning" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      Retirement Planning
                      <ArrowUpRight className="ml-auto h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <LineChart className="h-5 w-5 mr-2" />
                    Market Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/market-analysis" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      Technical Analysis
                      <ArrowUpRight className="ml-auto h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/todays-gem" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      Today's Gem
                      <ArrowUpRight className="ml-auto h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/crypto-etfs" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      Crypto ETFs
                      <ArrowUpRight className="ml-auto h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/market-overview" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      Market Overview
                      <ArrowUpRight className="ml-auto h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <Card className="border-0 shadow-sm h-full">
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
                          <p>
                            <span className="font-medium">Member Since:</span>{" "}
                            {new Date(user.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-2">Investment Profile</h3>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">Experience:</span>
                            <Badge className={getExperienceBadgeColor(user.investmentExperience)}>
                              {user.investmentExperience}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">Risk Tolerance:</span>
                            <Badge className={getRiskBadgeColor(user.riskTolerance)}>{user.riskTolerance}</Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t flex space-x-4">
                      <Button variant="outline">
                        <User className="h-4 w-4 mr-2" />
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
              </div>

              <div>
                <Card className="border-0 shadow-sm h-full">
                  <CardHeader>
                    <CardTitle>Security</CardTitle>
                    <CardDescription>Manage your account security</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <p className="font-medium">Two-Factor Authentication</p>
                        <Badge variant="outline">Not Enabled</Badge>
                      </div>
                      <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                      <Button variant="outline" size="sm">
                        Enable 2FA
                      </Button>
                    </div>

                    <div className="space-y-2 pt-4 border-t">
                      <p className="font-medium">Password</p>
                      <p className="text-sm text-gray-500">Last changed: Never</p>
                      <Button variant="outline" size="sm">
                        Change Password
                      </Button>
                    </div>

                    <div className="space-y-2 pt-4 border-t">
                      <p className="font-medium">Login History</p>
                      <p className="text-sm text-gray-500">View your recent login activity</p>
                      <Button variant="outline" size="sm">
                        View History
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </FluidContainer>
    </div>
  )
}
