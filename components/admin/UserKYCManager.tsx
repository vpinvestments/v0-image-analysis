"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, CheckCircle, XCircle, AlertCircle, Clock } from "lucide-react"

type User = {
  id: string
  email: string
  name: string
  kycStatus?: "not_started" | "pending" | "approved" | "rejected"
  createdAt: string
  isAdmin: boolean
}

type KYCData = {
  firstName: string
  lastName: string
  dateOfBirth: string
  nationality: string
  countryOfResidence: string
  documentType: string
  documentNumber: string
  documentIssueDate: string
  documentExpiryDate: string
  documentIssuingCountry: string
  streetAddress: string
  city: string
  postalCode: string
  country: string
  addressProofType: string
  addressProofFile?: string
  employmentStatus: string
  occupation: string
  employer?: string
  annualIncome: string
  sourceOfFunds: string
  sourceOfFundsDetails?: string
  investmentPurpose: string
  expectedInvestmentAmount: string
  isPEP: boolean
  pepDetails?: string
  isBeneficialOwner: boolean
  beneficialOwnerDetails?: string
  sanctionsCheck: boolean
  termsAccepted: boolean
  privacyPolicyAccepted: boolean
  marketingConsent: boolean
  submittedAt: string
  reviewedAt?: string
  reviewedBy?: string
  rejectionReason?: string
}

type UserKYCDetails = {
  userId: string
  email: string
  name: string
  kycStatus?: "not_started" | "pending" | "approved" | "rejected"
  kycData?: KYCData
}

