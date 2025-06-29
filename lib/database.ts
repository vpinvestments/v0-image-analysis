import { Pool } from "pg"

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
})

export class Database {
  private pool: Pool

  constructor() {
    this.pool = pool
  }

  async query(text: string, params?: any[]) {
    const client = await this.pool.connect()
    try {
      const result = await client.query(text, params)
      return result
    } finally {
      client.release()
    }
  }

  // User Management
  async createUser(userData: {
    email: string
    password: string
    name?: string
    phone?: string
    country?: string
    referralCode?: string
  }) {
    const { email, password, name, phone, country, referralCode } = userData
    const result = await this.query(
      `INSERT INTO users (email, password, name, phone, country, referral_code, created_at, updated_at) 
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW()) 
       RETURNING id, email, name, phone, country, created_at`,
      [email, password, name, phone, country, referralCode],
    )
    return result.rows[0]
  }

  async getUserByEmail(email: string) {
    const result = await this.query("SELECT * FROM users WHERE email = $1", [email])
    return result.rows[0]
  }

  async getUserById(id: string) {
    const result = await this.query("SELECT * FROM users WHERE id = $1", [id])
    return result.rows[0]
  }

  async updateUser(id: string, updates: any) {
    const fields = Object.keys(updates)
    const values = Object.values(updates)
    const setClause = fields.map((field, index) => `${field} = $${index + 2}`).join(", ")

    const result = await this.query(`UPDATE users SET ${setClause}, updated_at = NOW() WHERE id = $1 RETURNING *`, [
      id,
      ...values,
    ])
    return result.rows[0]
  }

  async getAllUsers(limit = 50, offset = 0) {
    const result = await this.query(
      "SELECT id, email, name, phone, country, kyc_status, is_verified, created_at FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2",
      [limit, offset],
    )
    return result.rows
  }

  // KYC Management
  async submitKYC(
    userId: string,
    kycData: {
      firstName: string
      lastName: string
      dateOfBirth: string
      nationality: string
      address: string
      city: string
      postalCode: string
      country: string
      idType: string
      idNumber: string
      idFrontImage: string
      idBackImage: string
      addressProofImage: string
      selfieImage: string
    },
  ) {
    const result = await this.query(
      `INSERT INTO kyc_submissions (
        user_id, first_name, last_name, date_of_birth, nationality, 
        address, city, postal_code, country, id_type, id_number,
        id_front_image, id_back_image, address_proof_image, selfie_image,
        status, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, 'pending', NOW(), NOW())
      RETURNING *`,
      [
        userId,
        kycData.firstName,
        kycData.lastName,
        kycData.dateOfBirth,
        kycData.nationality,
        kycData.address,
        kycData.city,
        kycData.postalCode,
        kycData.country,
        kycData.idType,
        kycData.idNumber,
        kycData.idFrontImage,
        kycData.idBackImage,
        kycData.addressProofImage,
        kycData.selfieImage,
      ],
    )

    // Update user KYC status
    await this.query("UPDATE users SET kyc_status = $1 WHERE id = $2", ["pending", userId])

    return result.rows[0]
  }

  async getKYCByUserId(userId: string) {
    const result = await this.query(
      "SELECT * FROM kyc_submissions WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1",
      [userId],
    )
    return result.rows[0]
  }

  async updateKYCStatus(userId: string, status: string, adminNotes?: string) {
    await this.query("UPDATE users SET kyc_status = $1 WHERE id = $2", [status, userId])

    const result = await this.query(
      "UPDATE kyc_submissions SET status = $1, admin_notes = $2, updated_at = NOW() WHERE user_id = $3 RETURNING *",
      [status, adminNotes, userId],
    )
    return result.rows[0]
  }

  // Support Ticket Management
  async createSupportTicket(ticketData: {
    userId?: string
    email: string
    name: string
    subject: string
    message: string
    category: string
    priority: string
  }) {
    const ticketNumber = `TK-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`

    const result = await this.query(
      `INSERT INTO support_tickets (
        ticket_number, user_id, email, name, subject, message, category, priority, status, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'open', NOW(), NOW())
      RETURNING *`,
      [
        ticketNumber,
        ticketData.userId,
        ticketData.email,
        ticketData.name,
        ticketData.subject,
        ticketData.message,
        ticketData.category,
        ticketData.priority,
      ],
    )
    return result.rows[0]
  }

  async getSupportTicketById(ticketId: string) {
    const result = await this.query("SELECT * FROM support_tickets WHERE id = $1", [ticketId])
    return result.rows[0]
  }

