import { neon } from "@neondatabase/serverless"
import "server-only"

// Initialize Neon SQL client
const sql = neon(process.env.DATABASE_URL!)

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

export type Event = {
  id: string
  title: string
  description: string
  type: "webinar" | "workshop" | "conference" | "meetup" | "ama"
  status: "upcoming" | "live" | "ended"
  dateEvent: string
  timeEvent: string
  duration: string
  timezone: string
  attendees: number
  maxAttendees: number
  price: number
  speaker: {
    name: string
    avatar?: string
    title: string
    company: string
    bio?: string
  }
  topics: string[]
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  language: string
  category: string
  recording?: {
    available: boolean
    url?: string
    views?: number
  }
  materials?: {
    slides?: string
    resources?: string[]
  }
  createdAt: Date
  updatedAt: Date
  createdBy: string
}

type DBUser = {
  id: string
  email: string
  name: string
  password: string
  avatar_url?: string
  investment_experience: "beginner" | "intermediate" | "advanced"
  risk_tolerance: "low" | "medium" | "high"
  created_at: Date
  kyc_status?: "not_started" | "pending" | "approved" | "rejected"
  is_admin?: boolean
}

export class Database {
  // Singleton helper  ↓
  private static instance: Database

  static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database()
    }
    return Database.instance
  }
  constructor() {
    Database._instance = this // ← add this line
    this.initializeDatabase()
  }

  private async initializeDatabase() {
    try {
      // Check if admin user exists, if not create one
      const adminExists = await sql`
        SELECT id FROM users WHERE email = 'admin@vpinvestments.com'
      `

      if (adminExists.length === 0) {
        await sql`
          INSERT INTO users (email, name, password, investment_experience, risk_tolerance, is_admin, kyc_status)
          VALUES ('admin@vpinvestments.com', 'Administrator', 'password', 'advanced', 'high', true, 'approved')
        `
      }

      // Check if test user exists, if not create one
      const testExists = await sql`
        SELECT id FROM users WHERE email = 'test@example.com'
      `

      if (testExists.length === 0) {
        await sql`
          INSERT INTO users (email, name, password, investment_experience, risk_tolerance, kyc_status)
          VALUES ('test@example.com', 'Test User', 'password', 'beginner', 'medium', 'not_started')
        `
      }

      console.log("Database initialized successfully")
    } catch (error) {
      console.error("Database initialization error:", error)
    }
  }

  async query(text: string, params: any[] = []) {
    try {
      const result = await sql(text, params)
      return result
    } catch (error) {
      console.error("Database query error:", error)
      throw error
    }
  }

  // Community methods
  static async getCommunityStats() {
    try {
      const [membersResult] = await sql`
        SELECT COUNT(*) as total_members FROM users WHERE created_at >= NOW() - INTERVAL '1 year'
      `

      const [postsResult] = await sql`
        SELECT COUNT(*) as total_posts FROM community_posts WHERE created_at >= NOW() - INTERVAL '1 year'
      `

      const [eventsResult] = await sql`
        SELECT COUNT(*) as total_events FROM events WHERE event_date >= NOW()
      `

      return {
        totalMembers: Number.parseInt(membersResult?.total_members) || 0,
        totalPosts: Number.parseInt(postsResult?.total_posts) || 0,
        totalEvents: Number.parseInt(eventsResult?.total_events) || 0,
      }
    } catch (error) {
      console.error("Error getting community stats:", error)
      return {
        totalMembers: 0,
        totalPosts: 0,
        totalEvents: 0,
      }
    }
  }

  static async getRecentActivity(limit = 10) {
    try {
      const activity = await sql`
        SELECT 
          cp.id,
          cp.title,
          cp.content,
          cp.created_at,
          u.name as author_name,
          cp.likes_count,
          cp.comments_count,
          'post' as type
        FROM community_posts cp
        JOIN users u ON cp.author_id = u.id
        ORDER BY cp.created_at DESC
        LIMIT ${limit}
      `

      return activity.map((item) => ({
        id: item.id,
        type: item.type,
        title: item.title || item.content.substring(0, 50) + "...",
        author: item.author_name,
        timestamp: new Date(item.created_at).toLocaleDateString(),
        likes: item.likes_count,
        comments: item.comments_count,
      }))
    } catch (error) {
      console.error("Error getting recent activity:", error)
      return []
    }
  }

  static async getTopTraders(limit = 10) {
    try {
      const traders = await sql`
        SELECT 
          st.id,
          u.name,
          u.avatar_url,
          st.total_profit_percentage as profit,
          st.followers_count as followers,
          st.win_rate
        FROM social_traders st
        JOIN users u ON st.user_id = u.id
        WHERE st.is_active = true
        ORDER BY st.total_profit_percentage DESC
        LIMIT ${limit}
      `

      return traders.map((trader, index) => ({
        id: trader.id,
        name: trader.name,
        avatar: trader.avatar_url,
        rank: index + 1,
        profit: Number.parseFloat(trader.profit) || 0,
        followers: trader.followers || 0,
        winRate: Number.parseFloat(trader.win_rate) || 0,
      }))
    } catch (error) {
      console.error("Error getting top traders:", error)
      return []
    }
  }

  static async getUpcomingEvents(limit = 5) {
    try {
      const events = await sql`
        SELECT 
          e.id,
          e.title,
          e.event_type,
          e.event_date,
          e.max_attendees,
          COUNT(er.id) as attendees
        FROM events e
        LEFT JOIN event_registrations er ON e.id = er.event_id
        WHERE e.event_date >= NOW()
        GROUP BY e.id, e.title, e.event_type, e.event_date, e.max_attendees
        ORDER BY e.event_date ASC
        LIMIT ${limit}
      `

      return events.map((event) => ({
        id: event.id,
        title: event.title,
        type: event.event_type,
        date: event.event_date,
        attendees: Number.parseInt(event.attendees) || 0,
        maxAttendees: event.max_attendees || 100,
      }))
    } catch (error) {
      console.error("Error getting upcoming events:", error)
      return []
    }
  }

  async getCommunityStats() {
    try {
      const stats = await this.query(`
        SELECT 
          (SELECT COUNT(*) FROM users) as total_members,
          (SELECT COUNT(*) FROM users WHERE last_login > NOW() - INTERVAL '30 days') as active_members,
          (SELECT COUNT(*) FROM forum_posts) as total_posts,
          (SELECT COUNT(*) FROM forum_posts WHERE created_at > NOW() - INTERVAL '7 days') as posts_this_week,
          (SELECT COUNT(*) FROM competitions WHERE status = 'active') as active_competitions,
          (SELECT COUNT(*) FROM events WHERE status = 'upcoming') as upcoming_events
      `)
      return stats[0] || {}
    } catch (error) {
      console.error("Error fetching community stats:", error)
      return {}
    }
  }

  async getTopContributors(limit = 10) {
    try {
      const contributors = await this.query(
        `
        SELECT 
          u.id,
          u.name,
          u.avatar_url,
          COUNT(fp.id) as post_count,
          COALESCE(SUM(fp.likes_count), 0) as total_likes
        FROM users u
        LEFT JOIN forum_posts fp ON u.id = fp.user_id
        GROUP BY u.id, u.name, u.avatar_url
        HAVING COUNT(fp.id) > 0
        ORDER BY total_likes DESC, post_count DESC
        LIMIT $1
      `,
        [limit],
      )
      return contributors
    } catch (error) {
      console.error("Error fetching top contributors:", error)
      return []
    }
  }

  async getTrendingTopics(limit = 10) {
    try {
      const topics = await this.query(
        `
        SELECT 
          unnest(tags) as tag,
          COUNT(*) as count
        FROM forum_posts 
        WHERE created_at > NOW() - INTERVAL '7 days'
          AND tags IS NOT NULL 
          AND array_length(tags, 1) > 0
        GROUP BY tag
        ORDER BY count DESC
        LIMIT $1
      `,
        [limit],
      )
      return topics
    } catch (error) {
      console.error("Error fetching trending topics:", error)
      return []
    }
  }

  async createUser(user: Omit<User, "id" | "createdAt">): Promise<User> {
    try {
      const result = await sql`
        INSERT INTO users (email, name, password, investment_experience, risk_tolerance, kyc_status, is_admin)
        VALUES (${user.email}, ${user.name}, ${user.password}, ${user.investmentExperience}, ${user.riskTolerance}, 'not_started', ${user.isAdmin || false})
        RETURNING *
      `

      const dbUser = result[0]
      return this.mapDbUserToUser(dbUser)
    } catch (error) {
      if (error.message?.includes("duplicate key")) {
        throw new Error("User with this email already exists")
      }
      throw error
    }
  }

  async getUserByEmail(email: string): Promise<DBUser | null> {
    const rows = await sql<DBUser[]>`
      SELECT *
      FROM   users
      WHERE  email = ${email}
      LIMIT  1;
    `
    return rows[0] ?? null
  }

  async getUserById(id: string): Promise<User | null> {
    try {
      const result = await sql`
        SELECT u.*, k.* FROM users u
        LEFT JOIN kyc_data k ON u.id = k.user_id
        WHERE u.id = ${id}
      `

      if (result.length === 0) return null

      return this.mapDbUserToUser(result[0])
    } catch (error) {
      console.error("getUserById error:", error)
      return null
    }
  }

  async updateUserKYC(userId: string, kycData: KYCData): Promise<User | null> {
    try {
      // First, check if KYC data already exists
      const existingKyc = await sql`
        SELECT id FROM kyc_data WHERE user_id = ${userId}
      `

      if (existingKyc.length > 0) {
        // Update existing KYC data
        await sql`
          UPDATE kyc_data SET
            first_name = ${kycData.firstName},
            last_name = ${kycData.lastName},
            date_of_birth = ${kycData.dateOfBirth},
            nationality = ${kycData.nationality},
            country_of_residence = ${kycData.countryOfResidence},
            document_type = ${kycData.documentType},
            document_number = ${kycData.documentNumber},
            document_issue_date = ${kycData.documentIssueDate},
            document_expiry_date = ${kycData.documentExpiryDate},
            document_issuing_country = ${kycData.documentIssuingCountry},
            street_address = ${kycData.streetAddress},
            city = ${kycData.city},
            postal_code = ${kycData.postalCode},
            country = ${kycData.country},
            address_proof_type = ${kycData.addressProofType},
            address_proof_file = ${kycData.addressProofFile || null},
            employment_status = ${kycData.employmentStatus},
            occupation = ${kycData.occupation},
            employer = ${kycData.employer || null},
            annual_income = ${kycData.annualIncome},
            source_of_funds = ${kycData.sourceOfFunds},
            source_of_funds_details = ${kycData.sourceOfFundsDetails || null},
            investment_purpose = ${kycData.investmentPurpose},
            expected_investment_amount = ${kycData.expectedInvestmentAmount},
            is_pep = ${kycData.isPEP},
            pep_details = ${kycData.pepDetails || null},
            is_beneficial_owner = ${kycData.isBeneficialOwner},
            beneficial_owner_details = ${kycData.beneficialOwnerDetails || null},
            sanctions_check = ${kycData.sanctionsCheck},
            terms_accepted = ${kycData.termsAccepted},
            privacy_policy_accepted = ${kycData.privacyPolicyAccepted},
            marketing_consent = ${kycData.marketingConsent},
            updated_at = NOW()
          WHERE user_id = ${userId}
        `
      } else {
        // Insert new KYC data
        await sql`
          INSERT INTO kyc_data (
            user_id, first_name, last_name, date_of_birth, nationality, country_of_residence,
            document_type, document_number, document_issue_date, document_expiry_date, document_issuing_country,
            street_address, city, postal_code, country, address_proof_type, address_proof_file,
            employment_status, occupation, employer, annual_income, source_of_funds, source_of_funds_details,
            investment_purpose, expectedInvestmentAmount, is_pep, pep_details,
            is_beneficial_owner, beneficial_owner_details, sanctions_check, terms_accepted,
            privacy_policy_accepted, marketing_consent
          ) VALUES (
            ${userId}, ${kycData.firstName}, ${kycData.lastName}, ${kycData.dateOfBirth}, 
            ${kycData.nationality}, ${kycData.countryOfResidence}, ${kycData.documentType}, 
            ${kycData.documentNumber}, ${kycData.documentIssueDate}, ${kycData.documentExpiryDate}, 
            ${kycData.documentIssuingCountry}, ${kycData.streetAddress}, ${kycData.city}, 
            ${kycData.postalCode}, ${kycData.country}, ${kycData.addressProofType}, 
            ${kycData.addressProofFile || null}, ${kycData.employmentStatus}, ${kycData.occupation}, 
            ${kycData.employer || null}, ${kycData.annualIncome}, ${kycData.sourceOfFunds}, 
            ${kycData.sourceOfFundsDetails || null}, ${kycData.investmentPurpose}, 
            ${kycData.expectedInvestmentAmount}, ${kycData.isPEP}, ${kycData.pepDetails || null}, 
            ${kycData.isBeneficialOwner}, ${kycData.beneficialOwnerDetails || null}, 
            ${kycData.sanctionsCheck}, ${kycData.termsAccepted}, ${kycData.privacyPolicyAccepted}, 
            ${kycData.marketingConsent}
          )
        `
      }

      // Update user KYC status
      await sql`
        UPDATE users SET kyc_status = 'pending' WHERE id = ${userId}
      `

      return await this.getUserById(userId)
    } catch (error) {
      console.error("updateUserKYC error:", error)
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
      // Update KYC data
      await sql`
        UPDATE kyc_data SET
          reviewed_at = NOW(),
          reviewed_by = ${reviewedBy},
          rejection_reason = ${rejectionReason || null}
        WHERE user_id = ${userId}
      `

      // Update user status
      await sql`
        UPDATE users SET kyc_status = ${status} WHERE id = ${userId}
      `

      return await this.getUserById(userId)
    } catch (error) {
      console.error("updateKYCStatus error:", error)
      return null
    }
  }

  async updateUserAvatar(userId: string, avatarUrl: string | null): Promise<User | null> {
    try {
      await sql`
        UPDATE users SET avatar_url = ${avatarUrl} WHERE id = ${userId}
      `
      return await this.getUserById(userId)
    } catch (error) {
      console.error("updateUserAvatar error:", error)
      return null
    }
  }

  async updateUserProfile(userId: string, updates: { name?: string; email?: string }): Promise<User | null> {
    try {
      const setClause = []
      const values = []

      if (updates.name) {
        setClause.push("name = $" + (values.length + 1))
        values.push(updates.name)
      }
      if (updates.email) {
        setClause.push("email = $" + (values.length + 1))
        values.push(updates.email)
      }

      if (setClause.length === 0) return await this.getUserById(userId)

      await sql`
        UPDATE users SET 
          name = ${updates.name || sql`name`},
          email = ${updates.email || sql`email`}
        WHERE id = ${userId}
      `

      return await this.getUserById(userId)
    } catch (error) {
      console.error("updateUserProfile error:", error)
      return null
    }
  }

  async insertUser(user: {
    email: string
    name: string
    password: string
  }): Promise<DBUser> {
    const rows = await sql<DBUser[]>`
      INSERT INTO users (email, name, password)
      VALUES (${user.email}, ${user.name}, ${user.password})
      RETURNING *;
    `
    return rows[0]
  }

  // File storage methods
  async storeFile(file: Omit<UploadedFile, "id" | "uploadedAt">): Promise<UploadedFile> {
    try {
      const result = await sql`
        INSERT INTO uploaded_files (user_id, filename, original_name, mime_type, file_size, file_data)
        VALUES (${file.userId}, ${file.filename}, ${file.originalName}, ${file.mimeType}, ${file.size}, ${file.fileData})
        RETURNING *
      `

      const dbFile = result[0]
      return {
        id: dbFile.id,
        userId: dbFile.user_id,
        filename: dbFile.filename,
        originalName: dbFile.original_name,
        mimeType: dbFile.mime_type,
        size: dbFile.file_size,
        fileData: dbFile.file_data,
        uploadedAt: new Date(dbFile.uploaded_at),
      }
    } catch (error) {
      console.error("storeFile error:", error)
      throw error
    }
  }

  async getFileById(id: string): Promise<UploadedFile | null> {
    try {
      const result = await sql`
        SELECT * FROM uploaded_files WHERE id = ${id}
      `

      if (result.length === 0) return null

      const dbFile = result[0]
      return {
        id: dbFile.id,
        userId: dbFile.user_id,
        filename: dbFile.filename,
        originalName: dbFile.original_name,
        mimeType: dbFile.mime_type,
        size: dbFile.file_size,
        fileData: dbFile.file_data,
        uploadedAt: new Date(dbFile.uploaded_at),
      }
    } catch (error) {
      console.error("getFileById error:", error)
      return null
    }
  }

  // Page management methods
  async createPage(page: Omit<AdminPage, "id" | "createdAt" | "updatedAt">): Promise<AdminPage> {
    try {
      const result = await sql`
        INSERT INTO admin_pages (title, slug, content, meta_description, is_published, created_by)
        VALUES (${page.title}, ${page.slug}, ${page.content}, ${page.metaDescription || null}, ${page.isPublished}, ${page.createdBy})
        RETURNING *
      `

      return this.mapDbPageToPage(result[0])
    } catch (error) {
      console.error("createPage error:", error)
      throw error
    }
  }

  async updatePage(id: string, updates: Partial<AdminPage>): Promise<AdminPage | null> {
    try {
      await sql`
        UPDATE admin_pages SET
          title = ${updates.title || sql`title`},
          slug = ${updates.slug || sql`slug`},
          content = ${updates.content || sql`content`},
          meta_description = ${updates.metaDescription || sql`meta_description`},
          is_published = ${updates.isPublished !== undefined ? updates.isPublished : sql`is_published`},
          updated_at = NOW()
        WHERE id = ${id}
      `

      const result = await sql`SELECT * FROM admin_pages WHERE id = ${id}`
      return result.length > 0 ? this.mapDbPageToPage(result[0]) : null
    } catch (error) {
      console.error("updatePage error:", error)
      return null
    }
  }

  async deletePage(id: string): Promise<boolean> {
    try {
      const result = await sql`DELETE FROM admin_pages WHERE id = ${id}`
      return result.count > 0
    } catch (error) {
      console.error("deletePage error:", error)
      return false
    }
  }

  async getPageBySlug(slug: string): Promise<AdminPage | null> {
    try {
      const result = await sql`
        SELECT * FROM admin_pages WHERE slug = ${slug} AND is_published = true
      `
      return result.length > 0 ? this.mapDbPageToPage(result[0]) : null
    } catch (error) {
      console.error("getPageBySlug error:", error)
      return null
    }
  }

  async getAllPages(): Promise<AdminPage[]> {
    try {
      const result = await sql`SELECT * FROM admin_pages ORDER BY created_at DESC`
      return result.map(this.mapDbPageToPage)
    } catch (error) {
      console.error("getAllPages error:", error)
      return []
    }
  }

  // News article management methods
  async createNewsArticle(
    article: Omit<AdminNewsArticle, "id" | "createdAt" | "updatedAt">,
  ): Promise<AdminNewsArticle> {
    try {
      const result = await sql`
        INSERT INTO admin_news_articles (
          title, slug, content, summary, image_url, category, tags, 
          is_published, published_at, created_by, author
        ) VALUES (
          ${article.title}, ${article.slug}, ${article.content}, ${article.summary},
          ${article.imageUrl || null}, ${article.category}, ${article.tags},
          ${article.isPublished}, ${article.publishedAt || null}, ${article.createdBy}, ${article.author}
        ) RETURNING *
      `

      return this.mapDbNewsToNews(result[0])
    } catch (error) {
      console.error("createNewsArticle error:", error)
      throw error
    }
  }

  async updateNewsArticle(id: string, updates: Partial<AdminNewsArticle>): Promise<AdminNewsArticle | null> {
    try {
      await sql`
        UPDATE admin_news_articles SET
          title = ${updates.title || sql`title`},
          slug = ${updates.slug || sql`slug`},
          content = ${updates.content || sql`content`},
          summary = ${updates.summary || sql`summary`},
          image_url = ${updates.imageUrl || sql`image_url`},
          category = ${updates.category || sql`category`},
          tags = ${updates.tags || sql`tags`},
          is_published = ${updates.isPublished !== undefined ? updates.isPublished : sql`is_published`},
          published_at = ${updates.publishedAt || sql`published_at`},
          author = ${updates.author || sql`author`},
          updated_at = NOW()
        WHERE id = ${id}
      `

      const result = await sql`SELECT * FROM admin_news_articles WHERE id = ${id}`
      return result.length > 0 ? this.mapDbNewsToNews(result[0]) : null
    } catch (error) {
      console.error("updateNewsArticle error:", error)
      return null
    }
  }

  async deleteNewsArticle(id: string): Promise<boolean> {
    try {
      const result = await sql`DELETE FROM admin_news_articles WHERE id = ${id}`
      return result.count > 0
    } catch (error) {
      console.error("deleteNewsArticle error:", error)
      return false
    }
  }

  async getNewsArticleById(id: string): Promise<AdminNewsArticle | null> {
    try {
      const result = await sql`SELECT * FROM admin_news_articles WHERE id = ${id}`
      return result.length > 0 ? this.mapDbNewsToNews(result[0]) : null
    } catch (error) {
      console.error("getNewsArticleById error:", error)
      return null
    }
  }

  async getAllNewsArticles(): Promise<AdminNewsArticle[]> {
    try {
      const result = await sql`SELECT * FROM admin_news_articles ORDER BY created_at DESC`
      return result.map(this.mapDbNewsToNews)
    } catch (error) {
      console.error("getAllNewsArticles error:", error)
      return []
    }
  }

  async getPublishedNewsArticles(): Promise<AdminNewsArticle[]> {
    try {
      const result = await sql`
        SELECT * FROM admin_news_articles 
        WHERE is_published = true 
        ORDER BY published_at DESC
      `
      return result.map(this.mapDbNewsToNews)
    } catch (error) {
      console.error("getPublishedNewsArticles error:", error)
      return []
    }
  }

  async getAllUsersAsync() {
    try {
      const result = await sql`
        SELECT id, email, name, kyc_status, created_at, is_admin 
        FROM users 
        ORDER BY created_at DESC
      `

      return result.map((user) => ({
        id: user.id,
        email: user.email,
        name: user.name,
        kycStatus: user.kyc_status,
        createdAt: new Date(user.created_at),
        isAdmin: user.is_admin || false,
      }))
    } catch (error) {
      console.error("getAllUsers error:", error)
      return []
    }
  }

  async getAllUsersWithKYC() {
    try {
      const result = await sql`
        SELECT u.*, k.* FROM users u
        LEFT JOIN kyc_data k ON u.id = k.user_id
        WHERE u.is_admin = false OR u.is_admin IS NULL
        ORDER BY u.created_at DESC
      `

      return result.map(this.mapDbUserToUser)
    } catch (error) {
      console.error("getAllUsersWithKYC error:", error)
      return []
    }
  }

  // Analytics methods
  async getPlatformAnalytics(days = 30) {
    try {
      const result = await sql`
        SELECT * FROM platform_analytics 
        WHERE date >= CURRENT_DATE - INTERVAL '${days} days'
        ORDER BY date DESC
      `
      return result
    } catch (error) {
      console.error("getPlatformAnalytics error:", error)
      return []
    }
  }

  async getUserGrowthData(days = 30) {
    try {
      const result = await sql`
        SELECT 
          DATE(created_at) as date,
          COUNT(*) as new_users
        FROM users 
        WHERE created_at >= CURRENT_DATE - INTERVAL '${days} days'
        GROUP BY DATE(created_at)
        ORDER BY date DESC
      `
      return result
    } catch (error) {
      console.error("getUserGrowthData error:", error)
      return []
    }
  }

  async getRevenueData(days = 30) {
    try {
      const result = await sql`
        SELECT 
          DATE(created_at) as date,
          SUM(amount) as revenue,
          COUNT(*) as transactions
        FROM subscription_revenue 
        WHERE created_at >= CURRENT_DATE - INTERVAL '${days} days'
        GROUP BY DATE(created_at)
        ORDER BY date DESC
      `
      return result
    } catch (error) {
      console.error("getRevenueData error:", error)
      return []
    }
  }

  async getTradingVolumeData(days = 30) {
    try {
      const result = await sql`
        SELECT 
          DATE(executed_at) as date,
          SUM(total_value) as volume,
          COUNT(*) as trades
        FROM trading_sessions 
        WHERE executed_at >= CURRENT_DATE - INTERVAL '${days} days'
        GROUP BY DATE(executed_at)
        ORDER BY date DESC
      `
      return result
    } catch (error) {
      console.error("getTradingVolumeData error:", error)
      return []
    }
  }

  // Trading methods
  async getTradingSessions(limit = 50, offset = 0) {
    try {
      const result = await sql`
        SELECT 
          ts.*,
          u.name as user_name,
          u.email as user_email
        FROM trading_sessions ts
        JOIN users u ON ts.user_id = u.id
        ORDER BY ts.executed_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
      return result
    } catch (error) {
      console.error("getTradingSessions error:", error)
      return []
    }
  }

  async getTradingStatistics() {
    try {
      const result = await sql`
        SELECT 
          COUNT(*) as total_trades,
          SUM(total_value) as total_volume,
          SUM(fees) as total_fees,
          AVG(total_value) as avg_trade_size,
          COUNT(DISTINCT user_id) as active_traders
        FROM trading_sessions
        WHERE executed_at >= CURRENT_DATE - INTERVAL '30 days'
      `
      return result[0] || {}
    } catch (error) {
      console.error("getTradingStatistics error:", error)
      return {}
    }
  }

  // Financial methods
  async getFinancialOverview() {
    try {
      const result = await sql`
        SELECT 
          SUM(total_portfolio_value) as total_aum,
          SUM(total_deposits) as total_deposits,
          SUM(total_withdrawals) as total_withdrawals,
          SUM(total_trading_volume) as total_volume,
          SUM(total_fees_paid) as total_fees,
          SUM(profit_loss) as total_pnl,
          COUNT(*) as total_users
        FROM user_financial_data
      `
      return result[0] || {}
    } catch (error) {
      console.error("getFinancialOverview error:", error)
      return {}
    }
  }

  async getSubscriptionRevenue() {
    try {
      const result = await sql`
        SELECT 
          subscription_type,
          COUNT(*) as subscriber_count,
          SUM(amount) as total_revenue,
          AVG(amount) as avg_revenue
        FROM subscription_revenue
        WHERE status = 'active'
        GROUP BY subscription_type
      `
      return result
    } catch (error) {
      console.error("getSubscriptionRevenue error:", error)
      return []
    }
  }

  async getUserPortfolioData() {
    try {
      const result = await sql`
        SELECT 
          ufd.*,
          u.name as user_name,
          u.email as user_email
        FROM user_financial_data ufd
        JOIN users u ON ufd.user_id = u.id
        ORDER BY ufd.total_portfolio_value DESC
        LIMIT 100
      `
      return result
    } catch (error) {
      console.error("getUserPortfolioData error:", error)
      return []
    }
  }

  // Activity logging method
  async logUserActivity(
    userId: string | null,
    action: string,
    resource?: string,
    resourceId?: string,
    metadata?: any,
    ipAddress?: string,
    userAgent?: string,
  ) {
    try {
      await sql`
        INSERT INTO user_activity_logs (user_id, action, resource, resource_id, metadata, ip_address, user_agent)
        VALUES (${userId}, ${action}, ${resource || null}, ${resourceId || null}, ${metadata ? JSON.stringify(metadata) : null}, ${ipAddress || null}, ${userAgent || null})
      `
    } catch (error) {
      console.error("logUserActivity error:", error)
    }
  }

  // Support system methods
  async createSupportTicket(ticket: {
    userId?: string
    email: string
    name: string
    subject: string
    message: string
    category: string
    priority?: string
  }) {
    try {
      const result = await sql`
        INSERT INTO support_tickets (user_id, email, name, subject, message, category, priority)
        VALUES (${ticket.userId || null}, ${ticket.email}, ${ticket.name}, ${ticket.subject}, ${ticket.message}, ${ticket.category}, ${ticket.priority || "medium"})
        RETURNING *
      `
      return result[0]
    } catch (error) {
      console.error("createSupportTicket error:", error)
      throw error
    }
  }

  async getAllSupportTickets(limit = 50, offset = 0, status?: string, priority?: string) {
    try {
      let query = sql`
        SELECT 
          st.*,
          u.name as user_name,
          u.email as user_email,
          assigned.name as assigned_to_name,
          (SELECT COUNT(*) FROM support_ticket_messages stm WHERE stm.ticket_id = st.id) as message_count
        FROM support_tickets st
        LEFT JOIN users u ON st.user_id = u.id
        LEFT JOIN users assigned ON st.assigned_to = assigned.id
      `

      const conditions = []
      if (status) conditions.push(sql`st.status = ${status}`)
      if (priority) conditions.push(sql`st.priority = ${priority}`)

      if (conditions.length > 0) {
        query = sql`${query} WHERE ${sql.join(conditions, sql` AND `)}`
      }

      query = sql`${query} ORDER BY st.created_at DESC LIMIT ${limit} OFFSET ${offset}`

      return await query
    } catch (error) {
      console.error("getAllSupportTickets error:", error)
      return []
    }
  }

  async getSupportTicketById(id: string) {
    try {
      const result = await sql`
        SELECT 
          st.*,
          u.name as user_name,
          u.email as user_email,
          assigned.name as assigned_to_name
        FROM support_tickets st
        LEFT JOIN users u ON st.user_id = u.id
        LEFT JOIN users assigned ON st.assigned_to = assigned.id
        WHERE st.id = ${id}
      `
      return result[0] || null
    } catch (error) {
      console.error("getSupportTicketById error:", error)
      return null
    }
  }

  async updateSupportTicket(
    id: string,
    updates: {
      status?: string
      priority?: string
      assignedTo?: string
    },
  ) {
    try {
      await sql`
        UPDATE support_tickets SET
          status = ${updates.status || sql`status`},
          priority = ${updates.priority || sql`priority`},
          assigned_to = ${updates.assignedTo || sql`assigned_to`},
          resolved_at = ${updates.status === "resolved" ? sql`NOW()` : sql`resolved_at`},
          closed_at = ${updates.status === "closed" ? sql`NOW()` : sql`closed_at`},
          updated_at = NOW()
        WHERE id = ${id}
      `
      return await this.getSupportTicketById(id)
    } catch (error) {
      console.error("updateSupportTicket error:", error)
      return null
    }
  }

  async addSupportTicketMessage(ticketId: string, userId: string | null, message: string, isInternal = false) {
    try {
      const result = await sql`
        INSERT INTO support_ticket_messages (ticket_id, user_id, message, is_internal)
        VALUES (${ticketId}, ${userId}, ${message}, ${isInternal})
        RETURNING *
      `

      // Update ticket's updated_at timestamp
      await sql`UPDATE support_tickets SET updated_at = NOW() WHERE id = ${ticketId}`

      return result[0]
    } catch (error) {
      console.error("addSupportTicketMessage error:", error)
      throw error
    }
  }

  async getSupportTicketMessages(ticketId: string) {
    try {
      const result = await sql`
        SELECT 
          stm.*,
          u.name as user_name,
          u.email as user_email
        FROM support_ticket_messages stm
        LEFT JOIN users u ON stm.user_id = u.id
        WHERE stm.ticket_id = ${ticketId}
        ORDER BY stm.created_at ASC
    `
      return result
    } catch (error) {
      console.error("getSupportTicketMessages error:", error)
      return []
    }
  }

  async getSupportCategories() {
    try {
      const result = await sql`
      SELECT * FROM support_categories 
      WHERE is_active = true 
      ORDER BY sort_order, name
    `
      return result
    } catch (error) {
      console.error("getSupportCategories error:", error)
      return []
    }
  }

  async getSupportStatistics() {
    try {
      const result = await sql`
      SELECT 
        COUNT(*) as total_tickets,
        COUNT(CASE WHEN status = 'open' THEN 1 END) as open_tickets,
        COUNT(CASE WHEN status = 'in_progress' THEN 1 END) as in_progress_tickets,
        COUNT(CASE WHEN status = 'resolved' THEN 1 END) as resolved_tickets,
        COUNT(CASE WHEN status = 'closed' THEN 1 END) as closed_tickets,
        COUNT(CASE WHEN priority = 'urgent' THEN 1 END) as urgent_tickets,
        COUNT(CASE WHEN priority = 'high' THEN 1 END) as high_priority_tickets,
        AVG(EXTRACT(EPOCH FROM (resolved_at - created_at))/3600) as avg_resolution_time_hours
      FROM support_tickets
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
    `
      return result[0] || {}
    } catch (error) {
      console.error("getSupportStatistics error:", error)
      return {}
    }
  }

  // Events management methods
  async createEvent(event: Omit<Event, "id" | "createdAt" | "updatedAt">): Promise<Event> {
    try {
      const result = await sql`
        INSERT INTO events (
          title, description, type, status, date_event, time_event, duration, timezone,
          attendees, max_attendees, price, speaker_name, speaker_avatar, speaker_title,
          speaker_company, speaker_bio, topics, level, language, category,
          recording_available, recording_url, recording_views, materials_slides,
          materials_resources, created_by
        ) VALUES (
          ${event.title}, ${event.description}, ${event.type}, ${event.status},
          ${event.dateEvent}, ${event.timeEvent}, ${event.duration}, ${event.timezone},
          ${event.attendees}, ${event.maxAttendees}, ${event.price}, ${event.speaker.name},
          ${event.speaker.avatar || null}, ${event.speaker.title}, ${event.speaker.company},
          ${event.speaker.bio || null}, ${event.topics}, ${event.level}, ${event.language},
          ${event.category}, ${event.recording?.available || false}, ${event.recording?.url || null},
          ${event.recording?.views || 0}, ${event.materials?.slides || null},
          ${event.materials?.resources || null}, ${event.createdBy}
        ) RETURNING *
      `

      return this.mapDbEventToEvent(result[0])
    } catch (error) {
      console.error("createEvent error:", error)
      throw error
    }
  }

  // Events methods
  async getAllEvents() {
    try {
      const events = await this.query(`
        SELECT 
          e.*,
          u.name as creator_name,
          (SELECT COUNT(*) FROM event_registrations er WHERE er.event_id = e.id) as current_attendees
        FROM events e
        LEFT JOIN users u ON e.created_by = u.id
        ORDER BY e.start_date ASC
      `)
      return events
    } catch (error) {
      console.error("Error fetching events:", error)
      return []
    }
  }

  async getEventById(id: string) {
    try {
      const events = await this.query(
        `
        SELECT 
          e.*,
          u.name as creator_name,
          (SELECT COUNT(*) FROM event_registrations er WHERE er.event_id = e.id) as current_attendees
        FROM events e
        LEFT JOIN users u ON e.created_by = u.id
        WHERE e.id = $1
      `,
        [id],
      )
      return events[0] || null
    } catch (error) {
      console.error("Error fetching event:", error)
      return null
    }
  }

  async updateEvent(id: string, eventData: any) {
    try {
      const result = await this.query(
        `
        UPDATE events SET
          title = COALESCE($1, title),
          description = COALESCE($2, description),
          type = COALESCE($3, type),
          status = COALESCE($4, status),
          start_date = COALESCE($5, start_date),
          end_date = COALESCE($6, end_date),
          timezone = COALESCE($7, timezone),
          location = COALESCE($8, location),
          is_online = COALESCE($9, is_online),
          max_attendees = COALESCE($10, max_attendees),
          registration_required = COALESCE($11, registration_required),
          registration_deadline = COALESCE($12, registration_deadline),
          price = COALESCE($13, price),
          currency = COALESCE($14, currency),
          speaker_name = COALESCE($15, speaker_name),
          speaker_bio = COALESCE($16, speaker_bio),
          speaker_avatar = COALESCE($17, speaker_avatar),
          topics = COALESCE($18, topics),
          skill_level = COALESCE($19, skill_level),
          meeting_url = COALESCE($20, meeting_url),
          meeting_password = COALESCE($21, meeting_password),
          image_url = COALESCE($22, image_url),
          tags = COALESCE($23, tags),
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $24
        RETURNING *
      `,
        [
          eventData.title,
          eventData.description,
          eventData.type,
          eventData.status,
          eventData.startDate,
          eventData.endDate,
          eventData.timezone,
          eventData.location,
          eventData.isOnline,
          eventData.maxAttendees,
          eventData.registrationRequired,
          eventData.registrationDeadline,
          eventData.price,
          eventData.currency,
          eventData.speakerName,
          eventData.speakerBio,
          eventData.speakerAvatar,
          eventData.topics,
          eventData.skillLevel,
          eventData.meetingUrl,
          eventData.meetingPassword,
          eventData.imageUrl,
          eventData.tags,
          id,
        ],
      )
      return result[0] || null
    } catch (error) {
      console.error("Error updating event:", error)
      throw error
    }
  }

  async deleteEvent(id: string) {
    try {
      const result = await this.query(
        `
        DELETE FROM events WHERE id = $1 RETURNING id
      `,
        [id],
      )
      return result.length > 0
    } catch (error) {
      console.error("Error deleting event:", error)
      return false
    }
  }

  async registerForEvent(eventId: string, userId: string, email: string, name: string) {
    try {
      // Check if already registered
      const existing = await this.query(
        `
        SELECT id FROM event_registrations 
        WHERE event_id = $1 AND user_id = $2
      `,
        [eventId, userId],
      )

      if (existing.length > 0) {
        throw new Error("Already registered for this event")
      }

      const result = await this.query(
        `
        INSERT INTO event_registrations (event_id, user_id, email, name)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `,
        [eventId, userId, email, name],
      )

      // Update attendees count
      await this.query(
        `
        UPDATE events 
        SET attendees_count = (
          SELECT COUNT(*) FROM event_registrations WHERE event_id = $1
        )
        WHERE id = $1
      `,
        [eventId],
      )

      return result[0]
    } catch (error) {
      console.error("Error registering for event:", error)
      throw error
    }
  }

  async getEventRegistrations(eventId: string) {
    try {
      const registrations = await this.query(
        `
        SELECT 
          er.*,
          u.name as user_name,
          u.email as user_email
        FROM event_registrations er
        LEFT JOIN users u ON er.user_id = u.id
        WHERE er.event_id = $1
        ORDER BY er.registration_date DESC
      `,
        [eventId],
      )
      return registrations
    } catch (error) {
      console.error("Error fetching event registrations:", error)
      return []
    }
  }

  async getEventStatistics() {
    try {
      const stats = await this.query(`
        SELECT 
          COUNT(*) as total_events,
          COUNT(*) FILTER (WHERE status = 'upcoming') as upcoming_events,
          COUNT(*) FILTER (WHERE status = 'live') as live_events,
          COUNT(*) FILTER (WHERE status = 'ended') as ended_events,
          COALESCE(SUM(attendees_count), 0) as total_attendees,
          COALESCE(AVG(attendees_count), 0) as avg_attendees_per_event
        FROM events
      `)
      return stats[0] || {}
    } catch (error) {
      console.error("Error fetching event statistics:", error)
      return {}
    }
  }

  // Competition management methods
  async createCompetition(competition: {
    title: string
    description: string
    status: string
    startDate: string
    endDate: string
    maxParticipants: number
    prizePool: number
    entryFee: number
    duration: string
    category: string
    difficulty: string
    rules: string[]
    prizes: any[]
  }) {
    try {
      const result = await sql`
        INSERT INTO competitions (
          title, description, status, start_date, end_date, max_participants,
          prize_pool, entry_fee, duration, category, difficulty, rules, prizes
        ) VALUES (
          ${competition.title}, ${competition.description}, ${competition.status},
          ${competition.startDate}, ${competition.endDate}, ${competition.maxParticipants},
          ${competition.prizePool}, ${competition.entryFee}, ${competition.duration},
          ${competition.category}, ${competition.difficulty}, ${JSON.stringify(competition.rules)},
          ${JSON.stringify(competition.prizes)}
        ) RETURNING *
      `
      return this.mapDbCompetitionToCompetition(result[0])
    } catch (error) {
      console.error("createCompetition error:", error)
      throw error
    }
  }

  async getAllCompetitions() {
    try {
      const result = await sql`
        SELECT * FROM competitions ORDER BY created_at DESC
      `
      return result.map(this.mapDbCompetitionToCompetition)
    } catch (error) {
      console.error("getAllCompetitions error:", error)
      return []
    }
  }

  async getCompetitionById(id: string) {
    try {
      const result = await sql`
        SELECT * FROM competitions WHERE id = ${id}
      `
      return result.length > 0 ? this.mapDbCompetitionToCompetition(result[0]) : null
    } catch (error) {
      console.error("getCompetitionById error:", error)
      return null
    }
  }

  async updateCompetition(id: string, updates: any) {
    try {
      const setClause = []
      const values = []

      // Build dynamic update query
      if (updates.title) {
        setClause.push(`title = $${values.length + 1}`)
        values.push(updates.title)
      }
      if (updates.description) {
        setClause.push(`description = $${values.length + 1}`)
        values.push(updates.description)
      }
      if (updates.status) {
        setClause.push(`status = $${values.length + 1}`)
        values.push(updates.status)
      }
      if (updates.startDate) {
        setClause.push(`start_date = $${values.length + 1}`)
        values.push(updates.startDate)
      }
      if (updates.endDate) {
        setClause.push(`end_date = $${values.length + 1}`)
        values.push(updates.endDate)
      }
      if (updates.maxParticipants) {
        setClause.push(`max_participants = $${values.length + 1}`)
        values.push(updates.maxParticipants)
      }
      if (updates.prizePool) {
        setClause.push(`prize_pool = $${values.length + 1}`)
        values.push(updates.prizePool)
      }
      if (updates.entryFee) {
        setClause.push(`entry_fee = $${values.length + 1}`)
        values.push(updates.entryFee)
      }
      if (updates.category) {
        setClause.push(`category = $${values.length + 1}`)
        values.push(updates.category)
      }
      if (updates.difficulty) {
        setClause.push(`difficulty = $${values.length + 1}`)
        values.push(updates.difficulty)
      }
      if (updates.rules) {
        setClause.push(`rules = $${values.length + 1}`)
        values.push(JSON.stringify(updates.rules))
      }
      if (updates.prizes) {
        setClause.push(`prizes = $${values.length + 1}`)
        values.push(JSON.stringify(updates.prizes))
      }

      if (setClause.length === 0) return await this.getCompetitionById(id)

      await sql`
        UPDATE competitions SET 
          title = ${updates.title || sql`title`},
          description = ${updates.description || sql`description`},
          status = ${updates.status || sql`status`},
          start_date = ${updates.startDate || sql`start_date`},
          end_date = ${updates.endDate || sql`end_date`},
          max_participants = ${updates.maxParticipants || sql`max_participants`},
          prize_pool = ${updates.prizePool || sql`prize_pool`},
          entry_fee = ${updates.entryFee || sql`entry_fee`},
          category = ${updates.category || sql`category`},
          difficulty = ${updates.difficulty || sql`difficulty`},
          rules = ${updates.rules ? JSON.stringify(updates.rules) : sql`rules`},
          prizes = ${updates.prizes ? JSON.stringify(updates.prizes) : sql`prizes`},
          updated_at = NOW()
        WHERE id = ${id}
      `

      return await this.getCompetitionById(id)
    } catch (error) {
      console.error("updateCompetition error:", error)
      return null
    }
  }

  async deleteCompetition(id: string) {
    try {
      const result = await sql`DELETE FROM competitions WHERE id = ${id}`
      return result.count > 0
    } catch (error) {
      console.error("deleteCompetition error:", error)
      return false
    }
  }

  async getCompetitionParticipants(competitionId: string) {
    try {
      const result = await sql`
        SELECT * FROM competition_participants 
        WHERE competition_id = ${competitionId}
        ORDER BY rank ASC
      `
      return result
    } catch (error) {
      console.error("getCompetitionParticipants error:", error)
      return []
    }
  }

  // Helper method to map database competition to TypeScript type
  private mapDbCompetitionToCompetition(dbCompetition: any) {
    return {
      id: dbCompetition.id.toString(),
      title: dbCompetition.title,
      description: dbCompetition.description,
      status: dbCompetition.status,
      startDate: dbCompetition.start_date,
      endDate: dbCompetition.end_date,
      participants: dbCompetition.participants || 0,
      maxParticipants: dbCompetition.max_participants,
      prizePool: Number.parseFloat(dbCompetition.prize_pool),
      entryFee: Number.parseFloat(dbCompetition.entry_fee),
      duration: dbCompetition.duration,
      category: dbCompetition.category,
      difficulty: dbCompetition.difficulty,
      rules: dbCompetition.rules || [],
      prizes: dbCompetition.prizes || [],
      createdAt: dbCompetition.created_at,
      updatedAt: dbCompetition.updated_at,
    }
  }

  // Helper methods to map database results to TypeScript types
  private mapDbUserToUser(dbUser: any): User {
    const user: User = {
      id: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      password: dbUser.password,
      avatarUrl: dbUser.avatar_url,
      investmentExperience: dbUser.investment_experience,
      riskTolerance: dbUser.risk_tolerance,
      createdAt: new Date(dbUser.created_at),
      kycStatus: dbUser.kyc_status,
      isAdmin: dbUser.is_admin || false,
    }

    // Add KYC data if it exists
    if (dbUser.first_name) {
      user.kycData = {
        firstName: dbUser.first_name,
        lastName: dbUser.last_name,
        dateOfBirth: dbUser.date_of_birth,
        nationality: dbUser.nationality,
        countryOfResidence: dbUser.country_of_residence,
        documentType: dbUser.document_type,
        documentNumber: dbUser.document_number,
        documentIssueDate: dbUser.document_issue_date,
        documentExpiryDate: dbUser.document_expiry_date,
        documentIssuingCountry: dbUser.document_issuing_country,
        streetAddress: dbUser.street_address,
        city: dbUser.city,
        postalCode: dbUser.postal_code,
        country: dbUser.country,
        addressProofType: dbUser.address_proof_type,
        addressProofFile: dbUser.address_proof_file,
        employmentStatus: dbUser.employment_status,
        occupation: dbUser.occupation,
        employer: dbUser.employer,
        annualIncome: dbUser.annual_income,
        sourceOfFunds: dbUser.source_of_funds,
        sourceOfFundsDetails: dbUser.source_of_funds_details,
        investmentPurpose: dbUser.investment_purpose,
        expectedInvestmentAmount: dbUser.expected_investment_amount,
        isPEP: dbUser.is_pep,
        pepDetails: dbUser.pep_details,
        isBeneficialOwner: dbUser.is_beneficial_owner,
        beneficialOwnerDetails: dbUser.beneficial_owner_details,
        sanctionsCheck: dbUser.sanctions_check,
        termsAccepted: dbUser.terms_accepted,
        privacyPolicyAccepted: dbUser.privacy_policy_accepted,
        marketingConsent: dbUser.marketing_consent,
        submittedAt: new Date(dbUser.submitted_at),
        reviewedAt: dbUser.reviewed_at ? new Date(dbUser.reviewed_at) : undefined,
        reviewedBy: dbUser.reviewed_by,
        rejectionReason: dbUser.rejection_reason,
      }
    }

    return user
  }

  private mapDbPageToPage(dbPage: any): AdminPage {
    return {
      id: dbPage.id,
      title: dbPage.title,
      slug: dbPage.slug,
      content: dbPage.content,
      metaDescription: dbPage.meta_description,
      isPublished: dbPage.is_published,
      createdAt: new Date(dbPage.created_at),
      updatedAt: new Date(dbPage.updated_at),
      createdBy: dbPage.created_by,
    }
  }

  private mapDbNewsToNews(dbNews: any): AdminNewsArticle {
    return {
      id: dbNews.id,
      title: dbNews.title,
      slug: dbNews.slug,
      content: dbNews.content,
      summary: dbNews.summary,
      imageUrl: dbNews.image_url,
      category: dbNews.category,
      tags: dbNews.tags || [],
      isPublished: dbNews.is_published,
      publishedAt: dbNews.published_at ? new Date(dbNews.published_at) : undefined,
      createdAt: new Date(dbNews.created_at),
      updatedAt: new Date(dbNews.updated_at),
      createdBy: dbNews.created_by,
      author: dbNews.author,
    }
  }

  private mapDbEventToEvent(dbEvent: any): Event {
    return {
      id: dbEvent.id.toString(),
      title: dbEvent.title,
      description: dbEvent.description,
      type: dbEvent.type,
      status: dbEvent.status,
      dateEvent: dbEvent.date_event,
      timeEvent: dbEvent.time_event,
      duration: dbEvent.duration,
      timezone: dbEvent.timezone,
      attendees: dbEvent.attendees,
      maxAttendees: dbEvent.max_attendees,
      price: Number.parseFloat(dbEvent.price),
      speaker: {
        name: dbEvent.speaker_name,
        avatar: dbEvent.speaker_avatar,
        title: dbEvent.speaker_title,
        company: dbEvent.speaker_company,
        bio: dbEvent.speaker_bio,
      },
      topics: dbEvent.topics || [],
      level: dbEvent.level,
      language: dbEvent.language,
      category: dbEvent.category,
      recording: {
        available: dbEvent.recording_available,
        url: dbEvent.recording_url,
        views: dbEvent.recording_views,
      },
      materials: {
        slides: dbEvent.materials_slides,
        resources: dbEvent.materials_resources || [],
      },
      createdAt: new Date(dbEvent.created_at),
      updatedAt: new Date(dbEvent.updated_at),
      createdBy: dbEvent.created_by,
    }
  }

  // Event management methods
  static async createEvent(eventData: any) {
    try {
      const [event] = await sql`
        INSERT INTO events (
          title, description, event_type, event_date, 
          max_attendees, speaker_name, speaker_bio, 
          speaker_avatar, location, is_online, created_by
        )
        VALUES (
          ${eventData.title}, ${eventData.description}, ${eventData.eventType},
          ${eventData.eventDate}, ${eventData.maxAttendees}, ${eventData.speakerName},
          ${eventData.speakerBio}, ${eventData.speakerAvatar}, ${eventData.location},
          ${eventData.isOnline}, ${eventData.createdBy}
        )
        RETURNING *
      `
      return event
    } catch (error) {
      console.error("Error creating event:", error)
      throw error
    }
  }

  static async updateEvent(id: string, eventData: any) {
    try {
      const [event] = await sql`
        UPDATE events 
        SET 
          title = ${eventData.title},
          description = ${eventData.description},
          event_type = ${eventData.eventType},
          event_date = ${eventData.eventDate},
          max_attendees = ${eventData.maxAttendees},
          speaker_name = ${eventData.speakerName},
          speaker_bio = ${eventData.speakerBio},
          speaker_avatar = ${eventData.speakerAvatar},
          location = ${eventData.location},
          is_online = ${eventData.isOnline},
          updated_at = NOW()
        WHERE id = ${id}
        RETURNING *
      `
      return event
    } catch (error) {
      console.error("Error updating event:", error)
      throw error
    }
  }

  static async deleteEvent(id: string) {
    try {
      await sql`DELETE FROM event_registrations WHERE event_id = ${id}`
      await sql`DELETE FROM events WHERE id = ${id}`
      return true
    } catch (error) {
      console.error("Error deleting event:", error)
      throw error
    }
  }

  static async registerForEvent(eventId: string, userId: string) {
    try {
      const [registration] = await sql`
        INSERT INTO event_registrations (event_id, user_id, registered_at)
        VALUES (${eventId}, ${userId}, NOW())
        ON CONFLICT (event_id, user_id) DO NOTHING
        RETURNING *
      `
      return registration
    } catch (error) {
      console.error("Error registering for event:", error)
      throw error
    }
  }
}

export const db = Database.getInstance()

// Export function to get database instance
export const getDatabase = () => db

export default Database
</merged>
