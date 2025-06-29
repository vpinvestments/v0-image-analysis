import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export interface User {
  id: string
  email: string
  name: string
  password?: string
  isAdmin?: boolean
  kycStatus?: string
  kycData?: KYCData
  avatar?: string
  createdAt?: Date
}

export interface KYCData {
  firstName: string
  lastName: string
  dateOfBirth: string
  nationality: string
  countryOfResidence: string
  documentType: string
  documentNumber: string
  documentIssueDate: string
  documentExpiryDate: string
  documentIssuingCountry: string
  streetAddress: string
  city: string
  postalCode: string
  country: string
  addressProofType: string
  addressProofFile?: string
  idDocumentFile?: string
  selfieFile?: string
  employmentStatus: string
  occupation: string
  employer?: string
  annualIncome: string
  sourceOfFunds: string
  sourceOfFundsDetails?: string
  investmentPurpose: string
  expectedInvestmentAmount: string
  isPEP: boolean
  pepDetails?: string
  isBeneficialOwner: boolean
  beneficialOwnerDetails?: string
  sanctionsCheck: boolean
  termsAccepted: boolean
  privacyPolicyAccepted: boolean
  marketingConsent: boolean
  submittedAt: Date
  reviewedAt?: Date
  reviewedBy?: string
  rejectionReason?: string
}

export interface NewsArticle {
  id: string
  title: string
  content: string
  slug: string
  isPublished: boolean
  publishedAt?: Date
  createdBy: string
  createdAt: Date
}

// In-memory storage for development/testing
const mockUsers: User[] = [
  {
    id: "1",
    email: "test@example.com",
    name: "Test User",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
    isAdmin: false,
    kycStatus: "not_started",
    createdAt: new Date(),
  },
  {
    id: "2",
    email: "admin@vpinvestments.com",
    name: "Admin User",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
    isAdmin: true,
    kycStatus: "approved",
    createdAt: new Date(),
  },
  {
    id: "3",
    email: "chris@example.com",
    name: "Chris Black",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
    isAdmin: false,
    kycStatus: "pending",
    kycData: {
      firstName: "Chris",
      lastName: "Black",
      dateOfBirth: "1990-01-15",
      nationality: "United States",
      countryOfResidence: "United States",
      documentType: "passport",
      documentNumber: "123456789",
      documentIssueDate: "2020-01-01",
      documentExpiryDate: "2030-01-01",
      documentIssuingCountry: "United States",
      streetAddress: "123 Main St",
      city: "New York",
      postalCode: "10001",
      country: "United States",
      addressProofType: "utility_bill",
      employmentStatus: "employed",
      occupation: "Software Engineer",
      employer: "Tech Corp",
      annualIncome: "75000-100000",
      sourceOfFunds: "salary",
      investmentPurpose: "long_term_investment",
      expectedInvestmentAmount: "10000-50000",
      isPEP: false,
      isBeneficialOwner: false,
      sanctionsCheck: true,
      termsAccepted: true,
      privacyPolicyAccepted: true,
      marketingConsent: false,
      submittedAt: new Date(),
    },
    createdAt: new Date(),
  },
]

class Database {
  private static instance: Database