export function UserKYCManager() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedUser, setSelectedUser] = useState<UserKYCDetails | null>(null)
  const [kycDetailsOpen, setKycDetailsOpen] = useState(false)
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false)
  const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false)
  const [rejectionReason, setRejectionReason] = useState("")
  const [actionLoading, setActionLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("auth_token")

      if (!token) {
        router.push("/login?redirect=/admin")
        return
      }

      const response = await fetch("/api/admin/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch users")
      }

      const data = await response.json()
      setUsers(data.users)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const viewKYCDetails = async (userId: string) => {
    try {
      const token = localStorage.getItem("auth_token")

      if (!token) {
        router.push("/login?redirect=/admin")
        return
      }

      const response = await fetch(`/api/admin/users/${userId}/kyc`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch KYC details")
      }

      const data = await response.json()
      setSelectedUser(data)
      setKycDetailsOpen(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    }
  }

  const handleApproveKYC = async () => {
    if (!selectedUser) return

    try {
      setActionLoading(true)
      const token = localStorage.getItem("auth_token")

      const response = await fetch(`/api/admin/users/${selectedUser.userId}/kyc`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "approved",
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to approve KYC")
      }

      // Update local state
      setUsers((prevUsers) =>
        prevUsers.map((user) => (user.id === selectedUser.userId ? { ...user, kycStatus: "approved" } : user)),
      )

      setApprovalDialogOpen(false)
      setKycDetailsOpen(false)
      setSelectedUser(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setActionLoading(false)
    }
  }

  const handleRejectKYC = async () => {
    if (!selectedUser || !rejectionReason) return

    try {
      setActionLoading(true)
      const token = localStorage.getItem("auth_token")

      const response = await fetch(`/api/admin/users/${selectedUser.userId}/kyc`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "rejected",
          rejectionReason,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to reject KYC")
      }

      // Update local state
      setUsers((prevUsers) =>
        prevUsers.map((user) => (user.id === selectedUser.userId ? { ...user, kycStatus: "rejected" } : user)),
      )

      setRejectionDialogOpen(false)
      setKycDetailsOpen(false)
      setSelectedUser(null)
      setRejectionReason("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setActionLoading(false)
    }
  }

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-500">Approved</Badge>
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>
      case "pending":
        return <Badge className="bg-yellow-500">Pending</Badge>
      case "not_started":
      default:
        return <Badge variant="outline">Not Started</Badge>
    }
  }

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "rejected":
        return <XCircle className="h-5 w-5 text-red-500" />
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-500" />
      case "not_started":
      default:
        return <AlertCircle className="h-5 w-5 text-gray-400" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="mr-2 h-6 w-6 animate-spin" />
        <span>Loading users...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 text-red-500">
        <p>Error: {error}</p>
        <Button onClick={fetchUsers} className="mt-2">
          Try Again
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableCaption>List of all registered users</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Registration Date</TableHead>
              <TableHead>KYC Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              users
                .filter((user) => !user.isAdmin) // Filter out admin users
                .map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell>{getStatusBadge(user.kycStatus)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" onClick={() => viewKYCDetails(user.id)}>
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* KYC Details Dialog */}
      <Dialog open={kycDetailsOpen} onOpenChange={setKycDetailsOpen}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              {getStatusIcon(selectedUser?.kycStatus)}
              <span className="ml-2">KYC Details - {selectedUser?.name}</span>
            </DialogTitle>
            <DialogDescription>Review the KYC information submitted by the user</DialogDescription>
          </DialogHeader>

          {selectedUser?.kycStatus === "not_started" ? (
            <div className="py-4 text-center">
              <AlertCircle className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-lg font-medium">KYC not started</p>
              <p className="text-sm text-gray-500">This user has not submitted their KYC information yet.</p>
            </div>
          ) : selectedUser?.kycData ? (
            <Tabs defaultValue="personal">
              <TabsList className="mb-4">
                <TabsTrigger value="personal">Personal Info</TabsTrigger>
                <TabsTrigger value="identity">Identity</TabsTrigger>
                <TabsTrigger value="address">Address</TabsTrigger>
                <TabsTrigger value="financial">Financial</TabsTrigger>
                <TabsTrigger value="compliance">Compliance</TabsTrigger>
              </TabsList>

              <TabsContent value="personal">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium">First Name</p>
                      <p className="text-gray-700">{selectedUser.kycData.firstName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Last Name</p>
                      <p className="text-gray-700">{selectedUser.kycData.lastName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Date of Birth</p>
                      <p className="text-gray-700">{selectedUser.kycData.dateOfBirth}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Nationality</p>
                      <p className="text-gray-700">{selectedUser.kycData.nationality}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Country of Residence</p>
                      <p className="text-gray-700">{selectedUser.kycData.countryOfResidence}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="identity">
                <Card>
                  <CardHeader>
                    <CardTitle>Identity Document</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium">Document Type</p>
                      <p className="text-gray-700">{selectedUser.kycData.documentType}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Document Number</p>
                      <p className="text-gray-700">{selectedUser.kycData.documentNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Issue Date</p>
                      <p className="text-gray-700">{selectedUser.kycData.documentIssueDate}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Expiry Date</p>
                      <p className="text-gray-700">{selectedUser.kycData.documentExpiryDate}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Issuing Country</p>
                      <p className="text-gray-700">{selectedUser.kycData.documentIssuingCountry}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="address">
                <Card>
                  <CardHeader>
                    <CardTitle>Address Information</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium">Street Address</p>
                      <p className="text-gray-700">{selectedUser.kycData.streetAddress}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">City</p>
                      <p className="text-gray-700">{selectedUser.kycData.city}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Postal Code</p>
                      <p className="text-gray-700">{selectedUser.kycData.postalCode}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Country</p>
                      <p className="text-gray-700">{selectedUser.kycData.country}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Address Proof Type</p>
                      <p className="text-gray-700">{selectedUser.kycData.addressProofType}</p>
                    </div>
                    {selectedUser.kycData.addressProofFile && (
                      <div>
                        <p className="text-sm font-medium">Address Proof Document</p>
                        <Button variant="outline" size="sm" className="mt-1">
                          View Document
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="financial">
                <Card>
                  <CardHeader>
                    <CardTitle>Financial Information</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium">Employment Status</p>
                      <p className="text-gray-700">{selectedUser.kycData.employmentStatus}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Occupation</p>
                      <p className="text-gray-700">{selectedUser.kycData.occupation}</p>
                    </div>
                    {selectedUser.kycData.employer && (
                      <div>
                        <p className="text-sm font-medium">Employer</p>
                        <p className="text-gray-700">{selectedUser.kycData.employer}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium">Annual Income</p>
                      <p className="text-gray-700">{selectedUser.kycData.annualIncome}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Source of Funds</p>
                      <p className="text-gray-700">{selectedUser.kycData.sourceOfFunds}</p>
                    </div>
                    {selectedUser.kycData.sourceOfFundsDetails && (
                      <div>
                        <p className="text-sm font-medium">Source of Funds Details</p>
                        <p className="text-gray-700">{selectedUser.kycData.sourceOfFundsDetails}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium">Investment Purpose</p>
                      <p className="text-gray-700">{selectedUser.kycData.investmentPurpose}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Expected Investment Amount</p>
                      <p className="text-gray-700">{selectedUser.kycData.expectedInvestmentAmount}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="compliance">
                <Card>
                  <CardHeader>
                    <CardTitle>Compliance Information</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium">PEP Status</p>
                      <p className="text-gray-700">{selectedUser.kycData.isPEP ? "Yes" : "No"}</p>
                    </div>
                    {selectedUser.kycData.isPEP && selectedUser.kycData.pepDetails && (
                      <div>
                        <p className="text-sm font-medium">PEP Details</p>
                        <p className="text-gray-700">{selectedUser.kycData.pepDetails}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium">Beneficial Owner</p>
                      <p className="text-gray-700">{selectedUser.kycData.isBeneficialOwner ? "Yes" : "No"}</p>
                    </div>
                    {selectedUser.kycData.isBeneficialOwner && selectedUser.kycData.beneficialOwnerDetails && (
                      <div>
                        <p className="text-sm font-medium">Beneficial Owner Details</p>
                        <p className="text-gray-700">{selectedUser.kycData.beneficialOwnerDetails}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium">Sanctions Check</p>
                      <p className="text-gray-700">{selectedUser.kycData.sanctionsCheck ? "Passed" : "Failed"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Terms Accepted</p>
                      <p className="text-gray-700">{selectedUser.kycData.termsAccepted ? "Yes" : "No"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Privacy Policy Accepted</p>
                      <p className="text-gray-700">{selectedUser.kycData.privacyPolicyAccepted ? "Yes" : "No"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Marketing Consent</p>
                      <p className="text-gray-700">{selectedUser.kycData.marketingConsent ? "Yes" : "No"}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          ) : (
            <div className="py-4 text-center">
              <AlertCircle className="mx-auto h-12 w-12 text-yellow-500" />
              <p className="mt-2 text-lg font-medium">KYC data not available</p>
              <p className="text-sm text-gray-500">There was an issue retrieving this user's KYC information.</p>
            </div>
          )}

          {selectedUser?.kycStatus === "pending" && (
            <DialogFooter className="flex justify-between sm:justify-between">
              <Button
                variant="destructive"
                onClick={() => {
                  setKycDetailsOpen(false)
                  setRejectionDialogOpen(true)
                }}
              >
                Reject KYC
              </Button>
              <Button
                onClick={() => {
                  setKycDetailsOpen(false)
                  setApprovalDialogOpen(true)
                }}
              >
                Approve KYC
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>

      {/* Approval Confirmation Dialog */}
      <Dialog open={approvalDialogOpen} onOpenChange={setApprovalDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve KYC</DialogTitle>
            <DialogDescription>Are you sure you want to approve the KYC for {selectedUser?.name}?</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApprovalDialogOpen(false)} disabled={actionLoading}>
              Cancel
            </Button>
            <Button onClick={handleApproveKYC} disabled={actionLoading}>
              {actionLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Confirm Approval
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Rejection Dialog */}
      <Dialog open={rejectionDialogOpen} onOpenChange={setRejectionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject KYC</DialogTitle>
            <DialogDescription>Please provide a reason for rejecting the KYC application.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Textarea
              placeholder="Enter rejection reason..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectionDialogOpen(false)} disabled={actionLoading}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleRejectKYC} disabled={actionLoading || !rejectionReason.trim()}>
              {actionLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default UserKYCManager
