"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Copy, Users, DollarSign, TrendingUp, Gift, CheckCircle, Clock, XCircle, Share2 } from "lucide-react"

interface ReferralStats {
  totalReferrals: number
  activeReferrals: number
  totalEarnings: number
  pendingPayouts: number
  currentTier: string
  nextTierProgress: number
}

interface Referral {
  id: string
  email: string
  name: string
  status: "active" | "pending" | "inactive"
  joinDate: string
  earnings: number
}

interface PayoutRequest {
  id: string
  amount: number
  status: "pending" | "approved" | "rejected"
  requestDate: string
  processedDate?: string
}

export default function ReferralsClient() {
  const router = useRouter()
  const { toast } = useToast()
  const [stats, setStats] = useState<ReferralStats | null>(null)
  const [referrals, setReferrals] = useState<Referral[]>([])
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [payoutAmount, setPayoutAmount] = useState("")
  const [submittingPayout, setSubmittingPayout] = useState(false)

  const referralLink = "https://vp-investments.eu/register?ref=USER123"

  useEffect(() => {
    fetchReferralData()
  }, [])

  const fetchReferralData = async () => {
    try {
      setLoading(true)

      // Mock data - replace with actual API calls
      const mockStats: ReferralStats = {
        totalReferrals: 12,
        activeReferrals: 8,
        totalEarnings: 2450.0,
        pendingPayouts: 450.0,
        currentTier: "Silver",
        nextTierProgress: 65,
      }

      const mockReferrals: Referral[] = [
        {
          id: "1",
          email: "john.doe@example.com",
          name: "John Doe",
          status: "active",
          joinDate: "2024-01-15",
          earnings: 125.5,
        },
        {
          id: "2",
          email: "jane.smith@example.com",
          name: "Jane Smith",
          status: "active",
          joinDate: "2024-01-20",
          earnings: 89.25,
        },
        {
          id: "3",
          email: "mike.wilson@example.com",
          name: "Mike Wilson",
          status: "pending",
          joinDate: "2024-02-01",
          earnings: 0,
        },
      ]

      const mockPayouts: PayoutRequest[] = [
        {
          id: "1",
          amount: 500.0,
          status: "approved",
          requestDate: "2024-01-10",
          processedDate: "2024-01-12",
        },
        {
          id: "2",
          amount: 250.0,
          status: "pending",
          requestDate: "2024-02-01",
        },
      ]

      setStats(mockStats)
      setReferrals(mockReferrals)
      setPayoutRequests(mockPayouts)
    } catch (error) {
      console.error("Error fetching referral data:", error)
      toast({
        title: "Error",
        description: "Failed to load referral data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink)
      toast({
        title: "Success",
        description: "Referral link copied to clipboard!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy referral link",
        variant: "destructive",
      })
    }
  }

  const requestPayout = async () => {
    if (!payoutAmount || Number.parseFloat(payoutAmount) <= 0) {
      toast({
        title: "Error",
        description: "Please enter a valid payout amount",
        variant: "destructive",
      })
      return
    }

    if (Number.parseFloat(payoutAmount) > (stats?.totalEarnings || 0)) {
      toast({
        title: "Error",
        description: "Payout amount cannot exceed available earnings",
        variant: "destructive",
      })
      return
    }

    setSubmittingPayout(true)
    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const newRequest: PayoutRequest = {
        id: Date.now().toString(),
        amount: Number.parseFloat(payoutAmount),
        status: "pending",
        requestDate: new Date().toISOString().split("T")[0],
      }

      setPayoutRequests((prev) => [newRequest, ...prev])
      setPayoutAmount("")

      toast({
        title: "Success",
        description: "Payout request submitted successfully!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit payout request",
        variant: "destructive",
      })
    } finally {
      setSubmittingPayout(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
      case "approved":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "inactive":
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "default",
      pending: "secondary",
      inactive: "destructive",
      approved: "default",
      rejected: "destructive",
    } as const

    return (
      <Badge variant={variants[status as keyof typeof variants] || "secondary"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </div>
          <h1 className="text-3xl font-bold">Referral Program</h1>
          <p className="text-muted-foreground">Earn rewards by referring friends to VP Investments</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Referrals</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalReferrals}</div>
            <p className="text-xs text-muted-foreground">{stats?.activeReferrals} active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats?.totalEarnings?.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">${stats?.pendingPayouts?.toFixed(2)} pending</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Tier</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.currentTier}</div>
            <p className="text-xs text-muted-foreground">{stats?.nextTierProgress}% to Gold</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rewards</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15%</div>
            <p className="text-xs text-muted-foreground">Commission rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="referrals">My Referrals</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Share Your Referral Link
                </CardTitle>
                <CardDescription>Share this link with friends to earn rewards when they join</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input value={referralLink} readOnly className="font-mono text-sm" />
                  <Button onClick={copyReferralLink} size="icon">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <Alert>
                  <AlertDescription>Earn 15% commission on all trading fees from your referrals!</AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tier System</CardTitle>
                <CardDescription>Unlock higher commission rates as you refer more users</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Bronze (0-5 referrals)</span>
                    <span className="text-sm font-medium">10%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Silver (6-15 referrals)</span>
                    <span className="text-sm font-medium">15%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Gold (16+ referrals)</span>
                    <span className="text-sm font-medium">20%</span>
                  </div>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress to Gold</span>
                    <span>{stats?.nextTierProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${stats?.nextTierProgress}%` }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="referrals" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Referrals</CardTitle>
              <CardDescription>Track the status and earnings from your referrals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {referrals.map((referral) => (
                  <div key={referral.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      {getStatusIcon(referral.status)}
                      <div>
                        <p className="font-medium">{referral.name}</p>
                        <p className="text-sm text-muted-foreground">{referral.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">${referral.earnings.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">Joined {referral.joinDate}</p>
                      </div>
                      {getStatusBadge(referral.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Request Payout</CardTitle>
                <CardDescription>Request a payout of your earned commissions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount ($)</label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(e.target.value)}
                    max={stats?.totalEarnings}
                  />
                  <p className="text-xs text-muted-foreground">Available: ${stats?.totalEarnings?.toFixed(2)}</p>
                </div>
                <Button onClick={requestPayout} disabled={submittingPayout} className="w-full">
                  {submittingPayout ? "Submitting..." : "Request Payout"}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payout History</CardTitle>
                <CardDescription>Track your payout requests and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {payoutRequests.map((payout) => (
                    <div key={payout.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        {getStatusIcon(payout.status)}
                        <div>
                          <p className="font-medium">${payout.amount.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">Requested {payout.requestDate}</p>
                        </div>
                      </div>
                      {getStatusBadge(payout.status)}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
