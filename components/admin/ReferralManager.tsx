"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Users, DollarSign, TrendingUp, Award, Eye, Edit, Check, X, Plus, Search, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ReferralStats {
  totalReferrals: number
  activeReferrers: number
  totalCommissions: number
  pendingPayouts: number
  conversionRate: number
  monthlyGrowth: number
}

interface ReferralUser {
  id: string
  name: string
  email: string
  referralCode: string
  totalReferrals: number
  totalEarnings: number
  pendingEarnings: number
  status: "active" | "suspended" | "pending"
  joinedAt: string
}

interface CommissionTier {
  id: string
  name: string
  basicRate: number
  premiumRate: number
  eliteRate: number
  minReferrals: number
  isActive: boolean
}

interface PayoutRequest {
  id: string
  userId: string
  userName: string
  amount: number
  method: string
  status: "pending" | "approved" | "rejected" | "paid"
  requestedAt: string
  processedAt?: string
}

export default function ReferralManager() {
  const [stats, setStats] = useState<ReferralStats | null>(null)
  const [referralUsers, setReferralUsers] = useState<ReferralUser[]>([])
  const [commissionTiers, setCommissionTiers] = useState<CommissionTier[]>([])
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTier, setSelectedTier] = useState<CommissionTier | null>(null)
  const [isEditingTier, setIsEditingTier] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchReferralData()
  }, [])

  const fetchReferralData = async () => {
    try {
      setLoading(true)
      const [statsRes, usersRes, tiersRes, payoutsRes] = await Promise.all([
        fetch("/api/admin/referrals/stats"),
        fetch("/api/admin/referrals/users"),
        fetch("/api/admin/referrals/tiers"),
        fetch("/api/admin/referrals/payouts"),
      ])

      if (statsRes.ok) {
        const statsData = await statsRes.json()
        setStats(statsData)
      }

      if (usersRes.ok) {
        const usersData = await usersRes.json()
        setReferralUsers(usersData)
      }

      if (tiersRes.ok) {
        const tiersData = await tiersRes.json()
        setCommissionTiers(tiersData)
      }

      if (payoutsRes.ok) {
        const payoutsData = await payoutsRes.json()
        setPayoutRequests(payoutsData)
      }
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

  const handleUpdateUserStatus = async (userId: string, status: string) => {
    try {
      const response = await fetch(`/api/admin/referrals/users/${userId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "User status updated successfully",
        })
        fetchReferralData()
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update user status",
        variant: "destructive",
      })
    }
  }

  const handleProcessPayout = async (payoutId: string, action: "approve" | "reject") => {
    try {
      const response = await fetch(`/api/admin/referrals/payouts/${payoutId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: `Payout ${action}d successfully`,
        })
        fetchReferralData()
      }
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to ${action} payout`,
        variant: "destructive",
      })
    }
  }

  const handleSaveCommissionTier = async (tierData: Partial<CommissionTier>) => {
    try {
      const url = tierData.id ? `/api/admin/referrals/tiers/${tierData.id}` : "/api/admin/referrals/tiers"

      const response = await fetch(url, {
        method: tierData.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tierData),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Commission tier saved successfully",
        })
        setIsEditingTier(false)
        setSelectedTier(null)
        fetchReferralData()
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save commission tier",
        variant: "destructive",
      })
    }
  }

  const filteredUsers = referralUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.referralCode.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Referrals</p>
                <p className="text-2xl font-bold">{stats?.totalReferrals || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Award className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Active Referrers</p>
                <p className="text-2xl font-bold">{stats?.activeReferrers || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-yellow-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Commissions</p>
                <p className="text-2xl font-bold">${stats?.totalCommissions?.toLocaleString() || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-orange-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Pending Payouts</p>
                <p className="text-2xl font-bold">${stats?.pendingPayouts?.toLocaleString() || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Conversion Rate</p>
                <p className="text-2xl font-bold">{stats?.conversionRate || 0}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-indigo-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Growth</p>
                <p className="text-2xl font-bold">+{stats?.monthlyGrowth || 0}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="users">Referral Users</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
          <TabsTrigger value="tiers">Commission Tiers</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Referral Users Tab */}
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Referral Users</CardTitle>
                <div className="flex space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">User</th>
                      <th className="text-left p-2">Referral Code</th>
                      <th className="text-left p-2">Total Referrals</th>
                      <th className="text-left p-2">Total Earnings</th>
                      <th className="text-left p-2">Pending</th>
                      <th className="text-left p-2">Status</th>
                      <th className="text-left p-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-2">
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                          </div>
                        </td>
                        <td className="p-2">
                          <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">
                            {user.referralCode}
                          </code>
                        </td>
                        <td className="p-2">{user.totalReferrals}</td>
                        <td className="p-2">${user.totalEarnings.toLocaleString()}</td>
                        <td className="p-2">${user.pendingEarnings.toLocaleString()}</td>
                        <td className="p-2">
                          <Badge
                            variant={
                              user.status === "active"
                                ? "default"
                                : user.status === "suspended"
                                  ? "destructive"
                                  : "secondary"
                            }
                          >
                            {user.status}
                          </Badge>
                        </td>
                        <td className="p-2">
                          <div className="flex space-x-1">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Select onValueChange={(value) => handleUpdateUserStatus(user.id, value)}>
                              <SelectTrigger className="w-24 h-8">
                                <SelectValue placeholder="Status" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="suspended">Suspend</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payouts Tab */}
        <TabsContent value="payouts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payout Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">User</th>
                      <th className="text-left p-2">Amount</th>
                      <th className="text-left p-2">Method</th>
                      <th className="text-left p-2">Status</th>
                      <th className="text-left p-2">Requested</th>
                      <th className="text-left p-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payoutRequests.map((payout) => (
                      <tr key={payout.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-2">{payout.userName}</td>
                        <td className="p-2">${payout.amount.toLocaleString()}</td>
                        <td className="p-2">{payout.method}</td>
                        <td className="p-2">
                          <Badge
                            variant={
                              payout.status === "approved"
                                ? "default"
                                : payout.status === "rejected"
                                  ? "destructive"
                                  : payout.status === "paid"
                                    ? "secondary"
                                    : "outline"
                            }
                          >
                            {payout.status}
                          </Badge>
                        </td>
                        <td className="p-2">{new Date(payout.requestedAt).toLocaleDateString()}</td>
                        <td className="p-2">
                          {payout.status === "pending" && (
                            <div className="flex space-x-1">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleProcessPayout(payout.id, "approve")}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleProcessPayout(payout.id, "reject")}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Commission Tiers Tab */}
        <TabsContent value="tiers" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Commission Tiers</CardTitle>
                <Dialog open={isEditingTier} onOpenChange={setIsEditingTier}>
                  <DialogTrigger asChild>
                    <Button onClick={() => setSelectedTier(null)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Tier
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{selectedTier ? "Edit Commission Tier" : "Add Commission Tier"}</DialogTitle>
                    </DialogHeader>
                    <CommissionTierForm
                      tier={selectedTier}
                      onSave={handleSaveCommissionTier}
                      onCancel={() => {
                        setIsEditingTier(false)
                        setSelectedTier(null)
                      }}
                    />
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {commissionTiers.map((tier) => (
                  <Card key={tier.id} className="border-2">
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg">{tier.name}</CardTitle>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedTier(tier)
                            setIsEditingTier(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Basic Services:</span>
                          <span className="font-medium">{tier.basicRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Premium Services:</span>
                          <span className="font-medium">{tier.premiumRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Elite Services:</span>
                          <span className="font-medium">{tier.eliteRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Min Referrals:</span>
                          <span className="font-medium">{tier.minReferrals}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Status:</span>
                          <Badge variant={tier.isActive ? "default" : "secondary"}>
                            {tier.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Referral Program Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="minPayout">Minimum Payout Amount ($)</Label>
                    <Input id="minPayout" type="number" defaultValue="50" />
                  </div>
                  <div>
                    <Label htmlFor="payoutFreq">Payout Frequency</Label>
                    <Select defaultValue="monthly">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="terms">Referral Program Terms</Label>
                  <Textarea id="terms" rows={6} defaultValue="Terms and conditions for the referral program..." />
                </div>
                <Button>Save Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Commission Tier Form Component
function CommissionTierForm({
  tier,
  onSave,
  onCancel,
}: {
  tier: CommissionTier | null
  onSave: (data: Partial<CommissionTier>) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    name: tier?.name || "",
    basicRate: tier?.basicRate || 0,
    premiumRate: tier?.premiumRate || 0,
    eliteRate: tier?.eliteRate || 0,
    minReferrals: tier?.minReferrals || 0,
    isActive: tier?.isActive ?? true,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ ...formData, id: tier?.id })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="tierName">Tier Name</Label>
        <Input
          id="tierName"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="basicRate">Basic Rate (%)</Label>
          <Input
            id="basicRate"
            type="number"
            value={formData.basicRate}
            onChange={(e) => setFormData({ ...formData, basicRate: Number(e.target.value) })}
            required
          />
        </div>
        <div>
          <Label htmlFor="premiumRate">Premium Rate (%)</Label>
          <Input
            id="premiumRate"
            type="number"
            value={formData.premiumRate}
            onChange={(e) => setFormData({ ...formData, premiumRate: Number(e.target.value) })}
            required
          />
        </div>
        <div>
          <Label htmlFor="eliteRate">Elite Rate (%)</Label>
          <Input
            id="eliteRate"
            type="number"
            value={formData.eliteRate}
            onChange={(e) => setFormData({ ...formData, eliteRate: Number(e.target.value) })}
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="minReferrals">Minimum Referrals Required</Label>
        <Input
          id="minReferrals"
          type="number"
          value={formData.minReferrals}
          onChange={(e) => setFormData({ ...formData, minReferrals: Number(e.target.value) })}
          required
        />
      </div>

      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="isActive"
          checked={formData.isActive}
          onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
        />
        <Label htmlFor="isActive">Active</Label>
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save Tier</Button>
      </div>
    </form>
  )
}