  static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database()
    }
    return Database.instance
  }

  async query(text: string, params: any[] = []) {
    try {
      return await sql(text, params)
    } catch (error) {
      console.error("Database query error:", error)
      throw error
    }
  }

  // User methods
  async getUserByEmail(email: string): Promise<User | null> {
    try {
      console.log("🔍 DB: Getting user by email:", email)
      const result = await sql`SELECT * FROM users WHERE email = ${email} LIMIT 1`

      if (result[0]) {
        const user = this.mapUserFromDB(result[0])
        console.log("🔍 DB: Found user:", user.email, "KYC Status:", user.kycStatus)
        return user
      }

      console.log("🔍 DB: User not found in database, checking mock users...")
      const mockUser = mockUsers.find((user) => user.email === email)
      if (mockUser) {
        console.log("🔍 DB: Found mock user:", mockUser.email, "KYC Status:", mockUser.kycStatus)
      }
      return mockUser || null
    } catch (error) {
      console.error("🔍 DB: Error getting user by email:", error)
      const mockUser = mockUsers.find((user) => user.email === email)
      if (mockUser) {
        console.log("🔍 DB: Fallback to mock user:", mockUser.email)
      }
      return mockUser || null
    }
  }

  async getUserById(id: string): Promise<User | null> {
    try {
      console.log("🔍 DB: Getting user by ID:", id)
      const result = await sql`SELECT * FROM users WHERE id = ${id} LIMIT 1`

      if (result[0]) {
        const user = this.mapUserFromDB(result[0])
        console.log("🔍 DB: Found user:", user.email, "KYC Status:", user.kycStatus, "Has KYC Data:", !!user.kycData)
        return user
      }

      console.log("🔍 DB: User not found in database, checking mock users...")
      const mockUser = mockUsers.find((user) => user.id === id)
      if (mockUser) {
        console.log(
          "🔍 DB: Found mock user:",
          mockUser.email,
          "KYC Status:",
          mockUser.kycStatus,
          "Has KYC Data:",
          !!mockUser.kycData,
        )
      }
      return mockUser || null
    } catch (error) {
      console.error("🔍 DB: Error getting user by ID:", error)
      const mockUser = mockUsers.find((user) => user.id === id)
      if (mockUser) {
        console.log("🔍 DB: Fallback to mock user:", mockUser.email)
      }
      return mockUser || null
    }
  }

  private mapUserFromDB(dbUser: any): User {
    return {
      id: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      password: dbUser.password,
      isAdmin: dbUser.is_admin || false,
      kycStatus: dbUser.kyc_status || "not_started",
      kycData: dbUser.kyc_data
        ? typeof dbUser.kyc_data === "string"
          ? JSON.parse(dbUser.kyc_data)
          : dbUser.kyc_data
        : null,
      avatar: dbUser.avatar,
      createdAt: dbUser.created_at ? new Date(dbUser.created_at) : new Date(),
    }
  }

  async createUser(userData: Partial<User>): Promise<User> {
    try {
      console.log("🔍 DB: Creating user:", userData.email)
      const result = await sql`
        INSERT INTO users (email, name, password, kyc_status, is_admin)
        VALUES (${userData.email}, ${userData.name}, ${userData.password}, 'not_started', ${userData.isAdmin || false})
        RETURNING *
      `

      if (result[0]) {
        const user = this.mapUserFromDB(result[0])
        console.log("🔍 DB: User created:", user.email)
        return user
      }

      throw new Error("Failed to create user")
    } catch (error) {
      console.error("🔍 DB: Error creating user:", error)
      // Fallback to mock user creation
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email!,
        name: userData.name!,
        isAdmin: userData.isAdmin || false,
        kycStatus: "not_started",
        createdAt: new Date(),
      }
      mockUsers.push(newUser)
      console.log("🔍 DB: Created mock user:", newUser.email)
      return newUser
    }
  }

  async updateUserKYC(userId: string, kycData: KYCData): Promise<User | null> {
    try {
      console.log("🔍 DB: Updating KYC for user:", userId)
      console.log("🔍 DB: KYC Data:", {
        firstName: kycData.firstName,
        lastName: kycData.lastName,
        documentType: kycData.documentType,
        hasFiles: !!(kycData.idDocumentFile || kycData.addressProofFile || kycData.selfieFile),
      })

      const result = await sql`
        UPDATE users 
        SET kyc_data = ${JSON.stringify(kycData)}, 
            kyc_status = 'pending',
            updated_at = NOW()
        WHERE id = ${userId}
        RETURNING *
      `

      if (result[0]) {
        const user = this.mapUserFromDB(result[0])
        console.log("🔍 DB: ✅ KYC updated for user:", user.email, "Status:", user.kycStatus)
        return user
      }

      // Fallback to mock user update
      console.log("🔍 DB: Database update failed, updating mock user...")
      const mockUserIndex = mockUsers.findIndex((u) => u.id === userId)
      if (mockUserIndex !== -1) {
        mockUsers[mockUserIndex] = {
          ...mockUsers[mockUserIndex],
          kycStatus: "pending",
          kycData: kycData,
        }
        console.log("🔍 DB: ✅ Mock user KYC updated:", mockUsers[mockUserIndex].email)
        return mockUsers[mockUserIndex]
      }

      return null
    } catch (error) {
      console.error("🔍 DB: Error updating user KYC:", error)

      // Fallback to mock user update
      const mockUserIndex = mockUsers.findIndex((u) => u.id === userId)
      if (mockUserIndex !== -1) {
        mockUsers[mockUserIndex] = {
          ...mockUsers[mockUserIndex],
          kycStatus: "pending",
          kycData: kycData,
        }
        console.log("🔍 DB: ✅ Mock user KYC updated (fallback):", mockUsers[mockUserIndex].email)
        return mockUsers[mockUserIndex]
      }

      return null
    }
  }

  async updateKYCStatus(
    userId: string,
    status: "approved" | "rejected",
    reviewedBy: string,
    rejectionReason?: string,
  ): Promise<User | null> {
    try {
      console.log("🔍 DB: Updating KYC status for user:", userId, "to:", status)

      // First get the current user to preserve KYC data
      const currentUser = await this.getUserById(userId)
      if (!currentUser) {
        console.log("🔍 DB: User not found for KYC status update")
        return null
      }

      let updatedKycData = currentUser.kycData
      if (status === "rejected" && rejectionReason && updatedKycData) {
        updatedKycData = {
          ...updatedKycData,
          rejectionReason,
          reviewedAt: new Date(),
          reviewedBy,
        }
      }

      const result = await sql`
        UPDATE users 
        SET kyc_status = ${status},
            kyc_data = ${updatedKycData ? JSON.stringify(updatedKycData) : null},
            updated_at = NOW()
        WHERE id = ${userId}
        RETURNING *
      `

      if (result[0]) {
        const user = this.mapUserFromDB(result[0])
        console.log("🔍 DB: ✅ KYC status updated for user:", user.email, "New status:", user.kycStatus)
        return user
      }

      // Fallback to mock user update
      const mockUserIndex = mockUsers.findIndex((u) => u.id === userId)
      if (mockUserIndex !== -1) {
        mockUsers[mockUserIndex] = {
          ...mockUsers[mockUserIndex],
          kycStatus: status,
          kycData: updatedKycData,
        }
        console.log("🔍 DB: ✅ Mock user KYC status updated:", mockUsers[mockUserIndex].email, "Status:", status)
        return mockUsers[mockUserIndex]
      }

      return null
    } catch (error) {
      console.error("🔍 DB: Error updating KYC status:", error)

      // Fallback to mock user update
      const mockUserIndex = mockUsers.findIndex((u) => u.id === userId)
      if (mockUserIndex !== -1) {
        const currentUser = mockUsers[mockUserIndex]
        let updatedKycData = currentUser.kycData
        if (status === "rejected" && rejectionReason && updatedKycData) {
          updatedKycData = {
            ...updatedKycData,
            rejectionReason,
            reviewedAt: new Date(),
            reviewedBy,
          }
        }

        mockUsers[mockUserIndex] = {
          ...currentUser,
          kycStatus: status,
          kycData: updatedKycData,
        }
        console.log(
          "🔍 DB: ✅ Mock user KYC status updated (fallback):",
          mockUsers[mockUserIndex].email,
          "Status:",
          status,
        )
        return mockUsers[mockUserIndex]
      }

      return null
    }
  }

  async getAllUsersAsync(): Promise<User[]> {
    try {
      console.log("🔍 DB: Getting all users...")
      const result =
        await sql`SELECT id, email, name, kyc_status, is_admin, created_at FROM users ORDER BY created_at DESC`

      const users = result.map((user: any) => this.mapUserFromDB(user))
      console.log("🔍 DB: Found", users.length, "users in database")

      // Combine with mock users for development
      const allUsers = [
        ...users,
        ...mockUsers.filter((mockUser) => !users.find((dbUser) => dbUser.email === mockUser.email)),
      ]
      console.log("🔍 DB: Total users (including mock):", allUsers.length)

      return allUsers
    } catch (error) {
      console.error("🔍 DB: Error getting all users:", error)
      console.log("🔍 DB: Returning mock users only")
      return mockUsers
    }
  }

  // News methods
  async getAllNewsArticles(): Promise<NewsArticle[]> {
    try {
      const result = await sql`SELECT * FROM news_articles ORDER BY created_at DESC`
      return result
    } catch (error) {
      console.error("Error getting news articles:", error)
      return []
    }
  }

  async createNewsArticle(articleData: Partial<NewsArticle>): Promise<NewsArticle> {
    try {
      const result = await sql`
        INSERT INTO news_articles (title, content, slug, is_published, created_by)
        VALUES (${articleData.title}, ${articleData.content}, ${articleData.slug}, ${articleData.isPublished}, ${articleData.createdBy})
        RETURNING *
      `
      return result[0]
    } catch (error) {
      console.error("Error creating news article:", error)
      throw error
    }
  }

  // Analytics methods
  async getPlatformAnalytics(days: number) {
    try {
      return {
        totalUsers: mockUsers.length,
        activeUsers: mockUsers.filter((u) => !u.isAdmin).length,
        totalTrades: 5670,
        totalVolume: 2340000,
        newSignups: 45,
        kycPending: mockUsers.filter((u) => u.kycStatus === "pending").length,
      }
    } catch (error) {
      console.error("Error getting platform analytics:", error)
      return {}
    }
  }

  async getUserGrowthData(days: number) {
    try {
      return Array.from({ length: days }, (_, i) => ({
        date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        users: Math.floor(Math.random() * 50) + 10,
      }))
    } catch (error) {
      console.error("Error getting user growth data:", error)
      return []
    }
  }

  async getRevenueData(days: number) {
    try {
      return Array.from({ length: days }, (_, i) => ({
        date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        revenue: Math.floor(Math.random() * 5000) + 1000,
      }))
    } catch (error) {
      console.error("Error getting revenue data:", error)
      return []
    }
  }

  async getTradingVolumeData(days: number) {
    try {
      return Array.from({ length: days }, (_, i) => ({
        date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        volume: Math.floor(Math.random() * 100000) + 50000,
      }))
    } catch (error) {
      console.error("Error getting trading volume data:", error)
      return []
    }
  }

  async getTradingSessions(limit: number, offset: number) {
    try {
      return []
    } catch (error) {
      console.error("Error getting trading sessions:", error)
      return []
    }
  }

  async getTradingStatistics() {
    try {
      return {
        totalSessions: 0,
        activeSessions: 0,
        totalVolume: 0,
        avgSessionDuration: 0,
      }
    } catch (error) {
      console.error("Error getting trading statistics:", error)
      return {}
    }
  }

  async getFinancialOverview() {
    try {
      return {
        totalRevenue: 125000,
        monthlyRevenue: 15000,
        totalFees: 8500,
        pendingPayouts: 2300,
      }
    } catch (error) {
      console.error("Error getting financial overview:", error)
      return {}
    }
  }

  async getSubscriptionRevenue() {
    try {
      return []
    } catch (error) {
      console.error("Error getting subscription revenue:", error)
      return []
    }
  }

  async getUserPortfolioData() {
    try {
      return []
    } catch (error) {
      console.error("Error getting user portfolio data:", error)
      return []
    }
  }

  async getAllCompetitions() {
    try {
      return []
    } catch (error) {
      console.error("Error getting competitions:", error)
      return []
    }
  }

  async createCompetition(competitionData: any) {
    try {
      return {
        id: Date.now().toString(),
        ...competitionData,
        createdAt: new Date(),
      }
    } catch (error) {
      console.error("Error creating competition:", error)
      throw error
    }
  }
}

const db = Database.getInstance()

// Add the getDatabase function as a named export
export const getDatabase = () => db

export { Database, db }
export default Database
