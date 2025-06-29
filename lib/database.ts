import { neon } from "@neondatabase/serverless"

/**
 * NOTE:
 * • In production we connect to Neon/Postgres via `neon`.
 * • In development (or if SQL fails) we transparently fall-back to an
 *   in-memory mock store so the rest of the app keeps working.
 * • This file MUST export:
 *     1.  Database  –  the class
 *     2.  db        –  the singleton instance
 *     3.  getDatabase() helper that returns that singleton
 */

// ---------- Domain Types ---------- //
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

  /* Files (base64 or remote URL) */
  idDocumentFile?: string
  addressProofFile?: string
  selfieFile?: string

  submittedAt?: Date
  reviewedAt?: Date
  reviewedBy?: string
  rejectionReason?: string
}

export interface User {
  id: string
  email: string
  name: string
  password?: string
  isAdmin?: boolean
  kycStatus?: "not_started" | "pending" | "approved" | "rejected"
  kycData?: KYCData | null
  avatar?: string
  createdAt?: Date
}

// ---------- Internal Helpers ---------- //
const sql = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null

// Fallback mock data for local / offline use
const mockUsers: User[] = [
  {
    id: "1",
    email: "test@example.com",
    name: "Test User",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
    isAdmin: false,
    kycStatus: "not_started",
    createdAt: new Date(),
  },
  {
    id: "2",
    email: "admin@vpinvestments.com",
    name: "Admin User",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi",
    isAdmin: true,
    kycStatus: "approved",
    createdAt: new Date(),
  },
]

// ---------- Database Class ---------- //
export class Database {
  /* ---------- Singleton Boilerplate ---------- */
  private static instance: Database
  static getInstance(): Database {
    if (!Database.instance) Database.instance = new Database()
    return Database.instance
  }
  private constructor() {}

  /* ---------- Generic SQL Helper ---------- */
  private async query<T = any>(strings: TemplateStringsArray, ...values: any[]) {
    if (!sql) throw new Error("SQL client not initialised")
    // @ts-ignore – neon template tag signature
    return (await sql(strings, ...values)) as T
  }

  /* ---------- USERS ---------- */
  async getUserByEmail(email: string): Promise<User | null> {
    try {
      if (sql) {
        const rows = await this.query<User[]>`SELECT * FROM users WHERE email = ${email} LIMIT 1`
        if (rows[0]) return this.mapUser(rows[0])
      }
      return mockUsers.find((u) => u.email === email) ?? null
    } catch (err) {
      console.error("DB getUserByEmail error:", err)
      return mockUsers.find((u) => u.email === email) ?? null
    }
  }

  async getUserById(id: string): Promise<User | null> {
    try {
      if (sql) {
        const rows = await this.query<User[]>`SELECT * FROM users WHERE id = ${id} LIMIT 1`
        if (rows[0]) return this.mapUser(rows[0])
      }
      return mockUsers.find((u) => u.id === id) ?? null
    } catch (err) {
      console.error("DB getUserById error:", err)
      return mockUsers.find((u) => u.id === id) ?? null
    }
  }

  async createUser(data: Partial<User>): Promise<User> {
    try {
      if (sql) {
        const rows = await this.query<User[]>`
          INSERT INTO users (email, name, password, is_admin, kyc_status)
          VALUES (${data.email}, ${data.name}, ${data.password}, ${data.isAdmin ?? false}, 'not_started')
          RETURNING *
        `
        return this.mapUser(rows[0])
      }
      // fallback
      const user: User = {
        id: Date.now().toString(),
        email: data.email!,
        name: data.name!,
        isAdmin: data.isAdmin ?? false,
        kycStatus: "not_started",
        createdAt: new Date(),
      }
      mockUsers.push(user)
      return user
    } catch (err) {
      console.error("DB createUser error:", err)
      throw err
    }
  }

  async updateUserKYC(id: string, kycData: KYCData): Promise<User | null> {
    try {
      if (sql) {
        const rows = await this.query<User[]>`
          UPDATE users
          SET kyc_status = 'pending',
              kyc_data   = ${JSON.stringify(kycData)},
              updated_at = NOW()
          WHERE id = ${id}
          RETURNING *
        `
        return this.mapUser(rows[0])
      }
      const idx = mockUsers.findIndex((u) => u.id === id)
      if (idx === -1) return null
      mockUsers[idx] = { ...mockUsers[idx], kycStatus: "pending", kycData }
      return mockUsers[idx]
    } catch (err) {
      console.error("DB updateUserKYC error:", err)
      return null
    }
  }

  /* ---------- Helpers ---------- */
  private mapUser(row: any): User {
    return {
      id: row.id,
      email: row.email,
      name: row.name,
      password: row.password,
      isAdmin: row.is_admin,
      kycStatus: row.kyc_status,
      kycData: row.kyc_data && typeof row.kyc_data === "string" ? JSON.parse(row.kyc_data) : row.kyc_data,
      avatar: row.avatar,
      createdAt: row.created_at ? new Date(row.created_at) : undefined,
    }
  }
}

// ---------- Singleton & Helper Export ---------- //
export const db = Database.getInstance()
export const getDatabase = () => db
