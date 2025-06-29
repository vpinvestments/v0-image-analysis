import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export interface Database {
  query: (text: string, params?: any[]) => Promise<any[]>
}

class DatabaseConnection implements Database {
  async query(text: string, params: any[] = []): Promise<any[]> {
    try {
      const result = await sql(text, params)
      return result
    } catch (error) {
      console.error("Database query error:", error)
      throw error
    }
  }
}

export const db = new DatabaseConnection()

export function getDatabase(): Database {
  return db
}

// Support ticket functions
export async function getSupportTickets(userId?: string): Promise<any[]> {
  if (userId) {
    return await db.query("SELECT * FROM support_tickets WHERE user_id = $1 ORDER BY created_at DESC", [userId])
  }
  return await db.query("SELECT * FROM support_tickets ORDER BY created_at DESC")
}

export async function createSupportTicket(data: {
  userId: string
  subject: string
  description: string
  priority: string
  category: string
}): Promise<any> {
  const result = await db.query(
    `INSERT INTO support_tickets (user_id, subject, description, priority, category, status)
     VALUES ($1, $2, $3, $4, $5, 'open')
     RETURNING *`,
    [data.userId, data.subject, data.description, data.priority, data.category],
  )
  return result[0]
}

export async function getSupportTicketById(id: string, userId?: string): Promise<any> {
  let query = "SELECT * FROM support_tickets WHERE id = $1"
  const params = [id]

  if (userId) {
    query += " AND user_id = $2"
    params.push(userId)
  }

  const result = await db.query(query, params)
  return result[0]
}

export async function updateSupportTicket(id: string, data: any): Promise<any> {
  const fields = Object.keys(data)
    .map((key, index) => `${key} = $${index + 2}`)
    .join(", ")
  const values = Object.values(data)

  const result = await db.query(`UPDATE support_tickets SET ${fields}, updated_at = NOW() WHERE id = $1 RETURNING *`, [
    id,
    ...values,
  ])
  return result[0]
}

export async function deleteSupportTicket(id: string): Promise<boolean> {
  const result = await db.query("DELETE FROM support_tickets WHERE id = $1", [id])
  return result.length > 0
}

export async function getSupportMessages(ticketId: string): Promise<any[]> {
  return await db.query("SELECT * FROM support_messages WHERE ticket_id = $1 ORDER BY created_at ASC", [ticketId])
}

export async function createSupportMessage(data: {
  ticketId: string
  userId: string
  message: string
  isInternal?: boolean
}): Promise<any> {
  const result = await db.query(
    `INSERT INTO support_messages (ticket_id, user_id, message, is_internal)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [data.ticketId, data.userId, data.message, data.isInternal || false],
  )
  return result[0]
}
