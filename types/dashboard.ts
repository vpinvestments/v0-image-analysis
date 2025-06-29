export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  kycStatus: "pending" | "approved" | "rejected"
  createdAt: string
}

export interface PortfolioAsset {
  symbol: string
  name: string
  amount: number
  value: number
  price: number
  change24h: number
}

export interface Portfolio {
  totalValue: number
  totalChange24h: number
  assets: PortfolioAsset[]
}

export interface Wallet {
  id: string
  name: string
  address: string
  type: "single" | "multisig"
  network: string
  balance: {
    eth: string
    usd: string
  }
  threshold?: number
  owners?: string[]
  createdAt: string
}

export interface SupportTicket {
  id: string
  subject: string
  status: "open" | "in_progress" | "resolved" | "closed"
  priority: "low" | "medium" | "high" | "urgent"
  createdAt: string
  updatedAt: string
  messages: SupportMessage[]
}

export interface SupportMessage {
  id: string
  content: string
  isFromUser: boolean
  createdAt: string
  attachments?: string[]
}

export interface DashboardStats {
  totalUsers: number
  totalPortfolioValue: number
  totalWallets: number
  activeTickets: number
}
