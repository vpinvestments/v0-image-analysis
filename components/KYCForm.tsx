"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  FileText,
  Camera,
  Shield,
  User,
  MapPin,
  Briefcase,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface KYCFormProps {
  user: {
    id: string
    email: string
    name?: string
    kycStatus?: "not_started" | "pending" | "approved" | "rejected"
  }
}

interface KYCData {
  personalInfo: {
    firstName: string
    lastName: string
    dateOfBirth: string
    nationality: string
    phoneNumber: string
  }
  address: {
    street: string
    city: string
    state: string
    postalCode: string
    country: string
  }
  employment: {
    status: string
    employer: string
    position: string
    annualIncome: string
  }
  documents: {
    idDocument: File | null
    proofOfAddress: File | null
    selfie: File | null
  }
}

export function KYCForm({ user }: KYCFormProps) {
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [kycData, setKycData] = useState<KYCData>({
    personalInfo: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      nationality: "",
      phoneNumber: "",
    },
    address: {
      street: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
    },
    employment: {
      status: "",
      employer: "",
      position: "",
      annualIncome: "",
    },
    documents: {
      idDocument: null,
      proofOfAddress: null,
      selfie: null,
    },
  })

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-8 w-8 text-green-400" />
      case "pending":
        return <Clock className="h-8 w-8 text-yellow-400" />
      case "rejected":
        return <AlertTriangle className="h-8 w-8 text-red-400" />
      default:
        return <Shield className="h-8 w-8 text-blue-400" />
    }
  }

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "approved":
        return "from-green-500 to-emerald-600"
      case "pending":
        return "from-yellow-500 to-orange-600"
      case "rejected":
        return "from-red-500 to-pink-600"
      default:
        return "from-blue-500 to-purple-600"
    }
  }

  const getStatusText = (status?: string) => {
    switch (status) {
      case "approved":
        return "Verification Complete"
      case "pending":
        return "Under Review"
      case "rejected":
        return "Verification Rejected"
      default:
        return "Start Verification"
    }
  }

  const handleFileUpload = (field: keyof KYCData["documents"], file: File) => {
    setKycData((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [field]: file,
      },
    }))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "KYC Submitted Successfully",
        description: "Your verification documents have been submitted for review.",
      })

      // Reset form or redirect
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your KYC documents. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  // If already approved, show success state
  if (user.kycStatus === "approved") {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg mb-6">
          <CheckCircle className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Verification Complete!</h3>
        <p className="text-slate-300 mb-6">Your account is fully verified and ready to use all platform features.</p>
        <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 px-6 py-2">
          <CheckCircle className="h-4 w-4 mr-2" />
          KYC Approved
        </Badge>
      </div>
    )
  }

  // If pending, show pending state
  if (user.kycStatus === "pending") {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center shadow-lg mb-6">
          <Clock className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Under Review</h3>
        <p className="text-slate-300 mb-6">
          Your KYC documents are being reviewed. This typically takes 1-3 business days.
        </p>
        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white border-0 px-6 py-2">
          <Clock className="h-4 w-4 mr-2" />
          Review in Progress
        </Badge>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
          {getStatusIcon(user.kycStatus)}
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-2">{getStatusText(user.kycStatus)}</h3>
          <p className="text-slate-400">Complete the verification process to unlock all features</p>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-300">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-white">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Step Content */}
      <Card className="glass-card border-white/10">
        <CardContent className="p-6">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <User className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-white">Personal Information</h4>
                <p className="text-slate-400">Please provide your basic personal details</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-slate-300">
                    First Name
                  </Label>
                  <Input
                    id="firstName"
                    value={kycData.personalInfo.firstName}
                    onChange={(e) =>
                      setKycData((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, firstName: e.target.value },
                      }))
                    }
                    className="glass-input border-white/20 text-white placeholder:text-slate-400"
                    placeholder="Enter your first name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-slate-300">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    value={kycData.personalInfo.lastName}
                    onChange={(e) =>
                      setKycData((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, lastName: e.target.value },
                      }))
                    }
                    className="glass-input border-white/20 text-white placeholder:text-slate-400"
                    placeholder="Enter your last name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth" className="text-slate-300">
                    Date of Birth
                  </Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={kycData.personalInfo.dateOfBirth}
                    onChange={(e) =>
                      setKycData((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, dateOfBirth: e.target.value },
                      }))
                    }
                    className="glass-input border-white/20 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nationality" className="text-slate-300">
                    Nationality
                  </Label>
                  <Select
                    value={kycData.personalInfo.nationality}
                    onValueChange={(value) =>
                      setKycData((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, nationality: value },
                      }))
                    }
                  >
                    <SelectTrigger className="glass-input border-white/20 text-white">
                      <SelectValue placeholder="Select nationality" />
                    </SelectTrigger>
                    <SelectContent className="glass-dropdown">
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                      <SelectItem value="au">Australia</SelectItem>
                      <SelectItem value="de">Germany</SelectItem>
                      <SelectItem value="fr">France</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="phoneNumber" className="text-slate-300">
                    Phone Number
                  </Label>
                  <Input
                    id="phoneNumber"
                    value={kycData.personalInfo.phoneNumber}
                    onChange={(e) =>
                      setKycData((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, phoneNumber: e.target.value },
                      }))
                    }
                    className="glass-input border-white/20 text-white placeholder:text-slate-400"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <MapPin className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-white">Address Information</h4>
                <p className="text-slate-400">Please provide your current residential address</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="street" className="text-slate-300">
                    Street Address
                  </Label>
                  <Input
                    id="street"
                    value={kycData.address.street}
                    onChange={(e) =>
                      setKycData((prev) => ({
                        ...prev,
                        address: { ...prev.address, street: e.target.value },
                      }))
                    }
                    className="glass-input border-white/20 text-white placeholder:text-slate-400"
                    placeholder="123 Main Street"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city" className="text-slate-300">
                      City
                    </Label>
                    <Input
                      id="city"
                      value={kycData.address.city}
                      onChange={(e) =>
                        setKycData((prev) => ({
                          ...prev,
                          address: { ...prev.address, city: e.target.value },
                        }))
                      }
                      className="glass-input border-white/20 text-white placeholder:text-slate-400"
                      placeholder="New York"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state" className="text-slate-300">
                      State/Province
                    </Label>
                    <Input
                      id="state"
                      value={kycData.address.state}
                      onChange={(e) =>
                        setKycData((prev) => ({
                          ...prev,
                          address: { ...prev.address, state: e.target.value },
                        }))
                      }
                      className="glass-input border-white/20 text-white placeholder:text-slate-400"
                      placeholder="NY"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postalCode" className="text-slate-300">
                      Postal Code
                    </Label>
                    <Input
                      id="postalCode"
                      value={kycData.address.postalCode}
                      onChange={(e) =>
                        setKycData((prev) => ({
                          ...prev,
                          address: { ...prev.address, postalCode: e.target.value },
                        }))
                      }
                      className="glass-input border-white/20 text-white placeholder:text-slate-400"
                      placeholder="10001"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country" className="text-slate-300">
                      Country
                    </Label>
                    <Select
                      value={kycData.address.country}
                      onValueChange={(value) =>
                        setKycData((prev) => ({
                          ...prev,
                          address: { ...prev.address, country: value },
                        }))
                      }
                    >
                      <SelectTrigger className="glass-input border-white/20 text-white">
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent className="glass-dropdown">
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="ca">Canada</SelectItem>
                        <SelectItem value="au">Australia</SelectItem>
                        <SelectItem value="de">Germany</SelectItem>
                        <SelectItem value="fr">France</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <Briefcase className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-white">Employment Information</h4>
                <p className="text-slate-400">Please provide your employment and income details</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="employmentStatus" className="text-slate-300">
                    Employment Status
                  </Label>
                  <Select
                    value={kycData.employment.status}
                    onValueChange={(value) =>
                      setKycData((prev) => ({
                        ...prev,
                        employment: { ...prev.employment, status: value },
                      }))
                    }
                  >
                    <SelectTrigger className="glass-input border-white/20 text-white">
                      <SelectValue placeholder="Select employment status" />
                    </SelectTrigger>
                    <SelectContent className="glass-dropdown">
                      <SelectItem value="employed">Employed</SelectItem>
                      <SelectItem value="self-employed">Self-Employed</SelectItem>
                      <SelectItem value="unemployed">Unemployed</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="retired">Retired</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="employer" className="text-slate-300">
                      Employer
                    </Label>
                    <Input
                      id="employer"
                      value={kycData.employment.employer}
                      onChange={(e) =>
                        setKycData((prev) => ({
                          ...prev,
                          employment: { ...prev.employment, employer: e.target.value },
                        }))
                      }
                      className="glass-input border-white/20 text-white placeholder:text-slate-400"
                      placeholder="Company name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="position" className="text-slate-300">
                      Position
                    </Label>
                    <Input
                      id="position"
                      value={kycData.employment.position}
                      onChange={(e) =>
                        setKycData((prev) => ({
                          ...prev,
                          employment: { ...prev.employment, position: e.target.value },
                        }))
                      }
                      className="glass-input border-white/20 text-white placeholder:text-slate-400"
                      placeholder="Job title"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="annualIncome" className="text-slate-300">
                    Annual Income
                  </Label>
                  <Select
                    value={kycData.employment.annualIncome}
                    onValueChange={(value) =>
                      setKycData((prev) => ({
                        ...prev,
                        employment: { ...prev.employment, annualIncome: value },
                      }))
                    }
                  >
                    <SelectTrigger className="glass-input border-white/20 text-white">
                      <SelectValue placeholder="Select income range" />
                    </SelectTrigger>
                    <SelectContent className="glass-dropdown">
                      <SelectItem value="under-25k">Under $25,000</SelectItem>
                      <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                      <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                      <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
                      <SelectItem value="250k-500k">$250,000 - $500,000</SelectItem>
                      <SelectItem value="over-500k">Over $500,000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <FileText className="h-12 w-12 text-orange-400 mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-white">Document Upload</h4>
                <p className="text-slate-400">Please upload the required verification documents</p>
              </div>

              <div className="space-y-6">
                {/* ID Document */}
                <div className="space-y-3">
                  <Label className="text-slate-300">Government-issued ID</Label>
                  <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-white/40 transition-colors">
                    <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-300 mb-2">Upload your passport, driver's license, or national ID</p>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleFileUpload("idDocument", file)
                      }}
                      className="hidden"
                      id="id-upload"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById("id-upload")?.click()}
                      className="glass-button border-white/20 text-white"
                    >
                      Choose File
                    </Button>
                    {kycData.documents.idDocument && (
                      <p className="text-green-400 mt-2">✓ {kycData.documents.idDocument.name}</p>
                    )}
                  </div>
                </div>

                {/* Proof of Address */}
                <div className="space-y-3">
                  <Label className="text-slate-300">Proof of Address</Label>
                  <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-white/40 transition-colors">
                    <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-300 mb-2">Upload a utility bill, bank statement, or lease agreement</p>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleFileUpload("proofOfAddress", file)
                      }}
                      className="hidden"
                      id="address-upload"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById("address-upload")?.click()}
                      className="glass-button border-white/20 text-white"
                    >
                      Choose File
                    </Button>
                    {kycData.documents.proofOfAddress && (
                      <p className="text-green-400 mt-2">✓ {kycData.documents.proofOfAddress.name}</p>
                    )}
                  </div>
                </div>

                {/* Selfie */}
                <div className="space-y-3">
                  <Label className="text-slate-300">Selfie with ID</Label>
                  <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-white/40 transition-colors">
                    <Camera className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-300 mb-2">Take a selfie holding your ID document</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleFileUpload("selfie", file)
                      }}
                      className="hidden"
                      id="selfie-upload"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById("selfie-upload")?.click()}
                      className="glass-button border-white/20 text-white"
                    >
                      Choose File
                    </Button>
                    {kycData.documents.selfie && (
                      <p className="text-green-400 mt-2">✓ {kycData.documents.selfie.name}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 1}
          className="glass-button border-white/20 text-white disabled:opacity-50 bg-transparent"
        >
          Previous
        </Button>

        {currentStep < totalSteps ? (
          <Button
            onClick={nextStep}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
          >
            Next Step
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
          >
            {isSubmitting ? "Submitting..." : "Submit for Review"}
          </Button>
        )}
      </div>
    </div>
  )
}

export default KYCForm
