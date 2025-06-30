import { neon } from "@neondatabase/serverless"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set")
}

export const sql = neon(process.env.DATABASE_URL)

export async function testConnection() {
  try {
    const result = await sql`SELECT 1 as test`
    console.log("✅ Database connection successful")
    return true
  } catch (error) {
    console.error("❌ Database connection failed:", error)
    return false
  }
}

export interface User {
  id: string
  email: string
  name: string
  password?: string
  is_admin?: boolean
  isAdmin?: boolean
  kyc_status?: string
  kycStatus?: string
  created_at?: string
  createdAt?: string
}

export interface SupportTicket {
  id: string
  ticket_number: string
  user_id?: string
  email: string
  name: string
  user_name?: string
  user_email?: string
  subject: string
  message: string
  category: string
  priority: string
  status: string
  assigned_to?: string
  created_at: string
  updated_at: string
}

export interface CreateSupportTicketData {
  userId?: string
  email: string
  name: string
  subject: string
  message: string
  category: string
  priority: string
}

export interface CreateSupportMessageData {
  ticketId: string
  message: string
  isInternal?: boolean
  userId?: string
  userName?: string
  adminName?: string
}

export interface SupportMessage {
  id: string
  ticket_id: string
  message: string
  is_internal: boolean
  user_id?: string
  user_name?: string
  admin_name?: string
  created_at: string
}

export class Database {
  async getUserById(id: string): Promise<User | null> {
    try {
      console.log("🗄️ DB: Getting user by ID:", id)
      const result = await sql`
        SELECT id, email, name, is_admin as "isAdmin", kyc_status as "kycStatus", created_at as "createdAt"
        FROM users 
        WHERE id = ${id}
      `

      if (result.length === 0) {
        console.log("🗄️ DB: User not found:", id)
        return null
      }

      const user = result[0] as User
      console.log("🗄️ DB: ✅ User found:", user.email)
      return user
    } catch (error) {
      console.error("🗄️ DB: Error getting user by ID:", error)
      return null
    }
  }

  async getUserByEmail(email: string): Promise<User | null> {
    try {
      console.log("🗄️ DB: Getting user by email:", email)
      const result = await sql`
        SELECT id, email, name, password, is_admin as "isAdmin", kyc_status as "kycStatus", created_at as "createdAt"
        FROM users 
        WHERE email = ${email}
      `

      if (result.length === 0) {
        console.log("🗄️ DB: User not found:", email)
        return null
      }

      const user = result[0] as User
      console.log("🗄️ DB: ✅ User found:", user.email)
      return user
    } catch (error) {
      console.error("🗄️ DB: Error getting user by email:", error)
      return null
    }
  }

  async createUser(userData: { email: string; name: string; password: string }): Promise<User> {
    try {
      console.log("🗄️ DB: Creating user:", userData.email)
      const result = await sql`
        INSERT INTO users (email, name, password, is_admin, kyc_status)
        VALUES (${userData.email}, ${userData.name}, ${userData.password}, false, 'not_started')
        RETURNING id, email, name, is_admin as "isAdmin", kyc_status as "kycStatus", created_at as "createdAt"
      `

      const user = result[0] as User
      console.log("🗄️ DB: ✅ User created:", user.email)
      return user
    } catch (error) {
      console.error("🗄️ DB: Error creating user:", error)
      throw error
    }
  }

  async getUserSupportTickets(userId?: string, email?: string): Promise<SupportTicket[]> {
    try {
      console.log("🗄️ DB: Getting support tickets for user:", userId, email)

      if (!userId && !email) {
        console.log("🗄️ DB: No user ID or email provided")
        return []
      }

      let result
      if (userId && email) {
        result = await sql`
          SELECT 
            id, ticket_number, user_id, email, name,
            email as user_email, name as user_name,
            subject, message, category, priority, status,
            assigned_to, created_at, updated_at
          FROM support_tickets 
          WHERE user_id = ${userId} OR email = ${email}
          ORDER BY created_at DESC
        `
      } else if (userId) {
        result = await sql`
          SELECT 
            id, ticket_number, user_id, email, name,
            email as user_email, name as user_name,
            subject, message, category, priority, status,
            assigned_to, created_at, updated_at
          FROM support_tickets 
          WHERE user_id = ${userId}
          ORDER BY created_at DESC
        `
      } else {
        result = await sql`
          SELECT 
            id, ticket_number, user_id, email, name,
            email as user_email, name as user_name,
            subject, message, category, priority, status,
            assigned_to, created_at, updated_at
          FROM support_tickets 
          WHERE email = ${email}
          ORDER BY created_at DESC
        `
      }

      console.log("🗄️ DB: ✅ Found", result.length, "support tickets")
      return result as SupportTicket[]
    } catch (error) {
      console.error("🗄️ DB: Error getting user support tickets:", error)
      throw error
    }
  }

