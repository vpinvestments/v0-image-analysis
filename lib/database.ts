// Simple in-memory database for demonstration
export type User = {
  id: string
  email: string
  name: string
  password: string
  investmentExperience: "beginner" | "intermediate" | "advanced"
  riskTolerance: "low" | "medium" | "high"
  createdAt: Date
  kycStatus?: "not_started" | "pending" | "approved" | "rejected"
  kycData?: KYCData
}

export type KYCData = {
  // Personal Information
  firstName: string
  lastName: string
  dateOfBirth: string
  nationality: string
  countryOfResidence: string

  // Identity Document
  documentType: "passport" | "national_id" | "driving_license"
  documentNumber: string
  documentIssueDate: string
  documentExpiryDate: string
  documentIssuingCountry: string

  // Address Information
  streetAddress: string
  city: string
  postalCode: string
  country: string
  addressProofType: "utility_bill" | "bank_statement" | "tax_document" | "rental_agreement"
  addressProofFile?: string // File path/URL for uploaded document

  // Financial Information
  employmentStatus: "employed" | "self_employed" | "unemployed" | "retired" | "student"
  occupation: string
  employer?: string
  annualIncome: string
  sourceOfFunds: "salary" | "business_income" | "investments" | "inheritance" | "savings" | "other"
  sourceOfFundsDetails?: string

  // Investment Information
  investmentPurpose: "long_term_growth" | "short_term_trading" | "retirement" | "speculation" | "diversification"
  expectedInvestmentAmount: string

  // PEP (Politically Exposed Person) Check
  isPEP: boolean
  pepDetails?: string

  // Beneficial Ownership (for entities)
  isBeneficialOwner: boolean
  beneficialOwnerDetails?: string

  // Compliance
  sanctionsCheck: boolean
  termsAccepted: boolean
  privacyPolicyAccepted: boolean
  marketingConsent: boolean

  submittedAt: Date
  reviewedAt?: Date
  reviewedBy?: string
  rejectionReason?: string
}

// File storage type
export type UploadedFile = {
  id: string
  userId: string
  filename: string
  originalName: string
  mimeType: string
  size: number
  uploadedAt: Date
  fileData: string // Base64 encoded file data for demo purposes
}

class Database {
  private users: User[] = []
  private files: UploadedFile[] = []

  async createUser(user: Omit<User, "id" | "createdAt">): Promise<User> {
    const newUser = {
      ...user,
      id: Math.random().toString(36).substring(2, 15),
      createdAt: new Date(),
      kycStatus: "not_started" as const,
    }
    this.users.push(newUser)
    return newUser
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) || null
  }

  async getUserById(id: string): Promise<User | null> {
    return this.users.find((user) => user.id === id) || null
  }

  async updateUserKYC(userId: string, kycData: KYCData): Promise<User | null> {
    const userIndex = this.users.findIndex((user) => user.id === userId)
    if (userIndex === -1) return null

    this.users[userIndex] = {
      ...this.users[userIndex],
      kycData,
      kycStatus: "pending",
    }

    console.log("KYC data updated for user:", userId)
    return this.users[userIndex]
  }

  // File storage methods
  async storeFile(file: Omit<UploadedFile, "id" | "uploadedAt">): Promise<UploadedFile> {
    const newFile = {
      ...file,
      id: Math.random().toString(36).substring(2, 15),
      uploadedAt: new Date(),
    }
    this.files.push(newFile)
    console.log("File stored:", newFile.filename)
    return newFile
  }

  async getFileById(id: string): Promise<UploadedFile | null> {
    return this.files.find((file) => file.id === id) || null
  }

  getAllUsers() {
    return this.users.map((user) => ({ email: user.email, id: user.id, kycStatus: user.kycStatus }))
  }
}

export const db = new Database()