  async getAllSupportTickets(limit = 50, offset = 0, filters?: { status?: string; priority?: string }) {
    let query = "SELECT * FROM support_tickets"
    const params: any[] = []
    const conditions: string[] = []

    if (filters?.status) {
      conditions.push(`status = $${params.length + 1}`)
      params.push(filters.status)
    }

    if (filters?.priority) {
      conditions.push(`priority = $${params.length + 1}`)
      params.push(filters.priority)
    }

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(" AND ")}`
    }

    query += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
    params.push(limit, offset)

    const result = await this.query(query, params)
    return result.rows
  }

  async getUserSupportTickets(userId: string, email: string) {
    const result = await this.query(
      "SELECT * FROM support_tickets WHERE user_id = $1 OR email = $2 ORDER BY created_at DESC",
      [userId, email],
    )
    return result.rows
  }

  async updateSupportTicket(ticketId: string, updates: { status?: string; priority?: string; assigned_to?: string }) {
    const fields = Object.keys(updates)
    const values = Object.values(updates)
    const setClause = fields.map((field, index) => `${field} = $${index + 2}`).join(", ")

    const result = await this.query(
      `UPDATE support_tickets SET ${setClause}, updated_at = NOW() WHERE id = $1 RETURNING *`,
      [ticketId, ...values],
    )
    return result.rows[0]
  }

  async addSupportTicketMessage(
    ticketId: string,
    userId: string | null,
    message: string,
    isInternal = false,
    adminName?: string,
  ) {
    const result = await this.query(
      `INSERT INTO support_messages (ticket_id, user_id, message, is_internal, admin_name, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING *`,
      [ticketId, userId, message, isInternal, adminName],
    )

    // Update ticket's updated_at timestamp
    await this.query("UPDATE support_tickets SET updated_at = NOW() WHERE id = $1", [ticketId])

    return result.rows[0]
  }

  async getSupportTicketMessages(ticketId: string) {
    const result = await this.query("SELECT * FROM support_messages WHERE ticket_id = $1 ORDER BY created_at ASC", [
      ticketId,
    ])
    return result.rows
  }

  async getSupportStatistics() {
    const result = await this.query(`
      SELECT 
        COUNT(*) as total_tickets,
        COUNT(CASE WHEN status = 'open' THEN 1 END) as open_tickets,
        COUNT(CASE WHEN status = 'in_progress' THEN 1 END) as in_progress_tickets,
        COUNT(CASE WHEN status = 'resolved' THEN 1 END) as resolved_tickets,
        COUNT(CASE WHEN status = 'closed' THEN 1 END) as closed_tickets,
        COUNT(CASE WHEN priority = 'urgent' THEN 1 END) as urgent_tickets,
        COUNT(CASE WHEN priority = 'high' THEN 1 END) as high_priority_tickets
      FROM support_tickets
    `)
    return result.rows[0]
  }

  // Portfolio Management
  async createPortfolioTransaction(
    userId: string,
    transaction: {
      symbol: string
      type: "buy" | "sell"
      quantity: number
      price: number
      fee?: number
      notes?: string
    },
  ) {
    const result = await this.query(
      `INSERT INTO portfolio_transactions (user_id, symbol, type, quantity, price, fee, notes, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
       RETURNING *`,
      [
        userId,
        transaction.symbol,
        transaction.type,
        transaction.quantity,
        transaction.price,
        transaction.fee || 0,
        transaction.notes,
      ],
    )
    return result.rows[0]
  }

  async getPortfolioTransactions(userId: string) {
    const result = await this.query(
      "SELECT * FROM portfolio_transactions WHERE user_id = $1 ORDER BY created_at DESC",
      [userId],
    )
    return result.rows
  }

  async getPortfolioSummary(userId: string) {
    const result = await this.query(
      `
      SELECT 
        symbol,
        SUM(CASE WHEN type = 'buy' THEN quantity ELSE -quantity END) as total_quantity,
        AVG(CASE WHEN type = 'buy' THEN price END) as avg_buy_price,
        SUM(CASE WHEN type = 'buy' THEN quantity * price ELSE -quantity * price END) as total_invested
      FROM portfolio_transactions 
      WHERE user_id = $1 
      GROUP BY symbol
      HAVING SUM(CASE WHEN type = 'buy' THEN quantity ELSE -quantity END) > 0
    `,
      [userId],
    )
    return result.rows
  }

  // File Upload
  async saveFile(fileName: string, fileData: string, fileType: string, userId?: string) {
    const result = await this.query(
      `INSERT INTO uploaded_files (file_name, file_data, file_type, user_id, created_at)
       VALUES ($1, $2, $3, $4, NOW())
       RETURNING id, file_name, file_type, created_at`,
      [fileName, fileData, fileType, userId],
    )
    return result.rows[0]
  }

  async getFile(fileId: string) {
    const result = await this.query("SELECT * FROM uploaded_files WHERE id = $1", [fileId])
    return result.rows[0]
  }

  // Admin functions
  async isAdmin(userId: string) {
    const result = await this.query("SELECT is_admin FROM users WHERE id = $1", [userId])
    return result.rows[0]?.is_admin || false
  }

  async makeAdmin(userId: string) {
    const result = await this.query("UPDATE users SET is_admin = true WHERE id = $1 RETURNING *", [userId])
    return result.rows[0]
  }
}

// Create singleton instance
export const db = new Database()

// Export helper function for backwards compatibility
export function getDatabase(): Database {
  return db
}

// Export the Database class
