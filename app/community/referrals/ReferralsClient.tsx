"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Copy, Users, DollarSign, TrendingUp, Gift, Crown, Star, Diamond, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface ReferralStats {
  totalReferrals: number
  activeReferrals: number
  totalEarnings: number
  pendingEarnings: number
  availableBalance: number
  currentTier: string
  nextTierRequirement: number
  referralCode: string
}

interface ReferralUser {
  id: string
  email: string
  name: string
  joinedAt: string
  status: "active" | "inactive"
  earnings: number
}

interface PayoutRequest {
  id: string
  amount: number
  status: "pending" | "approved" | "paid" | "rejected"
  requestedAt: string
  processedAt?: string
  notes?: string
}

const TIER_CONFIG = {
  Bronze: { min: 0, commission: 0.1, icon: Gift, color: "text-orange-600" },
  Silver: { min: 5, commission: 0.15, icon: Star, color: "text-gray-500" },
  Gold: { min: 15, commission: 0.2, icon: Crown, color: "text-yellow-500" },
  Platinum: { min: 30, commission: 0.25, icon: TrendingUp, color: "text-purple-500" },
  Diamond: { min: 50, commission: 0.3, icon: Diamond, color: "text-blue-500" },
}

export default function ReferralsClient() {
  const [stats, setStats] = useState<ReferralStats | null>(null)
  const [referrals, setReferrals] = useState<ReferralUser[]>([])
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [payoutAmount, setPayoutAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [paymentDetails, setPaymentDetails] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    checkAuthAndLoadData()
  }, [])

  const checkAuthAndLoadData = async () => {
    try {
      const authResponse = await fetch("/api/auth/verify")
      if (!authResponse.ok) {
        router.push("/login")
        return
      }

      setIsAuthenticated(true)
      await Promise.all([loadReferralStats(), loadReferrals(), loadPayoutRequests()])
    } catch (error) {
      console.error("Auth check failed:", error)
      router.push("/login")
    } finally {
      setLoading(false)
    }
  }

  const loadReferralStats = async () => {
    try {
      const response = await fetch("/api/referrals/stats")
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Failed to load referral stats:", error)
    }
  }

  const loadReferrals = async () => {
    try {
      const response = await fetch("/api/referrals/user-referrals")
      if (response.ok) {
        const data = await response.json()
        setReferrals(data)
      }
    } catch (error) {
      console.error("Failed to load referrals:", error)
    }
  }

  const loadPayoutRequests = async () => {
    try {
      const response = await fetch("/api/referrals/payout-requests")
      if (response.ok) {
        const data = await response.json()
        setPayoutRequests(data)
      }
    } catch (error) {
      console.error("Failed to load payout requests:", error)
    }
  }

  const copyReferralLink = async () => {
    if (!stats) return

    const referralLink = `${window.location.origin}/register?ref=${stats.referralCode}`
    try {
      await navigator.clipboard.writeText(referralLink)
      toast({
        title: "Copied!",
        description: "Referral link copied to clipboard",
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
    if (!payoutAmount || !paymentMethod) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    const amount = Number.parseFloat(payoutAmount)
    if (amount < 50) {
      toast({
        title: "Error",
        description: "Minimum payout amount is $50",
        variant: "destructive",
      })
      return
    }

    if (!stats || amount > stats.availableBalance) {
      toast({
        title: "Error",
        description: "Insufficient balance",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch("/api/referrals/request-payout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          paymentMethod,
          paymentDetails,
        }),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Payout request submitted successfully",
        })
        setPayoutAmount("")
        setPaymentMethod("")
        setPaymentDetails("")
        await Promise.all([loadReferralStats(), loadPayoutRequests()])
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error.message || "Failed to submit payout request",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit payout request",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
      </div>
    )
  }

  if (!isAuthenticated || !stats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Authentication Required</CardTitle>
            <CardDescription>Please log in to access the referral program</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push("/login")} className="w-full">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentTierConfig = TIER_CONFIG[stats.currentTier as keyof typeof TIER_CONFIG]
  const TierIcon = currentTierConfig?.icon || Gift

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Button
              variant="ghost"
              onClick={() => router.push("/community")}
              className="text-white hover:bg-white/10 mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Community
            </Button>
            <h1 className="text-4xl font-bold text-white mb-2">Referral Program</h1>
            <p className="text-gray-300">Earn commissions by referring new users to VP Investments</p>
          </div>
          <Badge variant="secondary" className="flex items-center gap-2 bg-white/10 text-white border-white/20">
            <TierIcon className={`h-4 w-4 ${currentTierConfig.color}`} />
            {stats.currentTier} Tier ({(currentTierConfig.commission * 100).toFixed(0)}% Commission)
          </Badge>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Total Referrals</CardTitle>
              <Users className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.totalReferrals}</div>
              <p className="text-xs text-gray-300">{stats.activeReferrals} active</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">${stats.totalEarnings.toFixed(2)}</div>
              <p className="text-xs text-gray-300">${stats.pendingEarnings.toFixed(2)} pending</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Available Balance</CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">${stats.availableBalance.toFixed(2)}</div>
              <p className="text-xs text-gray-300">Ready for withdrawal</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Next Tier</CardTitle>
              <Gift className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {stats.nextTierRequirement > 0 ? stats.nextTierRequirement : "Max Tier"}
              </div>
              <p className="text-xs text-gray-300">{stats.nextTierRequirement > 0 ? "referrals needed" : "achieved"}</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white/10 backdrop-blur-sm border-white/20">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/20">
              Overview
            </TabsTrigger>
            <TabsTrigger value="referrals" className="text-white data-[state=active]:bg-white/20">
              My Referrals
            </TabsTrigger>
            <TabsTrigger value="payouts" className="text-white data-[state=active]:bg-white/20">
              Payouts
            </TabsTrigger>
            <TabsTrigger value="tiers" className="text-white data-[state=active]:bg-white/20">
              Tiers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Your Referral Link</CardTitle>
                  <CardDescription className="text-gray-300">Share this link to earn commissions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex space-x-2">
                    <Input
                      value={`${typeof window !== "undefined" ? window.location.origin : ""}/register?ref=${stats.referralCode}`}
                      readOnly
                      className="flex-1 bg-white/5 border-white/20 text-white"
                    />
                    <Button onClick={copyReferralLink} size="icon" className="bg-white/10 hover:bg-white/20">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="text-sm text-gray-300">
                    Your referral code:{" "}
                    <code className="bg-white/10 px-2 py-1 rounded text-white">{stats.referralCode}</code>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Request Payout</CardTitle>
                  <CardDescription className="text-gray-300">Minimum payout amount is $50</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount" className="text-white">
                      Amount ($)
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="50.00"
                      value={payoutAmount}
                      onChange={(e) => setPayoutAmount(e.target.value)}
                      min="50"
                      max={stats.availableBalance}
                      className="bg-white/5 border-white/20 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="method" className="text-white">
                      Payment Method
                    </Label>
                    <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                      <SelectTrigger className="bg-white/5 border-white/20 text-white">
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="paypal">PayPal</SelectItem>
                        <SelectItem value="bank">Bank Transfer</SelectItem>
                        <SelectItem value="crypto">Cryptocurrency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="details" className="text-white">
                      Payment Details
                    </Label>
                    <Input
                      id="details"
                      placeholder="Email, account number, or wallet address"
                      value={paymentDetails}
                      onChange={(e) => setPaymentDetails(e.target.value)}
                      className="bg-white/5 border-white/20 text-white"
                    />
                  </div>
                  <Button
                    onClick={requestPayout}
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={!payoutAmount || !paymentMethod || Number.parseFloat(payoutAmount) < 50}
                  >
                    Request Payout
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="referrals" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Your Referrals ({referrals.length})</CardTitle>
                <CardDescription className="text-gray-300">Users you've referred to VP Investments</CardDescription>
              </CardHeader>
              <CardContent>
                {referrals.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No referrals yet</h3>
                    <p className="text-gray-300">Start sharing your referral link to earn commissions!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {referrals.map((referral) => (
                      <div key={referral.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <div>
                          <div className="font-medium text-white">{referral.name || referral.email}</div>
                          <div className="text-sm text-gray-300">
                            Joined {new Date(referral.joinedAt).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Badge variant={referral.status === "active" ? "default" : "secondary"}>
                            {referral.status}
                          </Badge>
                          <div className="text-right">
                            <div className="font-medium text-white">${referral.earnings.toFixed(2)}</div>
                            <div className="text-sm text-gray-300">earned</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payouts" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Payout History</CardTitle>
                <CardDescription className="text-gray-300">Your payout requests and their status</CardDescription>
              </CardHeader>
              <CardContent>
                {payoutRequests.length === 0 ? (
                  <div className="text-center py-8">
                    <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No payout requests</h3>
                    <p className="text-gray-300">Your payout requests will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {payoutRequests.map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <div>
                          <div className="font-medium text-white">${request.amount.toFixed(2)}</div>
                          <div className="text-sm text-gray-300">
                            Requested {new Date(request.requestedAt).toLocaleDateString()}
                          </div>
                          {request.notes && <div className="text-sm text-gray-400 mt-1">{request.notes}</div>}
                        </div>
                        <Badge
                          variant={
                            request.status === "paid"
                              ? "default"
                              : request.status === "approved"
                                ? "secondary"
                                : request.status === "rejected"
                                  ? "destructive"
                                  : "outline"
                          }
                          className={
                            request.status === "paid"
                              ? "bg-green-100 text-green-800"
                              : request.status === "approved"
                                ? "bg-blue-100 text-blue-800"
                                : request.status === "rejected"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-yellow-100 text-yellow-800"
                          }
                        >
                          {request.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tiers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(TIER_CONFIG).map(([tier, config]) => {
                const TierIcon = config.icon
                const isCurrentTier = tier === stats.currentTier
                const isUnlocked = stats.totalReferrals >= config.min

                return (
                  <Card
                    key={tier}
                    className={`bg-white/10 backdrop-blur-sm border-white/20 ${isCurrentTier ? "ring-2 ring-blue-500" : ""}`}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center space-x-2 text-white">
                          <TierIcon className={`h-5 w-5 ${config.color}`} />
                          <span>{tier}</span>
                        </CardTitle>
                        {isCurrentTier && (
                          <Badge variant="default" className="bg-blue-600">
                            Current
                          </Badge>
                        )}
                      </div>
                      <CardDescription className="text-gray-300">
                        {config.min === 0 ? "Starting tier" : `${config.min}+ referrals required`}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-green-400">{(config.commission * 100).toFixed(0)}%</div>
                        <div className="text-sm text-gray-300">Commission rate</div>
                        {!isUnlocked && (
                          <div className="text-sm text-gray-400">
                            {config.min - stats.totalReferrals} more referrals needed
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
