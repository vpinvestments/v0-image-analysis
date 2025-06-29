import { neon } from "@neondatabase/serverless"

/**
 * A typed, thin wrapper around the Neon SQL client that centralises
 * every DB interaction in one place so it can be swapped or mocked.
 *
 * ‼️  NOTE:
 *      – If you add new tables, keep all queries in this class.
 *      – ALWAYS use parameterised SQL (the template-tagged literals
 *        provided by Neon keep you safe from injection).
 */

const sql = neon(process.env.DATABASE_URL!)

/* ------------------------------------------------------------------ */
/*  Domain types                                                       */
/* ------------------------------------------------------------------ */

export interface User {
  id: string
  email: string
  name: string
  password?: string
  isAdmin?: boolean
  kycStatus?: string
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

/* ------------------------------------------------------------------ */
/*  Main DB façade                                                     */
/* ------------------------------------------------------------------ */

export class Database {
  /* --------------------   USERS   -------------------- */

  async getUserById(id: string): Promise<User | null> {
    const result = await sql`
      SELECT id,
             email,
             name,
             is_admin  AS "isAdmin",
             kyc_status AS "kycStatus",
             created_at AS "createdAt"
      FROM   users
      WHERE  id = ${id}
    `
    return (result[0] as User) ?? null
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const result = await sql`
      SELECT id,
             email,
             name,
             password,
             is_admin  AS "isAdmin",
             kyc_status AS "kycStatus",
             created_at AS "createdAt"
      FROM   users
      WHERE  email = ${email}
    `
    return (result[0] as User) ?? null
  }

  async createUser(userData: { email: string; name: string; password: string }): Promise<User> {
    const result = await sql`
      INSERT INTO users (email, name, password, is_admin, kyc_status)
      VALUES (${userData.email}, ${userData.name}, ${userData.password}, false, 'not_started')
      RETURNING id,
                email,
                name,
                is_admin  AS "isAdmin",
                kyc_status AS "kycStatus",
                created_at AS "createdAt"
    `
    return result[0] as User
  }

  /* -------------------- SUPPORT  TICKETS -------------------- */

  async getUserSupportTickets(userId?: string, email?: string): Promise<SupportTicket[]> {
    if (!userId && !email) return []

    const result = await sql`
      SELECT id,
             ticket_number,
             user_id,
             email,
             name,
             email          AS user_email,
             name           AS user_name,
             subject,
             message,
             category,
             priority,
             status,
             assigned_to,
             created_at,
             updated_at
      FROM   support_tickets
      WHERE  ${userId ? sql`user_id = ${userId}` : sql`email = ${email}`}
      ORDER  BY created_at DESC
    `
    return result as SupportTicket[]
  }

  async getAllSupportTickets(): Promise<SupportTicket[]> {
    const result = await sql`
      SELECT *
      FROM   support_tickets
      ORDER  BY created_at DESC
    `
    return result as SupportTicket[]
  }

  async getSupportTicketById(ticketId: string): Promise<SupportTicket | null> {
    const result = await sql`
      SELECT *
      FROM   support_tickets
      WHERE  id = ${ticketId}
    `
    return (result[0] as SupportTicket) ?? null
  }

  async createSupportTicket(data: CreateSupportTicketData): Promise<SupportTicket> {
    const ticketNumber = `TK-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`
    const result = await sql`
      INSERT INTO support_tickets (
        ticket_number,
        user_id,
        email,
        name,
        subject,
        message,
        category,
        priority,
        status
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
      RETURNING *
    `
    return result[0] as SupportTicket
  }

  async updateSupportTicketStatus(ticketId: string, status: string): Promise<SupportTicket | null> {
    const result = await sql`
      UPDATE support_tickets
      SET    status     = ${status},
             updated_at = NOW()
      WHERE  id = ${ticketId}
      RETURNING *
    `
    return (result[0] as SupportTicket) ?? null
  }

  /* -------------------- SUPPORT  MESSAGES -------------------- */

  async getSupportTicketMessages(ticketId: string): Promise<SupportMessage[]> {
    const result = await sql`
      SELECT *
      FROM   support_messages
      WHERE  ticket_id = ${ticketId}
      ORDER  BY created_at ASC
    `
    return result as SupportMessage[]
  }

  async createSupportMessage(data: CreateSupportMessageData): Promise<SupportMessage> {
    const result = await sql`
      INSERT INTO support_messages (
        ticket_id,
        message,
        is_internal,
        user_id,
        user_name,
        admin_name
      )
      VALUES (
        ${data.ticketId},
        ${data.message},
        ${data.isInternal ?? false},
        ${data.userId || null},
        ${data.userName || null},
        ${data.adminName || null}
      )
      RETURNING *
    `
    // Bump the ticket’s updated_at timestamp
    await sql`UPDATE support_tickets SET updated_at = NOW() WHERE id = ${data.ticketId}`

    return result[0] as SupportMessage
  }

  /* -------------------- Example  Portfolio helpers (abridged) -- */

  async getPortfolioTransactions(userId: string): Promise<any[]> {
    const result = await sql`
      SELECT *
      FROM   portfolio_transactions
      WHERE  user_id = ${userId}
      ORDER  BY date DESC
    `
    return result
  }

  async addPortfolioTransaction(data: any): Promise<any> {
    const result = await sql`
      INSERT INTO portfolio_transactions (
        user_id,
        symbol,
        type,
        quantity,
        price,
        total,
        date,
        exchange,
        fees
      )
      VALUES (
        ${data.userId},
        ${data.symbol},
        ${data.type},
        ${data.quantity},
        ${data.price},
        ${data.total},
        ${data.date},
        ${data.exchange || null},
        ${data.fees || 0}
      )
      RETURNING *
    `
    return result[0]
  }
}

/* ------------------------------------------------------------------ */
/*  Export a singleton so every import shares the same pool            */
/* ------------------------------------------------------------------ */

export const db = new Database()
export const getDatabase = () => db

/* ------------------------------------------------------------------ */
/*  Backwards-compat named helpers - delegating to the singleton       */
/* ------------------------------------------------------------------ */

export const getSupportTickets = db.getUserSupportTickets.bind(db)
export const createSupportTicket = db.createSupportTicket.bind(db)
export const getSupportTicketById = db.getSupportTicketById.bind(db)
export const updateSupportTicket = db.updateSupportTicketStatus.bind(db) // same underlying fn
export const deleteSupportTicket = async (id: string) => {
  // simple helper that calls the underlying SQL directly
  await neon(process.env.DATABASE_URL!)`
    DELETE FROM support_tickets
    WHERE id = ${id}
  `
  return true
}
export const getSupportMessages = db.getSupportTicketMessages.bind(db)
export const createSupportMessage = db.createSupportMessage.bind(db)
