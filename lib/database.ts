import { neon } from "@neondatabase/serverless"

// Module-level mock data for persistence across function calls
const mockUsers: any[] = [
  {
    id: "1",
    email: "admin@vpinvestments.com",
    name: "Admin User",
    password_hash: "$2b$10$example", // This would be a real hash
    is_admin: true,
    kyc_status: "approved",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    email: "user@example.com",
    name: "Test User",
    password_hash: "$2b$10$example",
    is_admin: false,
    kyc_status: "pending",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const mockTickets: any[] = []

const mockMessages: any[] = []

export class Database {
  private sql: any

  constructor() {
    if (process.env.DATABASE_URL) {
      this.sql = neon(process.env.DATABASE_URL)
    }
  }

  // User management
  async createUser(userData: {
    email: string
    name: string
    password_hash: string
    is_admin?: boolean
  }) {
    if (this.sql) {
      try {
        const result = await this.sql`
          INSERT INTO users (email, name, password_hash, is_admin, kyc_status)
          VALUES (${userData.email}, ${userData.name}, ${userData.password_hash}, ${userData.is_admin || false}, 'not_started')
          RETURNING *
        `
        return result[0]
      } catch (error) {
        console.error("Database createUser error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    const newUser = {
      id: (mockUsers.length + 1).toString(),
      email: userData.email,
      name: userData.name,
      password_hash: userData.password_hash,
      is_admin: userData.is_admin || false,
      kyc_status: "not_started",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    mockUsers.push(newUser)
    return newUser
  }

  async getUserByEmail(email: string) {
    if (this.sql) {
      try {
        const result = await this.sql`
          SELECT * FROM users WHERE email = ${email} LIMIT 1
        `
        if (result.length > 0) return result[0]
      } catch (error) {
        console.error("Database getUserByEmail error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    return mockUsers.find((user) => user.email === email)
  }

  async getUserById(id: string) {
    if (this.sql) {
      try {
        const result = await this.sql`
          SELECT * FROM users WHERE id = ${id} LIMIT 1
        `
        if (result.length > 0) return result[0]
      } catch (error) {
        console.error("Database getUserById error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    return mockUsers.find((user) => user.id === id)
  }

  async updateUserKYC(userId: string, kycData: any) {
    if (this.sql) {
      try {
        const result = await this.sql`
          UPDATE users 
          SET kyc_status = ${kycData.status}, 
              kyc_data = ${JSON.stringify(kycData)},
              updated_at = NOW()
          WHERE id = ${userId}
          RETURNING *
        `
        if (result.length > 0) return result[0]
      } catch (error) {
        console.error("Database updateUserKYC error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    const userIndex = mockUsers.findIndex((user) => user.id === userId)
    if (userIndex !== -1) {
      mockUsers[userIndex] = {
        ...mockUsers[userIndex],
        kyc_status: kycData.status,
        kyc_data: kycData,
        updated_at: new Date().toISOString(),
      }
      return mockUsers[userIndex]
    }
    return null
  }

  // Support ticket management
  async createSupportTicket(ticketData: {
    subject: string
    message: string
    category: string
    priority: string
    name: string
    email: string
    user_id?: string
  }) {
    const ticketNumber = `TK-${Date.now()}-MOCK`

    if (this.sql) {
      try {
        const result = await this.sql`
          INSERT INTO support_tickets (ticket_number, subject, message, category, priority, status, user_name, user_email, user_id)
          VALUES (${ticketNumber}, ${ticketData.subject}, ${ticketData.message}, ${ticketData.category}, ${ticketData.priority}, 'open', ${ticketData.name}, ${ticketData.email}, ${ticketData.user_id || null})
          RETURNING *
        `
        return result[0]
      } catch (error) {
        console.error("Database createSupportTicket error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    const newTicket = {
      id: (mockTickets.length + 1).toString(),
      ticket_number: ticketNumber,
      subject: ticketData.subject,
      message: ticketData.message,
      category: ticketData.category,
      priority: ticketData.priority,
      status: "open",
      user_name: ticketData.name,
      user_email: ticketData.email,
      user_id: ticketData.user_id || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    mockTickets.push(newTicket)
    console.log("🎫 Database: Mock ticket created:", newTicket.ticket_number, "Total tickets:", mockTickets.length)
    return newTicket
  }

  async getUserSupportTickets(userEmail?: string, userId?: string) {
    if (this.sql) {
      try {
        let result
        if (userId) {
          result = await this.sql`
            SELECT * FROM support_tickets 
            WHERE user_id = ${userId} OR user_email = ${userEmail}
            ORDER BY created_at DESC
          `
        } else if (userEmail) {
          result = await this.sql`
            SELECT * FROM support_tickets 
            WHERE user_email = ${userEmail}
            ORDER BY created_at DESC
          `
        } else {
          result = await this.sql`
            SELECT * FROM support_tickets 
            ORDER BY created_at DESC
          `
        }
        return result
      } catch (error) {
        console.error("Database getUserSupportTickets error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    console.log("🎫 Database: Getting user tickets. Total mock tickets:", mockTickets.length)
    if (userId || userEmail) {
      const userTickets = mockTickets.filter(
        (ticket) => (userId && ticket.user_id === userId) || (userEmail && ticket.user_email === userEmail),
      )
      console.log("🎫 Database: Found user tickets:", userTickets.length)
      return userTickets
    }
    console.log("🎫 Database: Returning all mock tickets:", mockTickets.length)
    return mockTickets
  }

  async getAllSupportTickets() {
    if (this.sql) {
      try {
        const result = await this.sql`
          SELECT * FROM support_tickets 
          ORDER BY created_at DESC
        `
        return result
      } catch (error) {
        console.error("Database getAllSupportTickets error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    console.log("🎫 Database: Getting all support tickets. Total:", mockTickets.length)
    return mockTickets
  }

  async getSupportTicketById(ticketId: string) {
    if (this.sql) {
      try {
        const result = await this.sql`
          SELECT * FROM support_tickets WHERE id = ${ticketId} LIMIT 1
        `
        if (result.length > 0) return result[0]
      } catch (error) {
        console.error("Database getSupportTicketById error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    return mockTickets.find((ticket) => ticket.id === ticketId)
  }

  async updateSupportTicketStatus(ticketId: string, status: string) {
    if (this.sql) {
      try {
        const result = await this.sql`
          UPDATE support_tickets 
          SET status = ${status}, updated_at = NOW()
          WHERE id = ${ticketId}
          RETURNING *
        `
        if (result.length > 0) return result[0]
      } catch (error) {
        console.error("Database updateSupportTicketStatus error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    const ticketIndex = mockTickets.findIndex((ticket) => ticket.id === ticketId)
    if (ticketIndex !== -1) {
      mockTickets[ticketIndex] = {
        ...mockTickets[ticketIndex],
        status,
        updated_at: new Date().toISOString(),
      }
      return mockTickets[ticketIndex]
    }
    return null
  }

  // Support messages
  async createSupportMessage(messageData: {
    ticket_id: string
    message: string
    is_internal: boolean
    user_name?: string
    admin_name?: string
  }) {
    if (this.sql) {
      try {
        const result = await this.sql`
          INSERT INTO support_messages (ticket_id, message, is_internal, user_name, admin_name)
          VALUES (${messageData.ticket_id}, ${messageData.message}, ${messageData.is_internal}, ${messageData.user_name || null}, ${messageData.admin_name || null})
          RETURNING *
        `
        return result[0]
      } catch (error) {
        console.error("Database createSupportMessage error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    const newMessage = {
      id: (mockMessages.length + 1).toString(),
      ticket_id: messageData.ticket_id,
      message: messageData.message,
      is_internal: messageData.is_internal,
      user_name: messageData.user_name || null,
      admin_name: messageData.admin_name || null,
      created_at: new Date().toISOString(),
    }
    mockMessages.push(newMessage)
    return newMessage
  }

  async getSupportMessages(ticketId: string) {
    if (this.sql) {
      try {
        const result = await this.sql`
          SELECT * FROM support_messages 
          WHERE ticket_id = ${ticketId}
          ORDER BY created_at ASC
        `
        return result
      } catch (error) {
        console.error("Database getSupportMessages error:", error)
        // Fall back to mock
      }
    }

    // Mock implementation
    return mockMessages.filter((message) => message.ticket_id === ticketId)
  }

  // Portfolio management
  async createTransaction(transactionData: {
    user_id: string
    symbol: string
    type: "buy" | "sell"
    quantity: number
    price: number
    total: number
    date: string
    exchange?: string
    fees?: number
  }) {
    if (this.sql) {
      try {
        const result = await this.sql`
          INSERT INTO transactions (user_id, symbol, type, quantity, price, total, date, exchange, fees)
          VALUES (${transactionData.user_id}, ${transactionData.symbol}, ${transactionData.type}, ${transactionData.quantity}, ${transactionData.price}, ${transactionData.total}, ${transactionData.date}, ${transactionData.exchange || null}, ${transactionData.fees || 0})
          RETURNING *
        `
        return result[0]
      } catch (error) {
        console.error("Database createTransaction error:", error)
        throw error
      }
    }

    // Mock implementation for development
    const newTransaction = {
      id: Date.now().toString(),
      user_id: transactionData.user_id,
      symbol: transactionData.symbol,
      type: transactionData.type,
      quantity: transactionData.quantity,
      price: transactionData.price,
      total: transactionData.total,
      date: transactionData.date,
      exchange: transactionData.exchange || null,
      fees: transactionData.fees || 0,
      created_at: new Date().toISOString(),
    }

    console.log("Mock transaction created:", newTransaction)
    return newTransaction
  }

  async getUserTransactions(userId: string) {
    if (this.sql) {
      try {
        const result = await this.sql`
          SELECT * FROM transactions 
          WHERE user_id = ${userId}
          ORDER BY date DESC
        `
        return result
      } catch (error) {
        console.error("Database getUserTransactions error:", error)
        return []
      }
    }

    // Mock implementation
    return []
  }

  // Test connection
  async testConnection() {
    if (this.sql) {
      try {
        const result = await this.sql`SELECT 1 as test`
        return { success: true, result }
      } catch (error) {
        console.error("Database connection test failed:", error)
        return { success: false, error: error.message }
      }
    }
    return { success: false, error: "No database connection configured" }
  }
}

export const db = new Database()
export const getDatabase = () => db
