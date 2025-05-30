// Simple in-memory database for demonstration
// In a real application, you would use a proper database like PostgreSQL, MongoDB, etc.

export type User = {
  id: string
  email: string
  name: string
  password: string // This will store the hashed password
  investmentExperience: "beginner" | "intermediate" | "advanced"
  riskTolerance: "low" | "medium" | "high"
  createdAt: Date
}

export type Session = {
  id: string
  userId: string
  expiresAt: Date
}

class Database {
  private users: User[] = []
  private sessions: Session[] = []

  // User methods
  async createUser(user: Omit<User, "id" | "createdAt">): Promise<User> {
    const newUser = {
      ...user,
      id: Math.random().toString(36).substring(2, 15),
      createdAt: new Date(),
    }
    this.users.push(newUser)
    console.log("User created:", { email: newUser.email, id: newUser.id })
    return newUser
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const user = this.users.find((user) => user.email === email) || null
    console.log("Looking for user with email:", email, "Found:", !!user)
    return user
  }

  async getUserById(id: string): Promise<User | null> {
    return this.users.find((user) => user.id === id) || null
  }

  // Session methods
  async createSession(userId: string): Promise<Session> {
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7) // 7 days from now

    const session = {
      id: Math.random().toString(36).substring(2, 15),
      userId,
      expiresAt,
    }

    this.sessions.push(session)
    console.log("Session created for user:", userId)
    return session
  }

  async getSessionById(id: string): Promise<Session | null> {
    return this.sessions.find((session) => session.id === id) || null
  }

  async deleteSession(id: string): Promise<void> {
    this.sessions = this.sessions.filter((session) => session.id !== id)
  }

  // Debug method to see all users
  getAllUsers() {
    return this.users.map((user) => ({ email: user.email, id: user.id }))
  }
}

// Export a singleton instance
export const db = new Database()
