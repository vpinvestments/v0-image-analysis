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
  isAdmin?: boolean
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
  addressProofFile?: string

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

export type UploadedFile = {
  id: string
  userId: string
  filename: string
  originalName: string
  mimeType: string
  size: number
  uploadedAt: Date
  fileData: string
}

export type AdminPage = {
  id: string
  title: string
  slug: string
  content: string
  metaDescription?: string
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
  createdBy: string
}

export type AdminNewsArticle = {
  id: string
  title: string
  slug: string
  content: string
  summary: string
  imageUrl?: string
  category: string
  tags: string[]
  isPublished: boolean
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
  createdBy: string
  author: string
}

class Database {
  private users: User[] = []
  private files: UploadedFile[] = []
  private pages: AdminPage[] = []
  private newsArticles: AdminNewsArticle[] = []

  constructor() {
    // Create default admin user
    this.users.push({
      id: "admin-1",
      email: "admin@vpinvestments.com",
      name: "Administrator",
      password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
      investmentExperience: "advanced",
      riskTolerance: "high",
      createdAt: new Date(),
      isAdmin: true,
    })
  }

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

  async updateKYCStatus(
    userId: string,
    status: "approved" | "rejected",
    reviewedBy: string,
    rejectionReason?: string,
  ): Promise<User | null> {
    const userIndex = this.users.findIndex((user) => user.id === userId)
    if (userIndex === -1) return null

    if (this.users[userIndex].kycData) {
      this.users[userIndex].kycData.reviewedAt = new Date()
      this.users[userIndex].kycData.reviewedBy = reviewedBy
      if (rejectionReason) {
        this.users[userIndex].kycData.rejectionReason = rejectionReason
      }
    }

    this.users[userIndex].kycStatus = status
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

  // Page management methods
  async createPage(page: Omit<AdminPage, "id" | "createdAt" | "updatedAt">): Promise<AdminPage> {
    const newPage = {
      ...page,
      id: Math.random().toString(36).substring(2, 15),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.pages.push(newPage)
    return newPage
  }

  async updatePage(id: string, updates: Partial<AdminPage>): Promise<AdminPage | null> {
    const pageIndex = this.pages.findIndex((page) => page.id === id)
    if (pageIndex === -1) return null

    this.pages[pageIndex] = {
      ...this.pages[pageIndex],
      ...updates,
      updatedAt: new Date(),
    }
    return this.pages[pageIndex]
  }

  async deletePage(id: string): Promise<boolean> {
    const pageIndex = this.pages.findIndex((page) => page.id === id)
    if (pageIndex === -1) return false

    this.pages.splice(pageIndex, 1)
    return true
  }

  async getPageBySlug(slug: string): Promise<AdminPage | null> {
    return this.pages.find((page) => page.slug === slug && page.isPublished) || null
  }

  async getAllPages(): Promise<AdminPage[]> {
    return this.pages
  }

  // News article management methods
  async createNewsArticle(
    article: Omit<AdminNewsArticle, "id" | "createdAt" | "updatedAt">,
  ): Promise<AdminNewsArticle> {
    const newArticle = {
      ...article,
      id: Math.random().toString(36).substring(2, 15),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.newsArticles.push(newArticle)
    return newArticle
  }

  async updateNewsArticle(id: string, updates: Partial<AdminNewsArticle>): Promise<AdminNewsArticle | null> {
    const articleIndex = this.newsArticles.findIndex((article) => article.id === id)
    if (articleIndex === -1) return null

    this.newsArticles[articleIndex] = {
      ...this.newsArticles[articleIndex],
      ...updates,
      updatedAt: new Date(),
    }
    return this.newsArticles[articleIndex]
  }

  async deleteNewsArticle(id: string): Promise<boolean> {
    const articleIndex = this.newsArticles.findIndex((article) => article.id === id)
    if (articleIndex === -1) return false

    this.newsArticles.splice(articleIndex, 1)
    return true
  }

  async getAllNewsArticles(): Promise<AdminNewsArticle[]> {
    return this.newsArticles
  }

  async getPublishedNewsArticles(): Promise<AdminNewsArticle[]> {
    return this.newsArticles.filter((article) => article.isPublished)
  }

  getAllUsers() {
    return this.users.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      kycStatus: user.kycStatus,
      createdAt: user.createdAt,
      isAdmin: user.isAdmin || false,
    }))
  }

  getAllUsersWithKYC() {
    return this.users.filter((user) => !user.isAdmin)
  }
}

export const db = new Database()
