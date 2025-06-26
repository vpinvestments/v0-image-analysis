"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Upload } from "lucide-react"
import { countries } from "@/lib/countries"

interface KYCUser {
  id: string
  email: string
  name: string
  kyc_status: string
}

interface KYCFormProps {
  user: KYCUser
  onKYCSubmitted: () => void
}

export function KYCForm({ user, onKYCSubmitted }: KYCFormProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    nationality: "",
    phoneNumber: "",

    // Address Information
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",

    // Financial Information
    occupation: "",
    employer: "",
    annualIncome: "",
    sourceOfFunds: "",
    investmentExperience: "",

    // Additional Information
    politicallyExposed: "no",
    taxResident: "",
    taxId: "",

    // Documents
    idDocument: null as File | null,
    proofOfAddress: null as File | null,
    additionalDocuments: null as File | null,
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (field: string, file: File | null) => {
    setFormData((prev) => ({ ...prev, [field]: file }))
  }

  const uploadFile = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append("file", file)

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      throw new Error("Failed to upload file")
    }

    const data = await response.json()
    return data.url
  }

  const handleSubmit = async () => {
    try {
      setLoading(true)

      // Upload documents
      const documents: any = {}

      if (formData.idDocument) {
        documents.idDocument = await uploadFile(formData.idDocument)
      }

      if (formData.proofOfAddress) {
        documents.proofOfAddress = await uploadFile(formData.proofOfAddress)
      }

      if (formData.additionalDocuments) {
        documents.additionalDocuments = await uploadFile(formData.additionalDocuments)
      }

      // Submit KYC data
      const response = await fetch("/api/kyc/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          personalInfo: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            dateOfBirth: formData.dateOfBirth,
            nationality: formData.nationality,
            phoneNumber: formData.phoneNumber,
          },
          addressInfo: {
            streetAddress: formData.streetAddress,
            city: formData.city,
            state: formData.state,
            postalCode: formData.postalCode,
            country: formData.country,
          },
          financialInfo: {
            occupation: formData.occupation,
            employer: formData.employer,
            annualIncome: formData.annualIncome,
            sourceOfFunds: formData.sourceOfFunds,
            investmentExperience: formData.investmentExperience,
          },
          additionalInfo: {
            politicallyExposed: formData.politicallyExposed,
            taxResident: formData.taxResident,
            taxId: formData.taxId,
          },
          documents,
        }),
      })

      if (response.ok) {
        toast({
          title: "KYC Submitted Successfully",
          description: "Your KYC application has been submitted for review",
        })
        onKYCSubmitted()
      } else {
        throw new Error("Failed to submit KYC")
      }
    } catch (error) {
      console.error("KYC submission error:", error)
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your KYC application",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4))
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1))

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3, 4].map((stepNumber) => (
            <div
              key={stepNumber}
              className={`flex items-center justify-center w-10 h-10 rounded-full ${
                step >= stepNumber ? "bg-blue-600 text-white" : "bg-slate-600 text-slate-300"
              }`}
            >
              {stepNumber}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm text-slate-400">
          <span>Personal Info</span>
          <span>Address</span>
          <span>Financial</span>
          <span>Documents</span>
        </div>
      </div>

      {/* Step 1: Personal Information */}
      {step === 1 && (
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              {/* User Icon Placeholder */}
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName" className="text-slate-300">
                  First Name
                </Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName" className="text-slate-300">
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="dateOfBirth" className="text-slate-300">
                Date of Birth
              </Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                className="bg-slate-900/50 border-slate-600 text-white"
                required
              />
            </div>

            <div>
              <Label htmlFor="nationality" className="text-slate-300">
                Nationality
              </Label>
              <Select onValueChange={(value) => handleInputChange("nationality", value)}>
                <SelectTrigger className="bg-slate-900/50 border-slate-600 text-white">
                  <SelectValue placeholder="Select nationality" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.code} value={country.name}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="phoneNumber" className="text-slate-300">
                Phone Number
              </Label>
              <Input
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                className="bg-slate-900/50 border-slate-600 text-white"
                placeholder="+1 (555) 123-4567"
                required
              />
            </div>

            <Button onClick={nextStep} className="w-full bg-blue-600 hover:bg-blue-700">
              Next Step
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Address Information */}
      {step === 2 && (
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              {/* MapPin Icon Placeholder */}
              Address Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="streetAddress" className="text-slate-300">
                Street Address
              </Label>
              <Input
                id="streetAddress"
                value={formData.streetAddress}
                onChange={(e) => handleInputChange("streetAddress", e.target.value)}
                className="bg-slate-900/50 border-slate-600 text-white"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city" className="text-slate-300">
                  City
                </Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                  required
                />
              </div>
              <div>
                <Label htmlFor="state" className="text-slate-300">
                  State/Province
                </Label>
                <Input
                  id="state"
                  value={formData.state}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="postalCode" className="text-slate-300">
                  Postal Code
                </Label>
                <Input
                  id="postalCode"
                  value={formData.postalCode}
                  onChange={(e) => handleInputChange("postalCode", e.target.value)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                  required
                />
              </div>
              <div>
                <Label htmlFor="country" className="text-slate-300">
                  Country
                </Label>
                <Select onValueChange={(value) => handleInputChange("country", value)}>
                  <SelectTrigger className="bg-slate-900/50 border-slate-600 text-white">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.code} value={country.name}>
                        {country.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-4">
              <Button onClick={prevStep} variant="outline" className="flex-1 bg-transparent">
                Previous
              </Button>
              <Button onClick={nextStep} className="flex-1 bg-blue-600 hover:bg-blue-700">
                Next Step
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Financial Information */}
      {step === 3 && (
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              {/* DollarSign Icon Placeholder */}
              Financial Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="occupation" className="text-slate-300">
                Occupation
              </Label>
              <Input
                id="occupation"
                value={formData.occupation}
                onChange={(e) => handleInputChange("occupation", e.target.value)}
                className="bg-slate-900/50 border-slate-600 text-white"
                required
              />
            </div>

            <div>
              <Label htmlFor="employer" className="text-slate-300">
                Employer
              </Label>
              <Input
                id="employer"
                value={formData.employer}
                onChange={(e) => handleInputChange("employer", e.target.value)}
                className="bg-slate-900/50 border-slate-600 text-white"
                required
              />
            </div>

            <div>
              <Label htmlFor="annualIncome" className="text-slate-300">
                Annual Income
              </Label>
              <Select onValueChange={(value) => handleInputChange("annualIncome", value)}>
                <SelectTrigger className="bg-slate-900/50 border-slate-600 text-white">
                  <SelectValue placeholder="Select income range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-25k">Under $25,000</SelectItem>
                  <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                  <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                  <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
                  <SelectItem value="250k-500k">$250,000 - $500,000</SelectItem>
                  <SelectItem value="over-500k">Over $500,000</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="sourceOfFunds" className="text-slate-300">
                Source of Funds
              </Label>
              <Select onValueChange={(value) => handleInputChange("sourceOfFunds", value)}>
                <SelectTrigger className="bg-slate-900/50 border-slate-600 text-white">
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

            <div>
              <Label htmlFor="investmentExperience" className="text-slate-300">
                Investment Experience
              </Label>
              <Select onValueChange={(value) => handleInputChange("investmentExperience", value)}>
                <SelectTrigger className="bg-slate-900/50 border-slate-600 text-white">
                  <SelectValue placeholder="Select experience level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                  <SelectItem value="intermediate">Intermediate (1-5 years)</SelectItem>
                  <SelectItem value="experienced">Experienced (5+ years)</SelectItem>
                  <SelectItem value="professional">Professional Trader</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-4">
              <Button onClick={prevStep} variant="outline" className="flex-1 bg-transparent">
                Previous
              </Button>
              <Button onClick={nextStep} className="flex-1 bg-blue-600 hover:bg-blue-700">
                Next Step
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Documents */}
      {step === 4 && (
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              {/* FileText Icon Placeholder */}
              Document Upload
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="text-slate-300">Government-issued ID</Label>
              <p className="text-sm text-slate-400 mb-2">
                Upload a clear photo of your passport, driver's license, or national ID
              </p>
              <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <Input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileChange("idDocument", e.target.files?.[0] || null)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                />
                {formData.idDocument && <p className="text-green-400 text-sm mt-2">✓ {formData.idDocument.name}</p>}
              </div>
            </div>

            <div>
              <Label className="text-slate-300">Proof of Address</Label>
              <p className="text-sm text-slate-400 mb-2">
                Upload a utility bill, bank statement, or lease agreement (not older than 3 months)
              </p>
              <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <Input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileChange("proofOfAddress", e.target.files?.[0] || null)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                />
                {formData.proofOfAddress && (
                  <p className="text-green-400 text-sm mt-2">✓ {formData.proofOfAddress.name}</p>
                )}
              </div>
            </div>

            <div>
              <Label className="text-slate-300">Additional Documents (Optional)</Label>
              <p className="text-sm text-slate-400 mb-2">Any additional supporting documents</p>
              <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <Input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileChange("additionalDocuments", e.target.files?.[0] || null)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                />
                {formData.additionalDocuments && (
                  <p className="text-green-400 text-sm mt-2">✓ {formData.additionalDocuments.name}</p>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <Button onClick={prevStep} variant="outline" className="flex-1 bg-transparent">
                Previous
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={loading || !formData.idDocument || !formData.proofOfAddress}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {loading ? "Submitting..." : "Submit KYC Application"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default KYCForm
