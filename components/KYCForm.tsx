"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle, FileText, Shield, User, Wallet, Upload } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { countries } from "@/lib/countries"

interface KYCFormProps {
  user: {
    id: string
    email: string
    name: string
    kycStatus?: "not_started" | "pending" | "approved" | "rejected"
    kycData?: any
  }
  onKYCSubmitted: () => void
}

function KYCForm({ user, onKYCSubmitted }: KYCFormProps) {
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
  })

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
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
          formData.countryOfResidence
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

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setSubmitError("")

    try {
      const token = localStorage.getItem("auth_token")
      if (!token) {
        throw new Error("No authentication token found")
      }

      const response = await fetch("/api/kyc/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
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
    switch (user.kycStatus) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            Approved
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <AlertCircle className="h-3 w-3 mr-1" />
            Pending Review
          </Badge>
        )
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertCircle className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        )
      case "not_started":
      default:
        return <Badge variant="outline">Not Started</Badge>
    }
  }

  // Remove the status display for "not_started" - go directly to the form
  if (user.kycStatus === "approved") {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                KYC Verification
              </CardTitle>
              <CardDescription>Your identity has been verified</CardDescription>
            </div>
            {getKYCStatusBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 text-green-600">
            <CheckCircle className="h-5 w-5" />
            <span>Your KYC verification is complete. You can now access all platform features.</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (user.kycStatus === "pending") {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                KYC Verification
              </CardTitle>
              <CardDescription>Your submission is under review</CardDescription>
            </div>
            {getKYCStatusBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 text-yellow-600">
            <AlertCircle className="h-5 w-5" />
            <span>Your KYC documents are being reviewed. This typically takes 1-3 business days.</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (user.kycStatus === "rejected") {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                KYC Verification
              </CardTitle>
              <CardDescription>Your submission was rejected</CardDescription>
            </div>
            {getKYCStatusBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 text-red-600">
            <AlertCircle className="h-5 w-5" />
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
            <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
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
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              KYC Verification
            </CardTitle>
            <CardDescription>Complete your identity verification to access all features</CardDescription>
          </div>
          {getKYCStatusBadge()}
        </div>
      </CardHeader>
      <CardContent>
        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            This form complies with AMLD 5 (Anti-Money Laundering Directive 5) requirements. All information is
            encrypted and stored securely.
          </AlertDescription>
        </Alert>

        <Tabs value={currentStep} onValueChange={setCurrentStep} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="personal" className="text-xs">
              <User className="h-3 w-3 mr-1" />
              Personal
            </TabsTrigger>
            <TabsTrigger value="identity" className="text-xs">
              <FileText className="h-3 w-3 mr-1" />
              Identity
            </TabsTrigger>
            <TabsTrigger value="address" className="text-xs">
              Address
            </TabsTrigger>
            <TabsTrigger value="financial" className="text-xs">
              <Wallet className="h-3 w-3 mr-1" />
              Financial
            </TabsTrigger>
            <TabsTrigger value="compliance" className="text-xs">
              <Shield className="h-3 w-3 mr-1" />
              Compliance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-4">
            <h3 className="text-lg font-medium">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => updateFormData("firstName", e.target.value)}
                  placeholder="Enter your first name"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => updateFormData("lastName", e.target.value)}
                  placeholder="Enter your last name"
                />
              </div>
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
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
            </div>
          </TabsContent>

          <TabsContent value="identity" className="space-y-4">
            <h3 className="text-lg font-medium">Identity Document</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="documentType">Document Type *</Label>
                <Select value={formData.documentType} onValueChange={(value) => updateFormData("documentType", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select document type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="passport">Passport</SelectItem>
                    <SelectItem value="national_id">National ID Card</SelectItem>
                    <SelectItem value="driving_license">Driving License</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="documentNumber">Document Number *</Label>
                <Input
                  id="documentNumber"
                  value={formData.documentNumber}
                  onChange={(e) => updateFormData("documentNumber", e.target.value)}
                  placeholder="Enter document number"
                />
              </div>
              <div>
                <Label htmlFor="documentIssueDate">Issue Date *</Label>
                <Input
                  id="documentIssueDate"
                  type="date"
                  value={formData.documentIssueDate}
                  onChange={(e) => updateFormData("documentIssueDate", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="documentExpiryDate">Expiry Date *</Label>
                <Input
                  id="documentExpiryDate"
                  type="date"
                  value={formData.documentExpiryDate}
                  onChange={(e) => updateFormData("documentExpiryDate", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="documentIssuingCountry">Issuing Country *</Label>
                <Select
                  value={formData.documentIssuingCountry}
                  onValueChange={(value) => updateFormData("documentIssuingCountry", value)}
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
          </TabsContent>

          <TabsContent value="address" className="space-y-4">
            <h3 className="text-lg font-medium">Address Information</h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="streetAddress">Street Address *</Label>
                <Input
                  id="streetAddress"
                  value={formData.streetAddress}
                  onChange={(e) => updateFormData("streetAddress", e.target.value)}
                  placeholder="Enter your street address"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateFormData("city", e.target.value)}
                    placeholder="Enter city"
                  />
                </div>
                <div>
                  <Label htmlFor="postalCode">Postal Code *</Label>
                  <Input
                    id="postalCode"
                    value={formData.postalCode}
                    onChange={(e) => updateFormData("postalCode", e.target.value)}
                    placeholder="Enter postal code"
                  />
                </div>
                <div>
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
              <div>
                <Label htmlFor="addressProofType">Address Proof Type *</Label>
                <Select
                  value={formData.addressProofType}
                  onValueChange={(value) => updateFormData("addressProofType", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select proof type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="utility_bill">Utility Bill</SelectItem>
                    <SelectItem value="bank_statement">Bank Statement</SelectItem>
                    <SelectItem value="tax_document">Tax Document</SelectItem>
                    <SelectItem value="rental_agreement">Rental Agreement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="addressProofUpload">Upload Address Proof Document *</Label>
                <div className="mt-2">
                  <div className="flex items-center justify-center w-full">
                    <label
                      htmlFor="addressProofUpload"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-4 text-gray-500" />
                        <p className="mb-2 text-sm text-gray-500">
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">PDF, DOC, DOCX, JPG, PNG, GIF (MAX. 5MB)</p>
                      </div>
                      <input
                        id="addressProofUpload"
                        type="file"
                        className="hidden"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            handleFileUpload(file, "addressProof")
                          }
                        }}
                      />
                    </label>
                  </div>
                  {uploadingFiles.addressProof && (
                    <div className="flex items-center mt-2 text-blue-600">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                      <span className="text-sm">Uploading...</span>
                    </div>
                  )}
                  {uploadedFiles.addressProof && (
                    <div className="flex items-center mt-2 text-green-600">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      <span className="text-sm">✓ {uploadedFiles.addressProof.originalName} uploaded successfully</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="financial" className="space-y-4">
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
                    <SelectItem value="salary">Salary</SelectItem>
                    <SelectItem value="business_income">Business Income</SelectItem>
                    <SelectItem value="investments">Investments</SelectItem>
                    <SelectItem value="inheritance">Inheritance</SelectItem>
                    <SelectItem value="savings">Savings</SelectItem>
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
                <Label htmlFor="investmentPurpose">Investment Purpose</Label>
                <Select
                  value={formData.investmentPurpose}
                  onValueChange={(value) => updateFormData("investmentPurpose", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select investment purpose" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="long_term_growth">Long-term Growth</SelectItem>
                    <SelectItem value="short_term_trading">Short-term Trading</SelectItem>
                    <SelectItem value="retirement">Retirement</SelectItem>
                    <SelectItem value="speculation">Speculation</SelectItem>
                    <SelectItem value="diversification">Diversification</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="expectedInvestmentAmount">Expected Investment Amount</Label>
                <Select
                  value={formData.expectedInvestmentAmount}
                  onValueChange={(value) => updateFormData("expectedInvestmentAmount", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select amount range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under_1k">Under $1,000</SelectItem>
                    <SelectItem value="1k_5k">$1,000 - $5,000</SelectItem>
                    <SelectItem value="5k_25k">$5,000 - $25,000</SelectItem>
                    <SelectItem value="25k_100k">$25,000 - $100,000</SelectItem>
                    <SelectItem value="over_100k">Over $100,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <h4 className="font-medium">PEP (Politically Exposed Person) Declaration</h4>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isPEP"
                  checked={formData.isPEP}
                  onCheckedChange={(checked) => updateFormData("isPEP", checked)}
                />
                <Label htmlFor="isPEP">
                  I am a Politically Exposed Person (PEP) or have close associations with a PEP
                </Label>
              </div>
              {formData.isPEP && (
                <div>
                  <Label htmlFor="pepDetails">PEP Details</Label>
                  <Textarea
                    id="pepDetails"
                    value={formData.pepDetails}
                    onChange={(e) => updateFormData("pepDetails", e.target.value)}
                    placeholder="Please provide details about your PEP status"
                  />
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="compliance" className="space-y-4">
            <h3 className="text-lg font-medium">Compliance & Declarations</h3>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="sanctionsCheck"
                  checked={formData.sanctionsCheck}
                  onCheckedChange={(checked) => updateFormData("sanctionsCheck", checked)}
                />
                <Label htmlFor="sanctionsCheck">
                  I confirm that I am not subject to any sanctions or restrictions *
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="termsAccepted"
                  checked={formData.termsAccepted}
                  onCheckedChange={(checked) => updateFormData("termsAccepted", checked)}
                />
                <Label htmlFor="termsAccepted">I accept the Terms and Conditions *</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="privacyPolicyAccepted"
                  checked={formData.privacyPolicyAccepted}
                  onCheckedChange={(checked) => updateFormData("privacyPolicyAccepted", checked)}
                />
                <Label htmlFor="privacyPolicyAccepted">I accept the Privacy Policy *</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="marketingConsent"
                  checked={formData.marketingConsent}
                  onCheckedChange={(checked) => updateFormData("marketingConsent", checked)}
                />
                <Label htmlFor="marketingConsent">I consent to receiving marketing communications (optional)</Label>
              </div>
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                By submitting this form, you declare that all information provided is true and accurate. Providing false
                information may result in account suspension or legal action.
              </AlertDescription>
            </Alert>

            {submitError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{submitError}</AlertDescription>
              </Alert>
            )}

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
                onClick={handleSubmit}
                disabled={!validateStep("compliance") || isSubmitting}
                className="bg-gradient-to-r from-blue-600 to-blue-700"
              >
                {isSubmitting ? "Submitting..." : "Submit KYC Application"}
              </Button>
            </div>
          </TabsContent>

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
        </Tabs>
      </CardContent>
    </Card>
  )
}

// ────────────────────────────────────────────────────────────
// Exports
// Provide both a named and default export so consumers can do either:
//   import KYCForm from "…"           or
//   import { KYCForm } from "…"
// ────────────────────────────────────────────────────────────
export { KYCForm }
export default KYCForm
