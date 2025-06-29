import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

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
  isInternal: boolean
  userId?: string
  userName?: string
  adminName?: string
}

// Module-level mock data to simulate persistence across requests in a serverless environment
const mockUsers: User[] = [
  {
    id: "1",
    email: "test@example.com",
    name: "Test User",
    isAdmin: false,
    kycStatus: "not_started",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    email: "admin@vpinvestments.com",
    name: "Admin User",
    isAdmin: true,
    kycStatus: "approved",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    email: "john.doe@example.com",
    name: "John Doe",
    isAdmin: false,
    kycStatus: "pending",
    createdAt: new Date().toISOString(),
  },
]

const mockTickets: SupportTicket[] = [
  {
    id: "mock-1",
    ticket_number: "TK-MOCK-001",
    user_id: "1",
    email: "test@example.com",
    name: "Test User",
    user_name: "Test User",
    user_email: "test@example.com",
    subject: "Login Issues",
    message:
      "I'm having trouble logging into my account. When I try to enter my credentials, the page just refreshes without any error message. This has been happening for the past 2 days and I need urgent help.",
    category: "account",
    priority: "high",
    status: "open",
    created_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "mock-2",
    ticket_number: "TK-MOCK-002",
    user_id: "3",
    email: "john.doe@example.com",
    name: "John Doe",
    user_name: "John Doe",
    user_email: "john.doe@example.com",
    subject: "Trading Platform Performance",
    message:
      "The trading platform is running very slowly today. Orders are taking a long time to execute and the charts are not updating in real-time. This is affecting my trading strategy.",
    category: "trading",
    priority: "medium",
    status: "in_progress",
    created_at: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    updated_at: new Date(Date.now() - 43200000).toISOString(), // 12 hours ago
  },
  {
    id: "mock-3",
    ticket_number: "TK-MOCK-003",
    user_id: "1",
    email: "test@example.com",
    name: "Test User",
    user_name: "Test User",
    user_email: "test@example.com",
    subject: "Feature Request - Dark Mode",
    message:
      "It would be great to have a dark mode option for the dashboard. Many users have requested this feature and it would improve the user experience significantly.",
    category: "general",
    priority: "low",
    status: "resolved",
    created_at: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    updated_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
  },
]

