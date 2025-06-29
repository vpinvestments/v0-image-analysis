"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { countries } from "@/lib/countries"

interface KYCFormProps {
  onSubmit: (data: any) => void
  isLoading: boolean
  kycStatus?: string
}

export function KYCForm({ onSubmit, isLoading, kycStatus }: KYCFormProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    nationality: "",
    countryOfResidence: "",

    // Identity Document
    documentType: "",
    documentNumber: "",
    documentIssueDate: "",
    documentExpiryDate: "",
    documentIssuingCountry: "",

    // Address Information
    streetAddress: "",
    city: "",
    postalCode: "",
    country: "",
    addressProofType: "",

    // Employment Information
    employmentStatus: "",
    occupation: "",
    employer: "",
    annualIncome: "",
    sourceOfFunds: "",
    sourceOfFundsDetails: "",
    investmentPurpose: "",
    expectedInvestmentAmount: "",

    // Compliance
    isPEP: false,
    pepDetails: "",
    isBeneficialOwner: false,
    beneficialOwnerDetails: "",
    sanctionsCheck: false,
    termsAccepted: false,
    privacyPolicyAccepted: false,
    marketingConsent: false,

    // File uploads
    idDocumentFile: "",
    addressProofFile: "",
    selfieFile: "",
  })

  const [uploadingFiles, setUploadingFiles] = useState({
    idDocument: false,
    addressProof: false,
    selfie: false,
  })

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleFileUpload = async (file: File, type: "idDocument" | "addressProof" | "selfie") => {
    if (!file) return

    console.log("📁 Uploading file:", file.name, "Type:", type)

    setUploadingFiles((prev) => ({ ...prev, [type]: true }))

    try {
      const token = localStorage.getItem("token")
      if (!token) {
        throw new Error("No authentication token")
      }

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
        const errorData = await response.json()
        throw new Error(errorData.error || "Upload failed")
      }

      const result = await response.json()
      console.log("📁 Upload successful:", result)

      // Update form data with the file URL
      const fieldMap = {
        idDocument: "idDocumentFile",
        addressProof: "addressProofFile",
        selfie: "selfieFile",
      }

      handleInputChange(fieldMap[type], result.url)

      toast({
        title: "File uploaded successfully",
        description: `${file.name} has been uploaded.`,
      })
    } catch (error) {
      console.error("📁 Upload error:", error)
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Failed to upload file",
        variant: "destructive",
      })
    } finally {
      setUploadingFiles((prev) => ({ ...prev, [type]: false }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required files
    if (!formData.idDocumentFile) {
      toast({
        title: "Missing ID Document",
        description: "Please upload your ID document.",
        variant: "destructive",
      })
      return
    }

    if (!formData.addressProofFile) {
      toast({
        title: "Missing Address Proof",
        description: "Please upload your address proof document.",
        variant: "destructive",
      })
      return
    }

    if (!formData.selfieFile) {
      toast({
        title: "Missing Selfie",
        description: "Please upload a selfie photo.",
        variant: "destructive",
      })
      return
    }

    if (!formData.termsAccepted) {
      toast({
        title: "Terms not accepted",
        description: "Please accept the terms and conditions.",
        variant: "destructive",
      })
      return
    }

    if (!formData.privacyPolicyAccepted) {
      toast({
        title: "Privacy policy not accepted",
        description: "Please accept the privacy policy.",
        variant: "destructive",
      })
      return
    }

    onSubmit(formData)
  }

  if (kycStatus === "approved") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-green-600">KYC Approved</CardTitle>
          <CardDescription>
            Your KYC verification has been approved. You now have full access to all platform features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Badge variant="default" className="bg-green-100 text-green-800">
            Verified
          </Badge>
        </CardContent>
      </Card>
    )
  }

  if (kycStatus === "pending") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-yellow-600">KYC Under Review</CardTitle>
          <CardDescription>
            Your KYC information has been submitted and is currently under review. We'll notify you once the review is
            complete.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Pending Review
          </Badge>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="identity">Identity</TabsTrigger>
          <TabsTrigger value="address">Address</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Please provide your basic personal information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nationality">Nationality *</Label>
                  <Select
                    value={formData.nationality}
                    onValueChange={(value) => handleInputChange("nationality", value)}
                  >
                    <SelectTrigger>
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
                <div>
                  <Label htmlFor="countryOfResidence">Country of Residence *</Label>
                  <Select
                    value={formData.countryOfResidence}
                    onValueChange={(value) => handleInputChange("countryOfResidence", value)}
                  >
                    <SelectTrigger>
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
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="identity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Identity Document</CardTitle>
              <CardDescription>
                Please provide your government-issued ID information and upload a clear photo.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="documentType">Document Type *</Label>
                <Select
                  value={formData.documentType}
                  onValueChange={(value) => handleInputChange("documentType", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select document type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="passport">Passport</SelectItem>
                    <SelectItem value="drivers_license">Driver's License</SelectItem>
                    <SelectItem value="national_id">National ID Card</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="documentNumber">Document Number *</Label>
                <Input
                  id="documentNumber"
                  value={formData.documentNumber}
                  onChange={(e) => handleInputChange("documentNumber", e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="documentIssueDate">Issue Date *</Label>
                  <Input
                    id="documentIssueDate"
                    type="date"
                    value={formData.documentIssueDate}
                    onChange={(e) => handleInputChange("documentIssueDate", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="documentExpiryDate">Expiry Date *</Label>
                  <Input
                    id="documentExpiryDate"
                    type="date"
                    value={formData.documentExpiryDate}
                    onChange={(e) => handleInputChange("documentExpiryDate", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="documentIssuingCountry">Issuing Country *</Label>
                <Select
                  value={formData.documentIssuingCountry}
                  onValueChange={(value) => handleInputChange("documentIssuingCountry", value)}
                >
                  <SelectTrigger>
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

              <div>
                <Label htmlFor="idDocument">Upload ID Document *</Label>
                <Input
                  id="idDocument"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleFileUpload(file, "idDocument")
                  }}
                  disabled={uploadingFiles.idDocument}
                />
                {uploadingFiles.idDocument && <p className="text-sm text-gray-500">Uploading...</p>}
                {formData.idDocumentFile && <p className="text-sm text-green-600">✓ File uploaded</p>}
              </div>

              <div>
                <Label htmlFor="selfie">Upload Selfie *</Label>
                <Input
                  id="selfie"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleFileUpload(file, "selfie")
                  }}
                  disabled={uploadingFiles.selfie}
                />
                {uploadingFiles.selfie && <p className="text-sm text-gray-500">Uploading...</p>}
                {formData.selfieFile && <p className="text-sm text-green-600">✓ File uploaded</p>}
                <p className="text-sm text-gray-500">Please take a clear selfie holding your ID document</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="address" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Address Information</CardTitle>
              <CardDescription>
                Please provide your current residential address and upload proof of address.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="streetAddress">Street Address *</Label>
                <Input
                  id="streetAddress"
                  value={formData.streetAddress}
                  onChange={(e) => handleInputChange("streetAddress", e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="postalCode">Postal Code *</Label>
                  <Input
                    id="postalCode"
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="country">Country *</Label>
                <Select value={formData.country} onValueChange={(value) => handleInputChange("country", value)}>
                  <SelectTrigger>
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

              <div>
                <Label htmlFor="addressProofType">Address Proof Type *</Label>
                <Select
                  value={formData.addressProofType}
                  onValueChange={(value) => handleInputChange("addressProofType", value)}
                >
                  <SelectTrigger>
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

              <div>
                <Label htmlFor="addressProof">Upload Address Proof *</Label>
                <Input
                  id="addressProof"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleFileUpload(file, "addressProof")
                  }}
                  disabled={uploadingFiles.addressProof}
                />
                {uploadingFiles.addressProof && <p className="text-sm text-gray-500">Uploading...</p>}
                {formData.addressProofFile && <p className="text-sm text-green-600">✓ File uploaded</p>}
                <p className="text-sm text-gray-500">Document must be dated within the last 3 months</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="employment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Employment & Financial Information</CardTitle>
              <CardDescription>
                Please provide information about your employment and financial situation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="employmentStatus">Employment Status *</Label>
                <Select
                  value={formData.employmentStatus}
                  onValueChange={(value) => handleInputChange("employmentStatus", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select employment status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employed">Employed</SelectItem>
                    <SelectItem value="self_employed">Self-Employed</SelectItem>
                    <SelectItem value="unemployed">Unemployed</SelectItem>
                    <SelectItem value="retired">Retired</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="occupation">Occupation *</Label>
                <Input
                  id="occupation"
                  value={formData.occupation}
                  onChange={(e) => handleInputChange("occupation", e.target.value)}
                  required
                />
              </div>

              {(formData.employmentStatus === "employed" || formData.employmentStatus === "self_employed") && (
                <div>
                  <Label htmlFor="employer">Employer/Company Name</Label>
                  <Input
                    id="employer"
                    value={formData.employer}
                    onChange={(e) => handleInputChange("employer", e.target.value)}
                  />
                </div>
              )}

              <div>
                <Label htmlFor="annualIncome">Annual Income *</Label>
                <Select
                  value={formData.annualIncome}
                  onValueChange={(value) => handleInputChange("annualIncome", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select income range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-25000">$0 - $25,000</SelectItem>
                    <SelectItem value="25000-50000">$25,000 - $50,000</SelectItem>
                    <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                    <SelectItem value="100000-250000">$100,000 - $250,000</SelectItem>
                    <SelectItem value="250000-500000">$250,000 - $500,000</SelectItem>
                    <SelectItem value="500000+">$500,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="sourceOfFunds">Source of Funds *</Label>
                <Select
                  value={formData.sourceOfFunds}
                  onValueChange={(value) => handleInputChange("sourceOfFunds", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select source of funds" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="salary">Salary/Employment Income</SelectItem>
                    <SelectItem value="business">Business Income</SelectItem>
                    <SelectItem value="investments">Investment Returns</SelectItem>
                    <SelectItem value="inheritance">Inheritance</SelectItem>
                    <SelectItem value="savings">Personal Savings</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.sourceOfFunds === "other" && (
                <div>
                  <Label htmlFor="sourceOfFundsDetails">Please specify source of funds</Label>
                  <Textarea
                    id="sourceOfFundsDetails"
                    value={formData.sourceOfFundsDetails}
                    onChange={(e) => handleInputChange("sourceOfFundsDetails", e.target.value)}
                  />
                </div>
              )}

              <div>
                <Label htmlFor="investmentPurpose">Investment Purpose *</Label>
                <Select
                  value={formData.investmentPurpose}
                  onValueChange={(value) => handleInputChange("investmentPurpose", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select investment purpose" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="long_term_investment">Long-term Investment</SelectItem>
                    <SelectItem value="short_term_trading">Short-term Trading</SelectItem>
                    <SelectItem value="portfolio_diversification">Portfolio Diversification</SelectItem>
                    <SelectItem value="retirement_planning">Retirement Planning</SelectItem>
                    <SelectItem value="speculation">Speculation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="expectedInvestmentAmount">Expected Investment Amount *</Label>
                <Select
                  value={formData.expectedInvestmentAmount}
                  onValueChange={(value) => handleInputChange("expectedInvestmentAmount", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select investment amount" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-1000">$0 - $1,000</SelectItem>
                    <SelectItem value="1000-5000">$1,000 - $5,000</SelectItem>
                    <SelectItem value="5000-10000">$5,000 - $10,000</SelectItem>
                    <SelectItem value="10000-50000">$10,000 - $50,000</SelectItem>
                    <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                    <SelectItem value="100000+">$100,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Compliance & Legal</CardTitle>
              <CardDescription>Please answer the following compliance questions and accept our terms.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Are you a Politically Exposed Person (PEP)? *</Label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="isPEP"
                      checked={formData.isPEP === true}
                      onChange={() => handleInputChange("isPEP", true)}
                    />
                    <span>Yes</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="isPEP"
                      checked={formData.isPEP === false}
                      onChange={() => handleInputChange("isPEP", false)}
                    />
                    <span>No</span>
                  </label>
                </div>
              </div>

              {formData.isPEP && (
                <div>
                  <Label htmlFor="pepDetails">Please provide details about your PEP status</Label>
                  <Textarea
                    id="pepDetails"
                    value={formData.pepDetails}
                    onChange={(e) => handleInputChange("pepDetails", e.target.value)}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label>Are you the beneficial owner of the funds? *</Label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="isBeneficialOwner"
                      checked={formData.isBeneficialOwner === true}
                      onChange={() => handleInputChange("isBeneficialOwner", true)}
                    />
                    <span>Yes</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="isBeneficialOwner"
                      checked={formData.isBeneficialOwner === false}
                      onChange={() => handleInputChange("isBeneficialOwner", false)}
                    />
                    <span>No</span>
                  </label>
                </div>
              </div>

              {!formData.isBeneficialOwner && (
                <div>
                  <Label htmlFor="beneficialOwnerDetails">Please provide details about the beneficial owner</Label>
                  <Textarea
                    id="beneficialOwnerDetails"
                    value={formData.beneficialOwnerDetails}
                    onChange={(e) => handleInputChange("beneficialOwnerDetails", e.target.value)}
                  />
                </div>
              )}

              <div className="space-y-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.sanctionsCheck}
                    onChange={(e) => handleInputChange("sanctionsCheck", e.target.checked)}
                  />
                  <span className="text-sm">I confirm that I am not subject to any sanctions or restrictions *</span>
                </label>

                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.termsAccepted}
                    onChange={(e) => handleInputChange("termsAccepted", e.target.checked)}
                  />
                  <span className="text-sm">
                    I accept the{" "}
                    <a href="/terms" className="text-blue-600 hover:underline">
                      Terms and Conditions
                    </a>{" "}
                    *
                  </span>
                </label>

                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.privacyPolicyAccepted}
                    onChange={(e) => handleInputChange("privacyPolicyAccepted", e.target.checked)}
                  />
                  <span className="text-sm">
                    I accept the{" "}
                    <a href="/privacy" className="text-blue-600 hover:underline">
                      Privacy Policy
                    </a>{" "}
                    *
                  </span>
                </label>

                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.marketingConsent}
                    onChange={(e) => handleInputChange("marketingConsent", e.target.checked)}
                  />
                  <span className="text-sm">I consent to receiving marketing communications (optional)</span>
                </label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={isLoading || !formData.termsAccepted || !formData.privacyPolicyAccepted}
          className="w-full sm:w-auto"
        >
          {isLoading ? "Submitting..." : "Submit KYC Application"}
        </Button>
      </div>
    </form>
  )
}
