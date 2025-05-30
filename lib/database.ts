// Simple in-memory database for demonstration
export type User = {
  id: string
  email: string
  name: string
  password: string
  investmentExperience: "beginner" | "intermediate" | "advanced"
  riskTolerance: "low" | "medium" | "high"
  createdAt: Date
}

class Database {
  private users: User[] = []

  async createUser(user: Omit<User, "id" | "createdAt">): Promise<User> {
    const newUser = {
      ...user,
      id: Math.random().toString(36).substring(2, 15),
      createdAt: new Date(),
    }
    this.users.push(newUser)
    return newUser
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) || null
  }

  async getUserById(id: string): Promise<User | null> {
    return this.users.find((user) => user.id === id) || null
  }

  getAllUsers() {
    return this.users.map((user) => ({ email: user.email, id: user.id }))
  }
}

export const db = new Database()