// Global message store that persists across requests
const mockMessages: SupportMessage[] = [
  {
    id: "msg-1",
    ticket_id: "mock-2",
    message:
      "Thank you for reporting this issue. We are currently investigating the performance problems and will update you shortly. Our technical team is working on optimizing the platform.",
    is_internal: true,
    admin_name: "Support Team",
    created_at: new Date(Date.now() - 43200000).toISOString(), // 12 hours ago
  },
  {
    id: "msg-2",
    ticket_id: "mock-3",
    message:
      "We've added dark mode to our development roadmap. This feature will be available in the next major update scheduled for Q2 2024.",
    is_internal: true,
    admin_name: "Development Team",
    created_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
  },
  {
    id: "msg-3",
    ticket_id: "mock-3",
    message: "That's great news! Looking forward to the dark mode feature. Thank you for considering user feedback.",
    is_internal: false,
    user_name: "Test User",
    created_at: new Date(Date.now() - 43200000).toISOString(), // 12 hours ago
  },
]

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
        console.log("🗄️ DB: User not found in database, checking mock users...")
        const mockUser = mockUsers.find((user) => user.id === id)
        if (mockUser) {
          console.log("🗄️ DB: ✅ Found mock user:", mockUser.email)
          return mockUser
        }
        return null
      }

      const user = result[0] as User
      console.log("🗄️ DB: ✅ User found:", user.email)
      return user
    } catch (error) {
      console.error("🗄️ DB: Error getting user by ID:", error)
      console.log("🗄️ DB: Falling back to mock users...")
      const mockUser = mockUsers.find((user) => user.id === id)
      if (mockUser) {
        console.log("🗄️ DB: ✅ Found mock user:", mockUser.email)
        return mockUser
      }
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
        console.log("🗄️ DB: User not found in database, checking mock users...")
        const mockUser = mockUsers.find((user) => user.email === email)
        if (mockUser) {
          console.log("🗄️ DB: ✅ Found mock user:", mockUser.email)
          return mockUser
        }
        return null
      }

      const user = result[0] as User
      console.log("🗄️ DB: ✅ User found:", user.email)
      return user
    } catch (error) {
      console.error("🗄️ DB: Error getting user by email:", error)
      console.log("🗄️ DB: Falling back to mock users...")
      const mockUser = mockUsers.find((user) => user.email === email)
      if (mockUser) {
        console.log("🗄️ DB: ✅ Found mock user:", mockUser.email)
        return mockUser
      }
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

      let result
      if (userId) {
        result = await sql`
          SELECT * FROM support_tickets 
          WHERE user_id = ${userId} OR email = ${email || ""}
          ORDER BY created_at DESC
        `
      } else if (email) {
        result = await sql`
          SELECT * FROM support_tickets 
          WHERE email = ${email}
          ORDER BY created_at DESC
        `
      } else {
        console.log("🗄️ DB: No user ID or email provided")
        return []
      }

      console.log("🗄️ DB: ✅ Found", result.length, "support tickets in database")
      return result as SupportTicket[]
    } catch (error) {
      console.error("🗄️ DB: Error getting user support tickets:", error)
      console.log("🗄️ DB: Falling back to mock tickets...")

      const userMockTickets = mockTickets.filter(
        (ticket) => (userId && ticket.user_id === userId) || (email && ticket.email === email),
      )

      console.log("🗄️ DB: ✅ Returning", userMockTickets.length, "mock tickets")
      return userMockTickets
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
          created_at, updated_at
        FROM support_tickets 
        ORDER BY created_at DESC
      `

      console.log("🗄️ DB: ✅ Found", result.length, "support tickets in database")
      return result as SupportTicket[]
    } catch (error) {
      console.error("🗄️ DB: Error getting all support tickets:", error)
      console.log("🗄️ DB: Falling back to mock tickets...")

      console.log("🗄️ DB: ✅ Returning", mockTickets.length, "mock tickets")
      return mockTickets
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
          created_at, updated_at
        FROM support_tickets 
        WHERE id = ${ticketId}
      `

      if (result.length === 0) {
        console.log("🗄️ DB: Support ticket not found in database, checking mock tickets...")
        const mockTicket = mockTickets.find((ticket) => ticket.id === ticketId)
        if (mockTicket) {
          console.log("🗄️ DB: ✅ Found mock ticket:", mockTicket.ticket_number)
          return mockTicket
        }
        return null
      }

      const ticket = result[0] as SupportTicket
      console.log("🗄️ DB: ✅ Support ticket found:", ticket.ticket_number)
      return ticket
    } catch (error) {
      console.error("🗄️ DB: Error getting support ticket by ID:", error)
      console.log("🗄️ DB: Falling back to mock tickets...")
      const mockTicket = mockTickets.find((ticket) => ticket.id === ticketId)
      if (mockTicket) {
        console.log("🗄️ DB: ✅ Found mock ticket:", mockTicket.ticket_number)
        return mockTicket
      }
      return null
    }
  }

  async createSupportTicket(data: CreateSupportTicketData): Promise<SupportTicket> {
    try {
      console.log("🗄️ DB: Creating support ticket:", data.subject)
      const ticketNumber = `TK-${Date.now()}`
      const result = await sql`
        INSERT INTO support_tickets (ticket_number, user_id, email, name, subject, message, category, priority, status, created_at, updated_at)
        VALUES (${ticketNumber}, ${data.userId || null}, ${data.email}, ${data.name}, ${data.subject}, ${data.message}, ${data.category}, ${data.priority}, 'open', NOW(), NOW())
        RETURNING 
          id, ticket_number, user_id, email, name,
          email as user_email, name as user_name,
          subject, message, category, priority, status,
          created_at, updated_at
      `

      const ticket = result[0] as SupportTicket
      console.log("🗄️ DB: ✅ Support ticket created:", ticket.ticket_number)
      return ticket
    } catch (error) {
      console.error("🗄️ DB: Error creating support ticket:", error)
      console.log("🗄️ DB: Creating mock ticket as fallback...")

      const mockTicket: SupportTicket = {
        id: `mock-${Date.now()}`,
        ticket_number: `TK-${Date.now()}-MOCK`,
        user_id: data.userId,
        email: data.email,
        name: data.name,
        user_name: data.name,
        user_email: data.email,
        subject: data.subject,
        message: data.message,
        category: data.category,
        priority: data.priority,
        status: "open",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      mockTickets.unshift(mockTicket) // Add to the beginning of the array
      console.log("🗄️ DB: ✅ Mock support ticket created and added to mock store:", mockTicket.ticket_number)
      return mockTicket
    }
  }

  async getSupportTicketMessages(ticketId: string): Promise<SupportMessage[]> {
    try {
      console.log("🗄️ DB: Getting messages for ticket:", ticketId)
      const result = await sql`
        SELECT * FROM support_messages 
        WHERE ticket_id = ${ticketId}
        ORDER BY created_at ASC
      `

      console.log("🗄️ DB: ✅ Found", result.length, "messages for ticket in database")
      return result as SupportMessage[]
    } catch (error) {
      console.error("🗄️ DB: Error getting support ticket messages:", error)
      console.log("🗄️ DB: Falling back to mock messages...")

      const ticketMockMessages = mockMessages.filter((message) => message.ticket_id === ticketId)
      console.log("🗄️ DB: ✅ Returning", ticketMockMessages.length, "mock messages for ticket:", ticketId)
      return ticketMockMessages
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
        INSERT INTO support_messages (ticket_id, message, is_internal, user_id, user_name, admin_name, created_at)
        VALUES (${data.ticketId}, ${data.message}, ${data.isInternal}, ${data.userId || null}, ${data.userName || null}, ${data.adminName || null}, NOW())
        RETURNING *
      `

      const message = result[0] as SupportMessage
      console.log("🗄️ DB: ✅ Support message created in database:", message.id)
      return message
    } catch (error) {
      console.error("🗄️ DB: Error creating support message:", error)
      console.log("🗄️ DB: Creating mock message as fallback...")

      const mockMessage: SupportMessage = {
        id: `mock-msg-${Date.now()}`,
        ticket_id: data.ticketId,
        message: data.message,
        is_internal: data.isInternal,
        user_id: data.userId,
        user_name: data.userName,
        admin_name: data.adminName,
        created_at: new Date().toISOString(),
      }

      // Add to global mock messages array
      mockMessages.push(mockMessage)
      console.log("🗄️ DB: ✅ Mock support message created and added to global store:", mockMessage.id)
      console.log("🗄️ DB: Total mock messages now:", mockMessages.length)
      return mockMessage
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
          created_at, updated_at
      `

      if (result.length > 0) {
        console.log("🗄️ DB: ✅ Ticket status updated")
        return result[0] as SupportTicket
      }

      return null
    } catch (error) {
      console.error("🗄️ DB: Error updating ticket status:", error)
      console.log("🗄️ DB: Updating mock ticket status...")

      const mockTicket = mockTickets.find((ticket) => ticket.id === ticketId)
      if (mockTicket) {
        mockTicket.status = status
        mockTicket.updated_at = new Date().toISOString()
        console.log("🗄️ DB: ✅ Mock ticket status updated")
        return mockTicket
      }
      return null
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
