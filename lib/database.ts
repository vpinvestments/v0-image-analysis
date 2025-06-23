// Simple in-memory database with localStorage persistence
export type User = {
  id: string
  email: string
  name: string
  password: string
  avatarUrl?: string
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
  private initialized = false

  constructor() {
    this.initializeDatabase()
  }

  private initializeDatabase() {
    // Initialize with default users
    this.users = [
      {
        id: "admin-1",
        email: "admin@vpinvestments.com",
        name: "Administrator",
        password: "password",
        investmentExperience: "advanced",
        riskTolerance: "high",
        createdAt: new Date(),
        isAdmin: true,
        kycStatus: "approved",
      },
      {
        id: "test-1",
        email: "test@example.com",
        name: "Test User",
        password: "password",
        investmentExperience: "beginner",
        riskTolerance: "medium",
        createdAt: new Date(),
        kycStatus: "not_started",
      },
    ]

    // Try to load from localStorage if available
    this.loadFromStorage()
    this.initialized = true
    console.log(
      "Database initialized with users:",
      this.users.map((u) => u.email),
    )
  }

  // Load data from localStorage if available
  private loadFromStorage() {
    if (typeof window !== "undefined") {
      try {
        const storedUsers = localStorage.getItem("vp_users")
        const storedFiles = localStorage.getItem("vp_files")
        const storedPages = localStorage.getItem("vp_pages")
        const storedNews = localStorage.getItem("vp_news")

        if (storedUsers) {
          const parsedUsers = JSON.parse(storedUsers)
          // Merge with default users, avoiding duplicates
          parsedUsers.forEach((user: User) => {
            if (!this.users.find((u) => u.email === user.email)) {
              this.users.push({
                ...user,
                createdAt: new Date(user.createdAt),
                kycData: user.kycData
                  ? {
                      ...user.kycData,
                      submittedAt: new Date(user.kycData.submittedAt),
                      reviewedAt: user.kycData.reviewedAt ? new Date(user.kycData.reviewedAt) : undefined,
                    }
                  : undefined,
              })
            }
          })
        }

        if (storedFiles) this.files = JSON.parse(storedFiles)
        if (storedPages) this.pages = JSON.parse(storedPages)
        if (storedNews) this.newsArticles = JSON.parse(storedNews)

        console.log("Database loaded from localStorage")
      } catch (error) {
        console.error("Error loading from localStorage:", error)
      }
    }
  }

  // Save data to localStorage
  private saveToStorage() {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("vp_users", JSON.stringify(this.users))
        localStorage.setItem("vp_files", JSON.stringify(this.files))
        localStorage.setItem("vp_pages", JSON.stringify(this.pages))
        localStorage.setItem("vp_news", JSON.stringify(this.newsArticles))
      } catch (error) {
        console.error("Error saving to localStorage:", error)
      }
    }
  }

  async createUser(user: Omit<User, "id" | "createdAt">): Promise<User> {
    // Check if user already exists
    const existingUser = this.users.find((u) => u.email === user.email)
    if (existingUser) {
      throw new Error("User with this email already exists")
    }

    const newUser = {
      ...user,
      id: Math.random().toString(36).substring(2, 15),
      createdAt: new Date(),
      kycStatus: "not_started" as const,
    }
    this.users.push(newUser)
    this.saveToStorage()
    console.log("Created new user:", newUser.email)
    return newUser
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const user = this.users.find((user) => user.email === email) || null
    console.log("getUserByEmail:", email, "found:", !!user)
    return user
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

    this.saveToStorage()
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
    this.saveToStorage()
    return this.users[userIndex]
  }

  async updateUserAvatar(userId: string, avatarUrl: string | null): Promise<User | null> {
    const userIndex = this.users.findIndex((user) => user.id === userId)
    if (userIndex === -1) return null

    this.users[userIndex] = {
      ...this.users[userIndex],
      avatarUrl,
    }

    this.saveToStorage()
    return this.users[userIndex]
  }

  async updateUserProfile(userId: string, updates: { name?: string; email?: string }): Promise<User | null> {
    const userIndex = this.users.findIndex((user) => user.id === userId)
    if (userIndex === -1) return null

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updates,
    }

    this.saveToStorage()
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
    this.saveToStorage()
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
    this.saveToStorage()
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
    this.saveToStorage()
    return this.pages[pageIndex]
  }

  async deletePage(id: string): Promise<boolean> {
    const pageIndex = this.pages.findIndex((page) => page.id === id)
    if (pageIndex === -1) return false

    this.pages.splice(pageIndex, 1)
    this.saveToStorage()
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
    this.saveToStorage()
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
    this.saveToStorage()
    return this.newsArticles[articleIndex]
  }

  async deleteNewsArticle(id: string): Promise<boolean> {
    const articleIndex = this.newsArticles.findIndex((article) => article.id === id)
    if (articleIndex === -1) return false

    this.newsArticles.splice(articleIndex, 1)
    this.saveToStorage()
    return true
  }

  async getNewsArticleById(id: string): Promise<AdminNewsArticle | null> {
    return this.newsArticles.find((article) => article.id === id) || null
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

// Export function to get database instance
export const getDatabase = () => db
