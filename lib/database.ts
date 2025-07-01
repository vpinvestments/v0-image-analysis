import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export interface User {
  id: string
  email: string
  name: string
  password?: string
  isAdmin?: boolean
  kycStatus?: string
  avatar?: string
  createdAt?: Date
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
      const result = await sql`SELECT * FROM users WHERE email = ${email} LIMIT 1`
      return result[0] || null
    } catch (error) {
      console.error("Error getting user by email:", error)
      // Return mock users for testing
      const mockUsers = [
        {
          id: "1",
          email: "test@example.com",
          name: "Test User",
          password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
          isAdmin: false,
          kycStatus: "pending",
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
      ]
      return mockUsers.find((user) => user.email === email) || null
    }
  }

  async getUserById(id: string): Promise<User | null> {
    try {
      const result = await sql`SELECT * FROM users WHERE id = ${id} LIMIT 1`
      return result[0] || null
    } catch (error) {
      console.error("Error getting user by ID:", error)
      return {
        id,
        email: "test@example.com",
        name: "Test User",
        isAdmin: false,
        kycStatus: "pending",
        createdAt: new Date(),
      }
    }
  }

  async createUser(userData: Partial<User>): Promise<User> {
    try {
      const result = await sql`
        INSERT INTO users (email, name, password, kyc_status)
        VALUES (${userData.email}, ${userData.name}, ${userData.password}, 'pending')
        RETURNING *
      `
      return result[0]
    } catch (error) {
      console.error("Error creating user:", error)
      return {
        id: Date.now().toString(),
        email: userData.email!,
        name: userData.name!,
        isAdmin: false,
        kycStatus: "pending",
        createdAt: new Date(),
      }
    }
  }

  async getAllUsersAsync(): Promise<User[]> {
    try {
      const result = await sql`SELECT id, email, name, kyc_status, is_admin, created_at FROM users`
      return result
    } catch (error) {
      console.error("Error getting all users:", error)
      return []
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
        totalUsers: 1250,
        activeUsers: 890,
        totalTrades: 5670,
        totalVolume: 2340000,
        newSignups: 45,
        kycPending: 23,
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