  async getAllSupportTickets(): Promise<SupportTicket[]> {
    try {
      console.log("🗄️ DB: Getting all support tickets")
      const result = await sql`
        SELECT 
          id, ticket_number, user_id, email, name,
          email as user_email, name as user_name,
          subject, message, category, priority, status,
          assigned_to, created_at, updated_at
        FROM support_tickets 
        ORDER BY created_at DESC
      `

      console.log("🗄️ DB: ✅ Found", result.length, "support tickets")
      return result as SupportTicket[]
    } catch (error) {
      console.error("🗄️ DB: Error getting all support tickets:", error)
      throw error
    }
  }

  async getSupportTicketById(ticketId: string): Promise<SupportTicket | null> {
    try {
      console.log("🗄️ DB: Getting support ticket by ID:", ticketId)
      const result = await sql`
        SELECT 
          id, ticket_number, user_id, email, name,
          email as user_email, name as user_name,
          subject, message, category, priority, status,
          assigned_to, created_at, updated_at
        FROM support_tickets 
        WHERE id = ${ticketId}
      `

      if (result.length === 0) {
        console.log("🗄️ DB: Support ticket not found:", ticketId)
        return null
      }

      const ticket = result[0] as SupportTicket
      console.log("🗄️ DB: ✅ Support ticket found:", ticket.ticket_number)
      return ticket
    } catch (error) {
      console.error("🗄️ DB: Error getting support ticket by ID:", error)
      throw error
    }
  }

  async createSupportTicket(data: CreateSupportTicketData): Promise<SupportTicket> {
    try {
      console.log("🗄️ DB: Creating support ticket:", data.subject)

      // Generate unique ticket number
      const timestamp = Date.now()
      const ticketNumber = `TK-${new Date().getFullYear()}-${timestamp.toString().slice(-6)}`

      const result = await sql`
        INSERT INTO support_tickets (
          ticket_number, user_id, email, name, subject, message, category, priority, status
        )
        VALUES (
          ${ticketNumber}, 
          ${data.userId || null}, 
          ${data.email}, 
          ${data.name}, 
          ${data.subject}, 
          ${data.message}, 
          ${data.category}, 
          ${data.priority}, 
          'open'
        )
        RETURNING 
          id, ticket_number, user_id, email, name,
          email as user_email, name as user_name,
          subject, message, category, priority, status,
          assigned_to, created_at, updated_at
      `

      const ticket = result[0] as SupportTicket
      console.log("🗄️ DB: ✅ Support ticket created:", ticket.ticket_number)
      return ticket
    } catch (error) {
      console.error("🗄️ DB: Error creating support ticket:", error)
      throw error
    }
  }

  async getSupportTicketMessages(ticketId: string): Promise<SupportMessage[]> {
    try {
      console.log("🗄️ DB: Getting messages for ticket:", ticketId)
      const result = await sql`
        SELECT 
          id, ticket_id, message, is_internal, user_id, user_name, admin_name, created_at
        FROM support_messages 
        WHERE ticket_id = ${ticketId}
        ORDER BY created_at ASC
      `

      console.log("🗄️ DB: ✅ Found", result.length, "messages for ticket")
      return result as SupportMessage[]
    } catch (error) {
      console.error("🗄️ DB: Error getting support ticket messages:", error)
      throw error
    }
  }

  async getSupportMessages(ticketId: string): Promise<SupportMessage[]> {
    return this.getSupportTicketMessages(ticketId)
  }

