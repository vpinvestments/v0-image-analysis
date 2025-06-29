import { neon } from "@neondatabase/serverless"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set")
}

const sql = neon(process.env.DATABASE_URL)

export interface Database {
  query: (text: string, params?: any[]) => Promise<any[]>
}

export const db: Database = {
  query: async (text: string, params?: any[]) => {
    try {
      const result = await sql(text, params || [])
      return result
    } catch (error) {
      console.error("Database query error:", error)
      throw error
    }
  },
}

export const getDatabase = () => db

// Support ticket functions
export const getSupportTickets = async (userId?: string) => {
  if (userId) {
    return await db.query("SELECT * FROM support_tickets WHERE user_id = $1 ORDER BY created_at DESC", [userId])
  }
  return await db.query("SELECT * FROM support_tickets ORDER BY created_at DESC")
}

export const createSupportTicket = async (ticketData: {
  user_id: string
  subject: string
  description: string
  priority: string
  category: string
}) => {
  const result = await db.query(
    `INSERT INTO support_tickets (user_id, subject, description, priority, category, status)
     VALUES ($1, $2, $3, $4, $5, 'open')
     RETURNING *`,
    [ticketData.user_id, ticketData.subject, ticketData.description, ticketData.priority, ticketData.category],
  )
  return result[0]
}

export const getSupportTicketById = async (ticketId: string, userId?: string) => {
  let query = "SELECT * FROM support_tickets WHERE id = $1"
  const params = [ticketId]

  if (userId) {
    query += " AND user_id = $2"
    params.push(userId)
  }

  const result = await db.query(query, params)
  return result[0]
}

export const updateSupportTicket = async (ticketId: string, updates: any) => {
  const setClause = Object.keys(updates)
    .map((key, index) => `${key} = $${index + 2}`)
    .join(", ")
  const values = [ticketId, ...Object.values(updates)]

  const result = await db.query(
    `UPDATE support_tickets SET ${setClause}, updated_at = NOW() WHERE id = $1 RETURNING *`,
    values,
  )
  return result[0]
}

export const deleteSupportTicket = async (ticketId: string) => {
  await db.query("DELETE FROM support_messages WHERE ticket_id = $1", [ticketId])
  await db.query("DELETE FROM support_tickets WHERE id = $1", [ticketId])
}

export const getSupportMessages = async (ticketId: string) => {
  return await db.query("SELECT * FROM support_messages WHERE ticket_id = $1 ORDER BY created_at ASC", [ticketId])
}

export const createSupportMessage = async (messageData: {
  ticket_id: string
  user_id: string
  message: string
  is_internal?: boolean
}) => {
  const result = await db.query(
    `INSERT INTO support_messages (ticket_id, user_id, message, is_internal)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [messageData.ticket_id, messageData.user_id, messageData.message, messageData.is_internal || false],
  )
  return result[0]
}
