"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Upload, FileText, CheckCircle, AlertCircle, Clock, User, X } from "lucide-react"
import { countries } from "@/lib/countries"

interface KYCFormProps {
  user?: {
    id: string
    email: string
    name: string
    kycStatus?: "pending" | "approved" | "rejected" | "not_started"
    kycData?: any
  }
}

export function KYCForm({ user: initialUser }: KYCFormProps = {}) {
  const { user, token, refreshUser } = useAuth()
  const currentUser = user || initialUser

  const [formData, setFormData] = useState({
    firstName: currentUser?.kycData?.firstName || "",
    lastName: currentUser?.kycData?.lastName || "",
    dateOfBirth: currentUser?.kycData?.dateOfBirth || "",
    nationality: currentUser?.kycData?.nationality || "",
    countryOfResidence: currentUser?.kycData?.countryOfResidence || "",
    documentType: currentUser?.kycData?.documentType || "",
    documentNumber: currentUser?.kycData?.documentNumber || "",
    documentIssueDate: currentUser?.kycData?.documentIssueDate || "",
    documentExpiryDate: currentUser?.kycData?.documentExpiryDate || "",
    documentIssuingCountry: currentUser?.kycData?.documentIssuingCountry || "",
    streetAddress: currentUser?.kycData?.streetAddress || "",
    city: currentUser?.kycData?.city || "",
    postalCode: currentUser?.kycData?.postalCode || "",
    country: currentUser?.kycData?.country || "",
    addressProofType: currentUser?.kycData?.addressProofType || "",
    employmentStatus: currentUser?.kycData?.employmentStatus || "",
    occupation: currentUser?.kycData?.occupation || "",
    employer: currentUser?.kycData?.employer || "",
    annualIncome: currentUser?.kycData?.annualIncome || "",
    sourceOfFunds: currentUser?.kycData?.sourceOfFunds || "",
    sourceOfFundsDetails: currentUser?.kycData?.sourceOfFundsDetails || "",
    investmentPurpose: currentUser?.kycData?.investmentPurpose || "",
    expectedInvestmentAmount: currentUser?.kycData?.expectedInvestmentAmount || "",
    isPEP: currentUser?.kycData?.isPEP || false,
    pepDetails: currentUser?.kycData?.pepDetails || "",
    isBeneficialOwner: currentUser?.kycData?.isBeneficialOwner !== false, // Default to true
    beneficialOwnerDetails: currentUser?.kycData?.beneficialOwnerDetails || "",
    sanctionsCheck: currentUser?.kycData?.sanctionsCheck || false,
    termsAccepted: currentUser?.kycData?.termsAccepted || false,
    privacyPolicyAccepted: currentUser?.kycData?.privacyPolicyAccepted || false,
    marketingConsent: currentUser?.kycData?.marketingConsent || false,
  })

  const [files, setFiles] = useState({
    idDocument: null as File | null,
    proofOfAddress: null as File | null,
    selfie: null as File | null,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (field: keyof typeof files, file: File | null) => {
    setFiles((prev) => ({ ...prev, [field]: file }))
  }

  const uploadFile = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append("file", file)

    const response = await fetch("/api/upload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    })

    if (!response.ok) {
      throw new Error("Failed to upload file")
    }

    const data = await response.json()
    return data.url
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!token) {
      setErrorMessage("You must be logged in to submit KYC")
      setSubmitStatus("error")
      return
    }

    console.log("🔐 KYC FORM: Starting KYC submission...")
    setIsSubmitting(true)
    setErrorMessage("")

    try {
      // Upload files first (if any)
      const uploadedFiles: { [key: string]: string } = {}

      if (files.idDocument) {
        console.log("🔐 KYC FORM: Uploading ID document...")
        uploadedFiles.idDocumentFile = await uploadFile(files.idDocument)
      }
      if (files.proofOfAddress) {
        console.log("🔐 KYC FORM: Uploading proof of address...")
        uploadedFiles.addressProofFile = await uploadFile(files.proofOfAddress)
      }
      if (files.selfie) {
        console.log("🔐 KYC FORM: Uploading selfie...")
        uploadedFiles.selfieFile = await uploadFile(files.selfie)
      }

      // Submit KYC data
      const kycData = {
        ...formData,
        ...uploadedFiles,
      }

      console.log("🔐 KYC FORM: Submitting KYC data:", {
        firstName: kycData.firstName,
        lastName: kycData.lastName,
        documentType: kycData.documentType,
        hasFiles: Object.keys(uploadedFiles).length > 0,
      })

      const response = await fetch("/api/kyc/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(kycData),
      })

      console.log("🔐 KYC FORM: KYC submission response:", response.status)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to submit KYC")
      }

      const result = await response.json()
      console.log("🔐 KYC FORM: ✅ KYC submitted successfully:", result.kycStatus)

      // Refresh user data to get updated KYC status
      if (refreshUser) {
        console.log("🔐 KYC FORM: Refreshing user data...")
        await refreshUser()
      }

      setSubmitStatus("success")
    } catch (error) {
      console.error("🔐 KYC FORM: ❌ KYC submission error:", error)
      setErrorMessage(error instanceof Error ? error.message : "An error occurred")
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-5 w-5 text-green-400" />
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-400" />
      case "rejected":
        return <AlertCircle className="h-5 w-5 text-red-400" />
      default:
        return <User className="h-5 w-5 text-slate-400" />
    }
  }

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "rejected":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30"
    }
  }

  // Show approved status
  if (currentUser?.kycStatus === "approved") {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">KYC Verified</h3>
            <p className="text-slate-300">Your identity has been successfully verified</p>
            <Badge className="mt-4 bg-green-500/20 text-green-400 border-green-500/30">Verification Complete</Badge>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Show pending status
  if (currentUser?.kycStatus === "pending") {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <Clock className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">KYC Under Review</h3>
            <p className="text-slate-300">Your documents have been submitted and are being reviewed</p>
            <p className="text-slate-400 text-sm mt-2">We'll notify you once the verification is complete</p>
            <Badge className="mt-4 bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Under Review</Badge>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Show rejected status
  if (currentUser?.kycStatus === "rejected") {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">KYC Rejected</h3>
            <p className="text-slate-300">Your KYC application was not approved</p>
            {currentUser?.kycData?.rejectionReason && (
              <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p className="text-red-300 text-sm">
                  <strong>Reason:</strong> {currentUser.kycData.rejectionReason}
                </p>
              </div>
            )}
            <Badge className="mt-4 bg-red-500/20 text-red-400 border-red-500/30">Rejected</Badge>
            <div className="mt-4">
              <Button onClick={() => window.location.reload()} className="bg-blue-600 hover:bg-blue-700 text-white">
                Resubmit KYC
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Show success message after submission
  if (submitStatus === "success") {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">KYC Submitted Successfully</h3>
            <p className="text-slate-300">Your documents have been submitted for review</p>
            <p className="text-slate-400 text-sm mt-2">We'll notify you once the verification is complete</p>
            <Badge className="mt-4 bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Under Review</Badge>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Status Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getStatusIcon(currentUser?.kycStatus)}
              <div>
                <CardTitle className="text-white">KYC Verification Status</CardTitle>
                <CardDescription className="text-slate-300">
                  Complete your identity verification to access all features
                </CardDescription>
              </div>
            </div>
            <Badge className={getStatusColor(currentUser?.kycStatus)}>
              {currentUser?.kycStatus?.replace("_", " ").toUpperCase() || "NOT STARTED"}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Error Message */}
      {submitStatus === "error" && errorMessage && (
        <Card className="bg-red-500/10 border-red-500/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <p className="text-red-300">{errorMessage}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* KYC Form */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white">Personal Information</CardTitle>
          <CardDescription className="text-slate-300">
            Please provide accurate information as it appears on your official documents
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-white">
                  First Name *
                </Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                  placeholder="Enter your first name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-white">
                  Last Name *
                </Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                  placeholder="Enter your last name"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth" className="text-white">
                  Date of Birth *
                </Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  className="bg-white/10 border-white/20 text-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nationality" className="text-white">
                  Nationality *
                </Label>
                <Select onValueChange={(value) => handleInputChange("nationality", value)} value={formData.nationality}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select nationality" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.code} value={country.code}>
                        {country.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="countryOfResidence" className="text-white">
                Country of Residence *
              </Label>
              <Select
                onValueChange={(value) => handleInputChange("countryOfResidence", value)}
                value={formData.countryOfResidence}
              >
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Select country of residence" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Identity Document */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Identity Document</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="documentType" className="text-white">
                    Document Type *
                  </Label>
                  <Select
                    onValueChange={(value) => handleInputChange("documentType", value)}
                    value={formData.documentType}
                  >
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select document type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="passport">Passport</SelectItem>
                      <SelectItem value="drivers_license">Driver's License</SelectItem>
                      <SelectItem value="national_id">National ID Card</SelectItem>
                      <SelectItem value="other">Other Government ID</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="documentNumber" className="text-white">
                    Document Number *
                  </Label>
                  <Input
                    id="documentNumber"
                    value={formData.documentNumber}
                    onChange={(e) => handleInputChange("documentNumber", e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    placeholder="Enter document number"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="documentIssueDate" className="text-white">
                    Issue Date *
                  </Label>
                  <Input
                    id="documentIssueDate"
                    type="date"
                    value={formData.documentIssueDate}
                    onChange={(e) => handleInputChange("documentIssueDate", e.target.value)}
                    className="bg-white/10 border-white/20 text-white"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="documentExpiryDate" className="text-white">
                    Expiry Date *
                  </Label>
                  <Input
                    id="documentExpiryDate"
                    type="date"
                    value={formData.documentExpiryDate}
                    onChange={(e) => handleInputChange("documentExpiryDate", e.target.value)}
                    className="bg-white/10 border-white/20 text-white"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="documentIssuingCountry" className="text-white">
                    Issuing Country *
                  </Label>
                  <Select
                    onValueChange={(value) => handleInputChange("documentIssuingCountry", value)}
                    value={formData.documentIssuingCountry}
                  >
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Address Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Address Information</h3>

              <div className="space-y-2">
                <Label htmlFor="streetAddress" className="text-white">
                  Street Address *
                </Label>
                <Input
                  id="streetAddress"
                  value={formData.streetAddress}
                  onChange={(e) => handleInputChange("streetAddress", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                  placeholder="123 Main Street"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city" className="text-white">
                    City *
                  </Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    placeholder="New York"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode" className="text-white">
                    Postal Code *
                  </Label>
                  <Input
                    id="postalCode"
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    placeholder="10001"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country" className="text-white">
                    Country *
                  </Label>
                  <Select onValueChange={(value) => handleInputChange("country", value)} value={formData.country}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="addressProofType" className="text-white">
                  Address Proof Type *
                </Label>
                <Select
                  onValueChange={(value) => handleInputChange("addressProofType", value)}
                  value={formData.addressProofType}
                >
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select proof type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="utility_bill">Utility Bill</SelectItem>
                    <SelectItem value="bank_statement">Bank Statement</SelectItem>
                    <SelectItem value="rental_agreement">Rental Agreement</SelectItem>
                    <SelectItem value="government_letter">Government Letter</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Employment Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Employment Information</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="employmentStatus" className="text-white">
                    Employment Status *
                  </Label>
                  <Select
                    onValueChange={(value) => handleInputChange("employmentStatus", value)}
                    value={formData.employmentStatus}
                  >
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="employed">Employed</SelectItem>
                      <SelectItem value="self_employed">Self-Employed</SelectItem>
                      <SelectItem value="unemployed">Unemployed</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="retired">Retired</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="occupation" className="text-white">
                    Occupation *
                  </Label>
                  <Input
                    id="occupation"
                    value={formData.occupation}
                    onChange={(e) => handleInputChange("occupation", e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    placeholder="Software Engineer"
                    required
                  />
                </div>
              </div>

              {formData.employmentStatus === "employed" && (
                <div className="space-y-2">
                  <Label htmlFor="employer" className="text-white">
                    Employer
                  </Label>
                  <Input
                    id="employer"
                    value={formData.employer}
                    onChange={(e) => handleInputChange("employer", e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    placeholder="Company name"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="annualIncome" className="text-white">
                    Annual Income *
                  </Label>
                  <Select
                    onValueChange={(value) => handleInputChange("annualIncome", value)}
                    value={formData.annualIncome}
                  >
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select income range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-25000">$0 - $25,000</SelectItem>
                      <SelectItem value="25000-50000">$25,000 - $50,000</SelectItem>
                      <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                      <SelectItem value="100000-250000">$100,000 - $250,000</SelectItem>
                      <SelectItem value="250000+">$250,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sourceOfFunds" className="text-white">
                    Source of Funds *
                  </Label>
                  <Select
                    onValueChange={(value) => handleInputChange("sourceOfFunds", value)}
                    value={formData.sourceOfFunds}
                  >
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="salary">Salary/Employment</SelectItem>
                      <SelectItem value="business">Business Income</SelectItem>
                      <SelectItem value="investments">Investment Returns</SelectItem>
                      <SelectItem value="savings">Personal Savings</SelectItem>
                      <SelectItem value="inheritance">Inheritance</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {formData.sourceOfFunds === "other" && (
                <div className="space-y-2">
                  <Label htmlFor="sourceOfFundsDetails" className="text-white">
                    Source of Funds Details
                  </Label>
                  <Textarea
                    id="sourceOfFundsDetails"
                    value={formData.sourceOfFundsDetails}
                    onChange={(e) => handleInputChange("sourceOfFundsDetails", e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    placeholder="Please provide details about your source of funds"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="investmentPurpose" className="text-white">
                    Investment Purpose *
                  </Label>
                  <Select
                    onValueChange={(value) => handleInputChange("investmentPurpose", value)}
                    value={formData.investmentPurpose}
                  >
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="long_term_investment">Long-term Investment</SelectItem>
                      <SelectItem value="short_term_trading">Short-term Trading</SelectItem>
                      <SelectItem value="portfolio_diversification">Portfolio Diversification</SelectItem>
                      <SelectItem value="speculation">Speculation</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expectedInvestmentAmount" className="text-white">
                    Expected Investment Amount *
                  </Label>
                  <Select
                    onValueChange={(value) => handleInputChange("expectedInvestmentAmount", value)}
                    value={formData.expectedInvestmentAmount}
                  >
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select amount range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-1000">$0 - $1,000</SelectItem>
                      <SelectItem value="1000-5000">$1,000 - $5,000</SelectItem>
                      <SelectItem value="5000-10000">$5,000 - $10,000</SelectItem>
                      <SelectItem value="10000-50000">$10,000 - $50,000</SelectItem>
                      <SelectItem value="50000+">$50,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Document Upload */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Document Upload</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* ID Document */}
                <div className="space-y-2">
                  <Label className="text-white">ID Document *</Label>
                  <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-white/40 transition-colors">
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => handleFileChange("idDocument", e.target.files?.[0] || null)}
                      className="hidden"
                      id="idDocument"
                    />
                    <label htmlFor="idDocument" className="cursor-pointer">
                      {files.idDocument ? (
                        <div className="space-y-2">
                          <FileText className="h-8 w-8 text-green-400 mx-auto" />
                          <p className="text-sm text-green-400">{files.idDocument.name}</p>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.preventDefault()
                              handleFileChange("idDocument", null)
                            }}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Upload className="h-8 w-8 text-slate-400 mx-auto" />
                          <p className="text-sm text-slate-300">Upload ID Document</p>
                          <p className="text-xs text-slate-400">PNG, JPG or PDF</p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                {/* Proof of Address */}
                <div className="space-y-2">
                  <Label className="text-white">Proof of Address *</Label>
                  <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-white/40 transition-colors">
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => handleFileChange("proofOfAddress", e.target.files?.[0] || null)}
                      className="hidden"
                      id="proofOfAddress"
                    />
                    <label htmlFor="proofOfAddress" className="cursor-pointer">
                      {files.proofOfAddress ? (
                        <div className="space-y-2">
                          <FileText className="h-8 w-8 text-green-400 mx-auto" />
                          <p className="text-sm text-green-400">{files.proofOfAddress.name}</p>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.preventDefault()
                              handleFileChange("proofOfAddress", null)
                            }}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Upload className="h-8 w-8 text-slate-400 mx-auto" />
                          <p className="text-sm text-slate-300">Upload Proof of Address</p>
                          <p className="text-xs text-slate-400">Utility bill or bank statement</p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                {/* Selfie */}
                <div className="space-y-2">
                  <Label className="text-white">Selfie with ID *</Label>
                  <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-white/40 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange("selfie", e.target.files?.[0] || null)}
                      className="hidden"
                      id="selfie"
                    />
                    <label htmlFor="selfie" className="cursor-pointer">
                      {files.selfie ? (
                        <div className="space-y-2">
                          <FileText className="h-8 w-8 text-green-400 mx-auto" />
                          <p className="text-sm text-green-400">{files.selfie.name}</p>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.preventDefault()
                              handleFileChange("selfie", null)
                            }}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Upload className="h-8 w-8 text-slate-400 mx-auto" />
                          <p className="text-sm text-slate-300">Upload Selfie</p>
                          <p className="text-xs text-slate-400">Hold your ID next to your face</p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance Declarations */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Compliance Declarations</h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="isPEP"
                    checked={formData.isPEP}
                    onChange={(e) => handleInputChange("isPEP", e.target.checked)}
                    className="mt-1"
                  />
                  <div className="space-y-1">
                    <Label htmlFor="isPEP" className="text-white">
                      I am a Politically Exposed Person (PEP)
                    </Label>
                    <p className="text-xs text-slate-400">
                      A PEP is someone who holds or has held a prominent public position
                    </p>
                  </div>
                </div>

                {formData.isPEP && (
                  <div className="space-y-2">
                    <Label htmlFor="pepDetails" className="text-white">
                      PEP Details *
                    </Label>
                    <Textarea
                      id="pepDetails"
                      value={formData.pepDetails}
                      onChange={(e) => handleInputChange("pepDetails", e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                      placeholder="Please provide details about your political exposure"
                      required={formData.isPEP}
                    />
                  </div>
                )}

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="isBeneficialOwner"
                    checked={formData.isBeneficialOwner}
                    onChange={(e) => handleInputChange("isBeneficialOwner", e.target.checked)}
                    className="mt-1"
                  />
                  <div className="space-y-1">
                    <Label htmlFor="isBeneficialOwner" className="text-white">
                      I am the beneficial owner of this account
                    </Label>
                    <p className="text-xs text-slate-400">Check this if you are acting on behalf of someone else</p>
                  </div>
                </div>

                {!formData.isBeneficialOwner && (
                  <div className="space-y-2">
                    <Label htmlFor="beneficialOwnerDetails" className="text-white">
                      Beneficial Owner Details *
                    </Label>
                    <Textarea
                      id="beneficialOwnerDetails"
                      value={formData.beneficialOwnerDetails}
                      onChange={(e) => handleInputChange("beneficialOwnerDetails", e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                      placeholder="Please provide details about the beneficial owner"
                      required={!formData.isBeneficialOwner}
                    />
                  </div>
                )}

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="sanctionsCheck"
                    checked={formData.sanctionsCheck}
                    onChange={(e) => handleInputChange("sanctionsCheck", e.target.checked)}
                    className="mt-1"
                    required
                  />
                  <Label htmlFor="sanctionsCheck" className="text-white">
                    I confirm that I am not subject to any sanctions or restrictions *
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="termsAccepted"
                    checked={formData.termsAccepted}
                    onChange={(e) => handleInputChange("termsAccepted", e.target.checked)}
                    className="mt-1"
                    required
                  />
                  <Label htmlFor="termsAccepted" className="text-white">
                    I accept the Terms and Conditions *
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="privacyPolicyAccepted"
                    checked={formData.privacyPolicyAccepted}
                    onChange={(e) => handleInputChange("privacyPolicyAccepted", e.target.checked)}
                    className="mt-1"
                    required
                  />
                  <Label htmlFor="privacyPolicyAccepted" className="text-white">
                    I accept the Privacy Policy *
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="marketingConsent"
                    checked={formData.marketingConsent}
                    onChange={(e) => handleInputChange("marketingConsent", e.target.checked)}
                    className="mt-1"
                  />
                  <Label htmlFor="marketingConsent" className="text-white">
                    I consent to receiving marketing communications
                  </Label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-6">
              <Button
                type="button"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                disabled={isSubmitting}
              >
                Save Draft
              </Button>
              <Button
                type="submit"
                disabled={
                  isSubmitting || !formData.termsAccepted || !formData.privacyPolicyAccepted || !formData.sanctionsCheck
                }
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              >
                {isSubmitting ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit for Verification"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Requirements */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white">Verification Requirements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold text-white">Accepted ID Documents:</h4>
              <ul className="space-y-1 text-sm text-slate-300">
                <li>• Government-issued passport</li>
                <li>• Driver's license</li>
                <li>• National ID card</li>
                <li>• State-issued ID card</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-white">Document Requirements:</h4>
              <ul className="space-y-1 text-sm text-slate-300">
                <li>• Clear, high-resolution images</li>
                <li>• All corners visible</li>
                <li>• No glare or shadows</li>
                <li>• Documents must be valid and unexpired</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default KYCForm
