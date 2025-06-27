"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Upload } from "lucide-react"
import { countries } from "@/lib/countries"

interface KYCFormProps {
  user: { id: string; email: string; name: string }
  onKYCSubmitted: () => void
}

export function KYCForm({ user, onKYCSubmitted }: KYCFormProps) {
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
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
    employmentStatus: "",
    occupation: "",
    annualIncome: "",
    sourceOfFunds: "",
    investmentExperience: "",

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

  const submitKYC = async () => {
    try {
      setLoading(true)

      // Upload documents
      const documentUrls: { [key: string]: string } = {}

      if (formData.idDocument) {
        documentUrls.idDocument = await uploadFile(formData.idDocument)
      }

      if (formData.proofOfAddress) {
        documentUrls.proofOfAddress = await uploadFile(formData.proofOfAddress)
      }

      if (formData.additionalDocuments) {
        documentUrls.additionalDocuments = await uploadFile(formData.additionalDocuments)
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
            employmentStatus: formData.employmentStatus,
            occupation: formData.occupation,
            annualIncome: formData.annualIncome,
            sourceOfFunds: formData.sourceOfFunds,
            investmentExperience: formData.investmentExperience,
          },
          documents: documentUrls,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to submit KYC")
      }

      toast({
        title: "KYC Submitted Successfully",
        description: "Your KYC application has been submitted for review",
      })

      onKYCSubmitted()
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

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-white">
                    First Name
                  </Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-white">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="dateOfBirth" className="text-white">
                  Date of Birth
                </Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  required
                />
              </div>

              <div>
                <Label htmlFor="nationality" className="text-white">
                  Nationality
                </Label>
                <Select onValueChange={(value) => handleInputChange("nationality", value)}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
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
                <Label htmlFor="phoneNumber" className="text-white">
                  Phone Number
                </Label>
                <Input
                  id="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  required
                />
              </div>
            </CardContent>
          </Card>
        )

      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">Address Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="streetAddress" className="text-white">
                  Street Address
                </Label>
                <Input
                  id="streetAddress"
                  value={formData.streetAddress}
                  onChange={(e) => handleInputChange("streetAddress", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city" className="text-white">
                    City
                  </Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="state" className="text-white">
                    State/Province
                  </Label>
                  <Input
                    id="state"
                    value={formData.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="postalCode" className="text-white">
                    Postal Code
                  </Label>
                  <Input
                    id="postalCode"
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="country" className="text-white">
                    Country
                  </Label>
                  <Select onValueChange={(value) => handleInputChange("country", value)}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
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
            </CardContent>
          </Card>
        )

      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">Financial Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="employmentStatus" className="text-white">
                  Employment Status
                </Label>
                <Select onValueChange={(value) => handleInputChange("employmentStatus", value)}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Select employment status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employed">Employed</SelectItem>
                    <SelectItem value="self-employed">Self-Employed</SelectItem>
                    <SelectItem value="unemployed">Unemployed</SelectItem>
                    <SelectItem value="retired">Retired</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="occupation" className="text-white">
                  Occupation
                </Label>
                <Input
                  id="occupation"
                  value={formData.occupation}
                  onChange={(e) => handleInputChange("occupation", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  required
                />
              </div>

              <div>
                <Label htmlFor="annualIncome" className="text-white">
                  Annual Income
                </Label>
                <Select onValueChange={(value) => handleInputChange("annualIncome", value)}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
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

              <div>
                <Label htmlFor="sourceOfFunds" className="text-white">
                  Source of Funds
                </Label>
                <Textarea
                  id="sourceOfFunds"
                  value={formData.sourceOfFunds}
                  onChange={(e) => handleInputChange("sourceOfFunds", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Describe the source of your investment funds"
                  required
                />
              </div>

              <div>
                <Label htmlFor="investmentExperience" className="text-white">
                  Investment Experience
                </Label>
                <Select onValueChange={(value) => handleInputChange("investmentExperience", value)}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Select experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                    <SelectItem value="intermediate">Intermediate (1-5 years)</SelectItem>
                    <SelectItem value="experienced">Experienced (5+ years)</SelectItem>
                    <SelectItem value="professional">Professional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        )

      case 4:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">Document Upload</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-white">Government-issued ID (Required)</Label>
                <div className="mt-2 border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileChange("idDocument", e.target.files?.[0] || null)}
                    className="hidden"
                    id="idDocument"
                  />
                  <label htmlFor="idDocument" className="cursor-pointer">
                    <span className="text-slate-300">
                      {formData.idDocument ? formData.idDocument.name : "Click to upload ID document"}
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <Label className="text-white">Proof of Address (Required)</Label>
                <div className="mt-2 border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileChange("proofOfAddress", e.target.files?.[0] || null)}
                    className="hidden"
                    id="proofOfAddress"
                  />
                  <label htmlFor="proofOfAddress" className="cursor-pointer">
                    <span className="text-slate-300">
                      {formData.proofOfAddress ? formData.proofOfAddress.name : "Click to upload proof of address"}
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <Label className="text-white">Additional Documents (Optional)</Label>
                <div className="mt-2 border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileChange("additionalDocuments", e.target.files?.[0] || null)}
                    className="hidden"
                    id="additionalDocuments"
                  />
                  <label htmlFor="additionalDocuments" className="cursor-pointer">
                    <span className="text-slate-300">
                      {formData.additionalDocuments
                        ? formData.additionalDocuments.name
                        : "Click to upload additional documents"}
                    </span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step <= currentStep ? "bg-blue-600 text-white" : "bg-slate-600 text-slate-300"
              }`}
            >
              {step}
            </div>
            {step < 4 && <div className={`w-16 h-1 mx-2 ${step < currentStep ? "bg-blue-600" : "bg-slate-600"}`} />}
          </div>
        ))}
      </div>

      {/* Step Content */}
      {renderStep()}

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 1}
          className="border-slate-600 text-white hover:bg-slate-700 bg-transparent"
        >
          Previous
        </Button>

        {currentStep < 4 ? (
          <Button onClick={nextStep} className="bg-blue-600 hover:bg-blue-700 text-white">
            Next
          </Button>
        ) : (
          <Button
            onClick={submitKYC}
            disabled={loading || !formData.idDocument || !formData.proofOfAddress}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            {loading ? "Submitting..." : "Submit KYC"}
          </Button>
        )}
      </div>
    </div>
  )
}

export default KYCForm
