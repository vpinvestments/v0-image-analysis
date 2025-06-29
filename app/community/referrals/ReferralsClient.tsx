"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  DollarSign,
  Users,
  Gift,
  Copy,
  Mail,
  MessageSquare,
  Twitter,
  Facebook,
  Link2,
  TrendingUp,
  Award,
  Calendar,
  Check,
  Star,
  ArrowLeft,
} from "lucide-react"

import { useRouter } from "next/navigation"

interface ReferralStats {
  totalReferrals: number
  activeReferrals: number
  totalEarnings: number
  monthlyEarnings: number
  pendingEarnings: number
  conversionRate: number
  tier: string
  nextTierProgress: number
}

interface Referral {
  id: string
  name: string
  email: string
  status: "pending" | "active" | "inactive"
  joinDate: string
  earnings: number
  trades: number
  lastActive: string
}

interface CommissionTier {
  name: string
  minReferrals: number
  commission: number
  bonuses: string[]
  color: string
}

export default function ReferralsClient() {
  const router = useRouter()
  const [stats, setStats] = useState<ReferralStats>({
    totalReferrals: 0,
    activeReferrals: 0,
    totalEarnings: 0,
    monthlyEarnings: 0,
    pendingEarnings: 0,
    conversionRate: 0,
    tier: "Bronze",
    nextTierProgress: 0,
  })
  const [referrals, setReferrals] = useState<Referral[]>([])
  const [loading, setLoading] = useState(true)
  const [referralCode] = useState("VP2024-CRYPTO-MASTER")
  const [copied, setCopied] = useState(false)

  const tiers: CommissionTier[] = [
    {
      name: "Bronze",
      minReferrals: 0,
      commission: 10,
      bonuses: ["Basic support", "Monthly reports"],
      color: "bg-amber-600",
    },
    {
      name: "Silver",
      minReferrals: 10,
      commission: 15,
      bonuses: ["Priority support", "Weekly reports", "Exclusive webinars"],
      color: "bg-gray-400",
    },
    {
      name: "Gold",
      minReferrals: 25,
      commission: 20,
      bonuses: ["VIP support", "Daily reports", "Private community", "Trading signals"],
      color: "bg-yellow-500",
    },
    {
      name: "Platinum",
      minReferrals: 50,
      commission: 25,
      bonuses: ["Dedicated manager", "Real-time analytics", "Custom tools", "Revenue sharing"],
      color: "bg-purple-600",
    },
    {
      name: "Diamond",
      minReferrals: 100,
      commission: 30,
      bonuses: ["White-label options", "API access", "Co-marketing", "Partnership benefits"],
      color: "bg-blue-600",
    },
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStats({
        totalReferrals: 23,
        activeReferrals: 18,
        totalEarnings: 4567.89,
        monthlyEarnings: 892.34,
        pendingEarnings: 234.56,
        conversionRate: 78.3,
        tier: "Silver",
        nextTierProgress: 92, // 23/25 * 100 for Gold tier
      })

      setReferrals([
        {
          id: "1",
          name: "John Smith",
          email: "john.smith@email.com",
          status: "active",
          joinDate: "2024-01-15",
          earnings: 456.78,
          trades: 89,
          lastActive: "2 hours ago",
        },
        {
          id: "2",
          name: "Sarah Johnson",
          email: "sarah.j@email.com",
          status: "active",
          joinDate: "2024-01-10",
          earnings: 623.45,
          trades: 134,
          lastActive: "1 day ago",
        },
        {
          id: "3",
          name: "Mike Chen",
          email: "mike.chen@email.com",
          status: "pending",
          joinDate: "2024-01-20",
          earnings: 0,
          trades: 0,
          lastActive: "Never",
        },
        {
          id: "4",
          name: "Emma Wilson",
          email: "emma.w@email.com",
          status: "active",
          joinDate: "2024-01-08",
          earnings: 789.12,
          trades: 156,
          lastActive: "3 hours ago",
        },
        {
          id: "5",
          name: "David Park",
          email: "david.park@email.com",
          status: "inactive",
          joinDate: "2023-12-28",
          earnings: 123.45,
          trades: 23,
          lastActive: "2 weeks ago",
        },
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const copyReferralLink = () => {
    const referralLink = `https://vpinvestments.com/register?ref=${referralCode}`
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareViaEmail = () => {
    const subject = "Join VP Investments - Exclusive Invitation"
    const body = `Hi there!\n\nI'd like to invite you to join VP Investments, an amazing crypto trading platform.\n\nUse my referral link: https://vpinvestments.com/register?ref=${referralCode}\n\nYou'll get access to advanced trading tools, educational resources, and a supportive community.\n\nBest regards!`
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
  }

  const shareViaSocial = (platform: string) => {
    const referralLink = `https://vpinvestments.com/register?ref=${referralCode}`
    const text = "Join me on VP Investments - the best crypto trading platform!"

    switch (platform) {
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(referralLink)}`,
        )
        break
      case "facebook":
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`)
        break
      case "whatsapp":
        window.open(`https://wa.me/?text=${encodeURIComponent(text + " " + referralLink)}`)
        break
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCurrentTier = () => {
    return tiers.find((tier) => tier.name === stats.tier) || tiers[0]
  }

  const getNextTier = () => {
    const currentIndex = tiers.findIndex((tier) => tier.name === stats.tier)
    return currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : null
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <FluidContainer>
          <div className="py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
                    <div className="grid grid-cols-3 gap-4">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="text-center">
                          <div className="h-12 bg-gray-200 rounded w-16 mx-auto mb-2"></div>
                          <div className="h-4 bg-gray-200 rounded w-20 mx-auto"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>
    )
  }

  const currentTier = getCurrentTier()
  const nextTier = getNextTier()

  return (
    <div className="min-h-screen bg-gray-50">
      <FluidContainer>
        <div className="py-4">
          <Button variant="ghost" onClick={() => router.push("/dashboard")} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
        <div className="py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Referral Program</h1>
            <p className="text-gray-600">
              Earn rewards by inviting friends to join VP Investments. Get up to 30% commission on referrals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Your Referral Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">{stats.totalReferrals}</div>
                      <p className="text-sm text-gray-600">Total Referrals</p>
                      <p className="text-xs text-green-600">{stats.activeReferrals} active</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">${stats.totalEarnings.toFixed(2)}</div>
                      <p className="text-sm text-gray-600">Total Earnings</p>
                      <p className="text-xs text-blue-600">${stats.monthlyEarnings.toFixed(2)} this month</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-2">{stats.conversionRate}%</div>
                      <p className="text-sm text-gray-600">Conversion Rate</p>
                      <p className="text-xs text-gray-500">Above average</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Current Tier & Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Your Tier: {currentTier.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full ${currentTier.color}`}></div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{currentTier.commission}% Commission Rate</span>
                          {nextTier && (
                            <span className="text-sm text-gray-500">
                              Next: {nextTier.name} ({nextTier.commission}%)
                            </span>
                          )}
                        </div>
                        {nextTier && (
                          <>
                            <Progress value={stats.nextTierProgress} className="h-2 mb-2" />
                            <p className="text-sm text-gray-600">
                              {nextTier.minReferrals - stats.totalReferrals} more referrals to reach {nextTier.name}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Current Benefits:</h4>
                        <ul className="space-y-1">
                          {currentTier.bonuses.map((bonus, index) => (
                            <li key={index} className="flex items-center text-sm text-gray-600">
                              <Check className="h-4 w-4 text-green-600 mr-2" />
                              {bonus}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {nextTier && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Unlock at {nextTier.name}:</h4>
                          <ul className="space-y-1">
                            {nextTier.bonuses.slice(currentTier.bonuses.length).map((bonus, index) => (
                              <li key={index} className="flex items-center text-sm text-gray-500">
                                <Star className="h-4 w-4 text-yellow-500 mr-2" />
                                {bonus}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Referral Link */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Link2 className="h-5 w-5 mr-2" />
                    Your Referral Link
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex space-x-2">
                      <Input
                        value={`https://vpinvestments.com/register?ref=${referralCode}`}
                        readOnly
                        className="flex-1"
                      />
                      <Button onClick={copyReferralLink} variant="outline">
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button onClick={shareViaEmail} variant="outline" size="sm">
                        <Mail className="h-4 w-4 mr-2" />
                        Email
                      </Button>
                      <Button onClick={() => shareViaSocial("twitter")} variant="outline" size="sm">
                        <Twitter className="h-4 w-4 mr-2" />
                        Twitter
                      </Button>
                      <Button onClick={() => shareViaSocial("facebook")} variant="outline" size="sm">
                        <Facebook className="h-4 w-4 mr-2" />
                        Facebook
                      </Button>
                      <Button onClick={() => shareViaSocial("whatsapp")} variant="outline" size="sm">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        WhatsApp
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Referrals List */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Your Referrals ({referrals.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {referrals.map((referral) => (
                      <div key={referral.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <div>
                              <h4 className="font-medium text-gray-900">{referral.name}</h4>
                              <p className="text-sm text-gray-500">{referral.email}</p>
                            </div>
                            <Badge className={getStatusColor(referral.status)} variant="secondary">
                              {referral.status}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              Joined {new Date(referral.joinDate).toLocaleDateString()}
                            </span>
                            <span>{referral.trades} trades</span>
                            <span>Last active: {referral.lastActive}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">${referral.earnings.toFixed(2)}</div>
                          <div className="text-sm text-gray-500">earned</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Earnings Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    Earnings Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Available Balance</span>
                      <span className="font-semibold text-green-600">
                        ${(stats.totalEarnings - stats.pendingEarnings).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Pending Earnings</span>
                      <span className="font-semibold text-yellow-600">${stats.pendingEarnings.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">This Month</span>
                      <span className="font-semibold">${stats.monthlyEarnings.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-medium">Total Earned</span>
                      <span className="font-bold text-lg">${stats.totalEarnings.toFixed(2)}</span>
                    </div>
                    <Button className="w-full">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Withdraw Earnings
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Commission Tiers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Commission Tiers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {tiers.map((tier, index) => (
                      <div
                        key={tier.name}
                        className={`p-3 rounded-lg border ${
                          tier.name === stats.tier ? "border-blue-500 bg-blue-50" : "border-gray-200"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <div className={`w-3 h-3 rounded-full ${tier.color}`}></div>
                            <span className="font-medium">{tier.name}</span>
                            {tier.name === stats.tier && (
                              <Badge variant="secondary" className="text-xs">
                                Current
                              </Badge>
                            )}
                          </div>
                          <span className="font-bold">{tier.commission}%</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {tier.minReferrals === 0 ? "No minimum" : `${tier.minReferrals}+ referrals`}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* How It Works */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Gift className="h-5 w-5 mr-2" />
                    How It Works
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Share your unique referral link with friends</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>They sign up and start trading using your link</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>You earn commission on their trading fees</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Withdraw your earnings anytime</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Terms & Conditions */}
              <Card>
                <CardHeader>
                  <CardTitle>Terms & Conditions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-xs text-gray-600">
                    <p>• Minimum withdrawal amount: $50</p>
                    <p>• Commissions paid monthly</p>
                    <p>• Self-referrals not allowed</p>
                    <p>• Fraudulent activity will result in account suspension</p>
                    <Button variant="outline" size="sm" className="w-full mt-3 bg-transparent">
                      Read Full Terms
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