  async createSupportMessage(data: CreateSupportMessageData): Promise<SupportMessage> {
    try {
      console.log("🗄️ DB: Creating support message for ticket:", data.ticketId)
      console.log("🗄️ DB: Message data:", {
        ticketId: data.ticketId,
        isInternal: data.isInternal,
        userName: data.userName,
        adminName: data.adminName,
        messageLength: data.message.length,
      })

      const result = await sql`
        INSERT INTO support_messages (
          ticket_id, message, is_internal, user_id, user_name, admin_name
        )
        VALUES (
          ${data.ticketId}, 
          ${data.message}, 
          ${data.isInternal || false}, 
          ${data.userId || null}, 
          ${data.userName || null}, 
          ${data.adminName || null}
        )
        RETURNING id, ticket_id, message, is_internal, user_id, user_name, admin_name, created_at
      `

      const message = result[0] as SupportMessage
      console.log("🗄️ DB: ✅ Support message created:", message.id)

      // Update ticket's updated_at timestamp
      await sql`
        UPDATE support_tickets 
        SET updated_at = NOW() 
        WHERE id = ${data.ticketId}
      `

      return message
    } catch (error) {
      console.error("🗄️ DB: Error creating support message:", error)
      throw error
    }
  }

  async updateSupportTicketStatus(ticketId: string, status: string): Promise<SupportTicket | null> {
    try {
      console.log("🗄️ DB: Updating ticket status:", ticketId, "to", status)
      const result = await sql`
        UPDATE support_tickets 
        SET status = ${status}, updated_at = NOW()
        WHERE id = ${ticketId}
        RETURNING 
          id, ticket_number, user_id, email, name,
          email as user_email, name as user_name,
          subject, message, category, priority, status,
          assigned_to, created_at, updated_at
      `

      if (result.length === 0) {
        console.log("🗄️ DB: Ticket not found for status update:", ticketId)
        return null
      }

      const ticket = result[0] as SupportTicket
      console.log("🗄️ DB: ✅ Ticket status updated:", ticket.ticket_number)
      return ticket
    } catch (error) {
      console.error("🗄️ DB: Error updating ticket status:", error)
      throw error
    }
  }

  async getPortfolioTransactions(userId: string): Promise<any[]> {
    try {
      console.log("🗄️ DB: Getting portfolio transactions for user:", userId)
      const result = await sql`
        SELECT * FROM portfolio_transactions 
        WHERE user_id = ${userId}
        ORDER BY date DESC
      `
      console.log("🗄️ DB: ✅ Found", result.length, "transactions")
      return result
    } catch (error) {
      console.error("🗄️ DB: Error getting portfolio transactions:", error)
      return []
    }
  }

  async addPortfolioTransaction(data: any): Promise<any> {
    try {
      console.log("🗄️ DB: Adding portfolio transaction:", data.symbol, data.type)
      const result = await sql`
        INSERT INTO portfolio_transactions (user_id, symbol, type, quantity, price, total, date, exchange, fees)
        VALUES (${data.userId}, ${data.symbol}, ${data.type}, ${data.quantity}, ${data.price}, ${data.total}, ${data.date}, ${data.exchange || null}, ${data.fees || 0})
        RETURNING *
      `
      const transaction = result[0]
      console.log("🗄️ DB: ✅ Transaction added:", transaction.id)
      return transaction
    } catch (error) {
      console.error("🗄️ DB: Error adding portfolio transaction:", error)
      throw error
    }
  }
}

export const db = new Database()
export const getDatabase = () => db

// Backwards compatibility exports
export const getSupportTickets = (userId?: string) => db.getUserSupportTickets(userId)
export const createSupportTicket = (data: CreateSupportTicketData) => db.createSupportTicket(data)
export const getSupportTicketById = (id: string) => db.getSupportTicketById(id)
export const updateSupportTicket = (id: string, status: string) => db.updateSupportTicketStatus(id, status)
export const deleteSupportTicket = async (id: string) => {
  await sql`DELETE FROM support_tickets WHERE id = ${id}`
  return true
}
export const getSupportMessages = (ticketId: string) => db.getSupportMessages(ticketId)
export const createSupportMessage = (data: CreateSupportMessageData) => db.createSupportMessage(data)
