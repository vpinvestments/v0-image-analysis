"use client"

import { CardDescription } from "@/components/ui/card"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Upload } from "lucide-react"
import { countries } from "@/lib/countries"

interface KYCFormProps {
  user: {
    id: string
    email: string
    name: string
    kyc_status?: string
  }
  onKYCSubmitted: () => void
}

export function KYCForm({ user, onKYCSubmitted }: KYCFormProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState("personal")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: any }>({})
  const [uploadingFiles, setUploadingFiles] = useState<{ [key: string]: boolean }>({})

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
    addressProofFile: "",

    // Financial Information
    employmentStatus: "",
    occupation: "",
    employer: "",
    annualIncome: "",
    sourceOfFunds: "",
    sourceOfFundsDetails: "",

    // Investment Information
    investmentPurpose: "",
    expectedInvestmentAmount: "",

    // PEP Check
    isPEP: false,
    pepDetails: "",

    // Beneficial Ownership
    isBeneficialOwner: true,
    beneficialOwnerDetails: "",

    // Compliance
    sanctionsCheck: false,
    termsAccepted: false,
    privacyPolicyAccepted: false,
    marketingConsent: false,

    // Additional fields from updates
    address: "",
    phoneNumber: "",
    investmentExperience: "",
    riskTolerance: "",
  })

  const [documents, setDocuments] = useState({
    idDocument: null as File | null,
    proofOfAddress: null as File | null,
  })

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (field: string, file: File | null) => {
    setDocuments((prev) => ({ ...prev, [field]: file }))
  }

  const handleFileUpload = async (file: File, fieldName: string) => {
    setUploadingFiles((prev) => ({ ...prev, [fieldName]: true }))

    try {
      // Get token from localStorage
      const token = localStorage.getItem("auth_token")
      console.log("File upload - token check:", token ? "Present" : "Missing")

      if (!token) {
        throw new Error("No authentication token found. Please login again.")
      }

      const formData = new FormData()
      formData.append("file", file)

      console.log("Uploading file:", file.name, "Size:", file.size, "Type:", file.type)

      const response = await fetch("/api/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      console.log("Upload response status:", response.status)

      if (!response.ok) {
        const errorData = await response.json()
        console.error("Upload error response:", errorData)
        throw new Error(errorData.error || "File upload failed")
      }

      const result = await response.json()
      console.log("Upload successful:", result)

      setUploadedFiles((prev) => ({ ...prev, [fieldName]: result }))
      updateFormData(fieldName + "File", result.fileId)
    } catch (error) {
      console.error("File upload error:", error)
      alert(error instanceof Error ? error.message : "File upload failed")
    } finally {
      setUploadingFiles((prev) => ({ ...prev, [fieldName]: false }))
    }
  }

  const validateStep = (step: string) => {
    switch (step) {
      case "personal":
        return (
          formData.firstName &&
          formData.lastName &&
          formData.dateOfBirth &&
          formData.nationality &&
          formData.countryOfResidence &&
          formData.phoneNumber
        )
      case "identity":
        return (
          formData.documentType &&
          formData.documentNumber &&
          formData.documentIssueDate &&
          formData.documentExpiryDate &&
          formData.documentIssuingCountry
        )
      case "address":
        return (
          formData.streetAddress &&
          formData.city &&
          formData.postalCode &&
          formData.country &&
          formData.addressProofType &&
          uploadedFiles.addressProof
        )
      case "financial":
        return formData.employmentStatus && formData.occupation && formData.annualIncome && formData.sourceOfFunds
      case "compliance":
        return formData.sanctionsCheck && formData.termsAccepted && formData.privacyPolicyAccepted
      default:
        return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError("")

    try {
      const token = localStorage.getItem("auth_token")
      if (!token) {
        throw new Error("No authentication token found")
      }

      const formDataToSend = new FormData()

      // Add form fields
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value)
      })

      // Add files
      if (documents.idDocument) {
        formDataToSend.append("idDocument", documents.idDocument)
      }
      if (documents.proofOfAddress) {
        formDataToSend.append("proofOfAddress", documents.proofOfAddress)
      }

      const response = await fetch("/api/kyc/submit", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to submit KYC data")
      }

      setSubmitSuccess(true)
      onKYCSubmitted()
    } catch (error) {
      console.error("KYC submission error:", error)
      setSubmitError(error instanceof Error ? error.message : "Failed to submit KYC data")
    } finally {
      setIsSubmitting(false)
    }
  }

  const getKYCStatusBadge = () => {
    switch (user.kyc_status) {
      case "approved":
        return (
          <div className="bg-green-100 text-green-800 px-2 py-1 rounded">
            <span className="mr-1">✓</span>
            Approved
          </div>
        )
      case "pending":
        return (
          <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
            <span className="mr-1">!</span>
            Pending Review
          </div>
        )
      case "rejected":
        return (
          <div className="bg-red-100 text-red-800 px-2 py-1 rounded">
            <span className="mr-1">!</span>
            Rejected
          </div>
        )
      case "not_started":
      default:
        return <div className="border border-gray-300 px-2 py-1 rounded">Not Started</div>
    }
  }

  // Remove the status display for "not_started" - go directly to the form
  if (user.kyc_status === "approved") {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <span className="h-5 w-5 mr-2">🛡️</span>
                KYC Verification
              </CardTitle>
              <CardDescription>Your identity has been verified</CardDescription>
            </div>
            {getKYCStatusBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 text-green-600">
            <span className="mr-1">✓</span>
            <span>Your KYC verification is complete. You can now access all platform features.</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (user.kyc_status === "pending") {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <span className="h-5 w-5 mr-2">🛡️</span>
                KYC Verification
              </CardTitle>
              <CardDescription>Your submission is under review</CardDescription>
            </div>
            {getKYCStatusBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 text-yellow-600">
            <span className="mr-1">!</span>
            <span>Your KYC documents are being reviewed. This typically takes 1-3 business days.</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (user.kyc_status === "rejected") {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <span className="h-5 w-5 mr-2">🛡️</span>
                KYC Verification
              </CardTitle>
              <CardDescription>Your submission was rejected</CardDescription>
            </div>
            {getKYCStatusBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 text-red-600">
            <span className="mr-1">!</span>
            <span>Your KYC documents were rejected. Please review and resubmit.</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (submitSuccess) {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center">
            <span className="h-5 w-5 mr-2 text-green-600">✓</span>
            KYC Submitted Successfully
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-green-600">Your KYC information has been submitted and is now under review.</p>
        </CardContent>
      </Card>
    )
  }

  // For "not_started" or undefined, show the form directly without status display
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <span className="h-5 w-5 mr-2">🛡️</span>
                KYC Verification
              </CardTitle>
              <CardDescription>Complete your identity verification to access all features</CardDescription>
            </div>
            {getKYCStatusBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => updateFormData("firstName", e.target.value)}
                  placeholder="Enter your first name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => updateFormData("lastName", e.target.value)}
                  placeholder="Enter your last name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="nationality">Nationality *</Label>
                <Select value={formData.nationality} onValueChange={(value) => updateFormData("nationality", value)}>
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
                  onValueChange={(value) => updateFormData("countryOfResidence", value)}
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
                <Label htmlFor="phoneNumber">Phone Number *</Label>
                <Input
                  id="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                  required
                  placeholder="Enter your phone number"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Address Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="streetAddress">Street Address *</Label>
                <Input
                  id="streetAddress"
                  value={formData.streetAddress}
                  onChange={(e) => updateFormData("streetAddress", e.target.value)}
                  placeholder="Enter your street address"
                  required
                />
              </div>
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => updateFormData("city", e.target.value)}
                  placeholder="Enter city"
                  required
                />
              </div>
              <div>
                <Label htmlFor="postalCode">Postal Code *</Label>
                <Input
                  id="postalCode"
                  value={formData.postalCode}
                  onChange={(e) => updateFormData("postalCode", e.target.value)}
                  placeholder="Enter postal code"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="country">Country *</Label>
                <Select value={formData.country} onValueChange={(value) => updateFormData("country", value)}>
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
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Financial Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="employmentStatus">Employment Status *</Label>
                <Select
                  value={formData.employmentStatus}
                  onValueChange={(value) => updateFormData("employmentStatus", value)}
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
                  onChange={(e) => updateFormData("occupation", e.target.value)}
                  placeholder="Enter your occupation"
                  required
                />
              </div>
              {formData.employmentStatus === "employed" && (
                <div>
                  <Label htmlFor="employer">Employer</Label>
                  <Input
                    id="employer"
                    value={formData.employer}
                    onChange={(e) => updateFormData("employer", e.target.value)}
                    placeholder="Enter employer name"
                  />
                </div>
              )}
              <div>
                <Label htmlFor="annualIncome">Annual Income *</Label>
                <Select value={formData.annualIncome} onValueChange={(value) => updateFormData("annualIncome", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select income range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under_25k">Under $25,000</SelectItem>
                    <SelectItem value="25k_50k">$25,000 - $50,000</SelectItem>
                    <SelectItem value="50k_100k">$50,000 - $100,000</SelectItem>
                    <SelectItem value="100k_250k">$100,000 - $250,000</SelectItem>
                    <SelectItem value="250k_500k">$250,000 - $500,000</SelectItem>
                    <SelectItem value="over_500k">Over $500,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="sourceOfFunds">Source of Funds *</Label>
                <Select
                  value={formData.sourceOfFunds}
                  onValueChange={(value) => updateFormData("sourceOfFunds", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select source of funds" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="salary">Salary/Employment</SelectItem>
                    <SelectItem value="business">Business Income</SelectItem>
                    <SelectItem value="investments">Investment Returns</SelectItem>
                    <SelectItem value="inheritance">Inheritance</SelectItem>
                    <SelectItem value="savings">Personal Savings</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {formData.sourceOfFunds === "other" && (
                <div className="md:col-span-2">
                  <Label htmlFor="sourceOfFundsDetails">Source of Funds Details</Label>
                  <Textarea
                    id="sourceOfFundsDetails"
                    value={formData.sourceOfFundsDetails}
                    onChange={(e) => updateFormData("sourceOfFundsDetails", e.target.value)}
                    placeholder="Please provide details about your source of funds"
                  />
                </div>
              )}
              <div>
                <Label htmlFor="investmentExperience">Investment Experience</Label>
                <Select
                  value={formData.investmentExperience}
                  onValueChange={(value) => updateFormData("investmentExperience", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select your experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                    <SelectItem value="intermediate">Intermediate (1-5 years)</SelectItem>
                    <SelectItem value="advanced">Advanced (5+ years)</SelectItem>
                    <SelectItem value="expert">Expert (10+ years)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="riskTolerance">Risk Tolerance</Label>
                <Select
                  value={formData.riskTolerance}
                  onValueChange={(value) => updateFormData("riskTolerance", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select your risk tolerance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low - Conservative</SelectItem>
                    <SelectItem value="medium">Medium - Moderate</SelectItem>
                    <SelectItem value="high">High - Aggressive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Document Upload</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="idDocument">Government-issued ID (Passport, Driver's License, etc.)</Label>
                <div className="mt-2">
                  <input
                    id="idDocument"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileChange("idDocument", e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("idDocument")?.click()}
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {documents.idDocument ? documents.idDocument.name : "Upload ID Document"}
                  </Button>
                </div>
              </div>
              <div>
                <Label htmlFor="proofOfAddress">Proof of Address (Utility Bill, Bank Statement, etc.)</Label>
                <div className="mt-2">
                  <input
                    id="proofOfAddress"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileChange("proofOfAddress", e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("proofOfAddress")?.click()}
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {documents.proofOfAddress ? documents.proofOfAddress.name : "Upload Proof of Address"}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Compliance & Declarations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <input
                  id="sanctionsCheck"
                  type="checkbox"
                  checked={formData.sanctionsCheck}
                  onChange={(e) => updateFormData("sanctionsCheck", e.target.checked)}
                  className="form-checkbox"
                />
                <Label htmlFor="sanctionsCheck">
                  I confirm that I am not subject to any sanctions or restrictions *
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  id="termsAccepted"
                  type="checkbox"
                  checked={formData.termsAccepted}
                  onChange={(e) => updateFormData("termsAccepted", e.target.checked)}
                  className="form-checkbox"
                />
                <Label htmlFor="termsAccepted">I accept the Terms and Conditions *</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  id="privacyPolicyAccepted"
                  type="checkbox"
                  checked={formData.privacyPolicyAccepted}
                  onChange={(e) => updateFormData("privacyPolicyAccepted", e.target.checked)}
                  className="form-checkbox"
                />
                <Label htmlFor="privacyPolicyAccepted">I accept the Privacy Policy *</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  id="marketingConsent"
                  type="checkbox"
                  checked={formData.marketingConsent}
                  onChange={(e) => updateFormData("marketingConsent", e.target.checked)}
                  className="form-checkbox"
                />
                <Label htmlFor="marketingConsent">I consent to receiving marketing communications (optional)</Label>
              </div>
            </div>
          </div>

          {/* Navigation for other steps */}
          {currentStep !== "compliance" && (
            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  const steps = ["personal", "identity", "address", "financial", "compliance"]
                  const currentIndex = steps.indexOf(currentStep)
                  if (currentIndex > 0) {
                    setCurrentStep(steps[currentIndex - 1])
                  }
                }}
                disabled={currentStep === "personal"}
              >
                Previous
              </Button>

              <Button
                onClick={() => {
                  const steps = ["personal", "identity", "address", "financial", "compliance"]
                  const currentIndex = steps.indexOf(currentStep)
                  if (currentIndex < steps.length - 1) {
                    setCurrentStep(steps[currentIndex + 1])
                  }
                }}
                disabled={!validateStep(currentStep)}
              >
                Next
              </Button>
            </div>
          )}

          {currentStep === "compliance" && (
            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  const steps = ["personal", "identity", "address", "financial", "compliance"]
                  const currentIndex = steps.indexOf(currentStep)
                  if (currentIndex > 0) {
                    setCurrentStep(steps[currentIndex - 1])
                  }
                }}
                disabled={currentStep === "personal"}
              >
                Previous
              </Button>

              <Button
                type="submit"
                disabled={isSubmitting || !validateStep("compliance")}
                className="bg-gradient-to-r from-blue-600 to-blue-700"
              >
                {isSubmitting ? "Submitting..." : "Submit KYC Application"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </form>
  )
}

export default KYCForm
