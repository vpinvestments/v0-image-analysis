/**
 * Lightweight, compile-safe database helper.
 * – Keeps all existing type definitions so other modules continue to type-check
 * – Provides a minimal singleton that you can extend later
 * – Exposes the named exports `db`  and  `getDatabase`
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
/*  🗄️  Minimal Database singleton                                            */
/* -------------------------------------------------------------------------- */

class Database {
  private static _instance: Database
  private constructor() {}

  static getInstance() {
    if (!Database._instance) Database._instance = new Database()
    return Database._instance
  }

  /** Generic parameter-ised query helper. */
  async query<T = any>(strings: TemplateStringsArray, ...params: any[]): Promise<T[]> {
    // neon() returns a tagged-template fn, so we call it the same way
    // Note: cast because neon’s generic is `any`
    // eslint-disable-next-line @typescript-eslint/return-await
    return (sql as any)(strings, ...params) as Promise<T[]>
  }
}

/* -------------------------------------------------------------------------- */
/*  🔑  Required named exports                                                */
/* -------------------------------------------------------------------------- */

export const db = Database.getInstance()
export const getDatabase = () => db
export default Database

/* -------------------------------------------------------------------------- */
/*  🌐  Re-export Database as a named export                                  */
/* -------------------------------------------------------------------------- */

export { Database }
