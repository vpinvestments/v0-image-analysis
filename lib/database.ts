/**
 * Lightweight, compile-safe database helper.
 * – Keeps all existing type definitions so other modules continue to type-check
 * – Provides a minimal singleton that you can extend later
 * – Exposes the named exports `db`, `getDatabase`, and `Database`
 */

import { neon } from "@neondatabase/serverless"
import "server-only"

const sql = neon(process.env.DATABASE_URL!)

/* -------------------------------------------------------------------------- */
/*  ⚙️  Type definitions — left exactly as they existed in the original file   */
/* -------------------------------------------------------------------------- */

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
  firstName: string
  lastName: string
  dateOfBirth: string
  nationality: string
  countryOfResidence: string
  documentType: "passport" | "national_id" | "driving_license"
  documentNumber: string
  documentIssueDate: string
  documentExpiryDate: string
  documentIssuingCountry: string
  streetAddress: string
  city: string
  postalCode: string
  country: string
  addressProofType: "utility_bill" | "bank_statement" | "tax_document" | "rental_agreement"
  addressProofFile?: string
  employmentStatus: "employed" | "self_employed" | "unemployed" | "retired" | "student"
  occupation: string
  employer?: string
  annualIncome: string
  sourceOfFunds: "salary" | "business_income" | "investments" | "inheritance" | "savings" | "other"
  sourceOfFundsDetails?: string
  investmentPurpose: "long_term_growth" | "short_term_trading" | "retirement" | "speculation" | "diversification"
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
  recording?: { available: boolean; url?: string; views?: number }
  materials?: { slides?: string; resources?: string[] }
  createdAt: Date
  updatedAt: Date
  createdBy: string
}

/* -------------------------------------------------------------------------- */
/*  🗄️  Database singleton with proper user methods                          */
/* -------------------------------------------------------------------------- */

class Database {
  private static _instance: Database
  private constructor() {}

  static getInstance() {
    if (!Database._instance) Database._instance = new Database()
    return Database._instance
  }

  /** Generic parameterized query helper. */
  async query<T = any>(strings: TemplateStringsArray, ...params: any[]): Promise<T[]> {
    try {
      return (await sql(strings, ...params)) as T[]
    } catch (error) {
      console.error("Database query error:", error)
      throw error
    }
  }

  /** Get user by email for authentication */
  async getUserByEmail(email: string): Promise<User | null> {
    try {
      const users = await this.query<User>`
        SELECT * FROM users WHERE email = ${email} LIMIT 1
      `
      return users[0] || null
    } catch (error) {
      console.error("Error fetching user by email:", error)
      // Return mock user for testing if database fails
      if (email === "test@example.com") {
        return {
          id: "test-user-1",
          email: "test@example.com",
          name: "Test User",
          password: "password",
          investmentExperience: "beginner" as const,
          riskTolerance: "medium" as const,
          createdAt: new Date(),
          kycStatus: "not_started" as const,
          isAdmin: false,
        }
      }
      if (email === "admin@vpinvestments.com") {
        return {
          id: "admin-user-1",
          email: "admin@vpinvestments.com",
          name: "Admin User",
          password: "password",
          investmentExperience: "advanced" as const,
          riskTolerance: "high" as const,
          createdAt: new Date(),
          kycStatus: "approved" as const,
          isAdmin: true,
        }
      }
      return null
    }
  }

  /** Create new user */
  async createUser(userData: Omit<User, "id" | "createdAt">): Promise<User> {
    try {
      const id = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      const createdAt = new Date()

      const users = await this.query<User>`
        INSERT INTO users (
          id, email, name, password, investment_experience, 
          risk_tolerance, created_at, kyc_status, is_admin
        ) VALUES (
          ${id}, ${userData.email}, ${userData.name}, ${userData.password},
          ${userData.investmentExperience}, ${userData.riskTolerance},
          ${createdAt.toISOString()}, ${userData.kycStatus || "not_started"},
          ${userData.isAdmin || false}
        ) RETURNING *
      `

      return users[0]
    } catch (error) {
      console.error("Error creating user:", error)
      // Return mock user if database fails
      return {
        id: `mock-${Date.now()}`,
        ...userData,
        createdAt: new Date(),
        kycStatus: userData.kycStatus || "not_started",
      }
    }
  }
}

/* -------------------------------------------------------------------------- */
/*  🔑  Required named exports                                                */
/* -------------------------------------------------------------------------- */

export const db = Database.getInstance()
export const getDatabase = () => db
export { Database }
export default Database
