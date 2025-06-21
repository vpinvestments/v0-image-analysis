// Trading API credentials storage
export type ExchangeCredentials = {
  id: string
  userId: string
  exchange: "binance" | "kucoin" | "okx"
  name: string // User-defined name for the account
  apiKey: string
  apiSecret: string
  passphrase?: string // For OKX
  sandbox: boolean
  isActive: boolean
  createdAt: Date
  lastUsed?: Date
  permissions: string[] // spot, futures, margin, etc.
}

export type TradingPosition = {
  id: string
  userId: string
  exchangeId: string
  symbol: string
  side: "long" | "short"
  size: number
  entryPrice: number
  currentPrice: number
  pnl: number
  pnlPercent: number
  margin: number
  leverage: number
  createdAt: Date
  updatedAt: Date
}

class TradingAPIStorage {
  private credentials: ExchangeCredentials[] = []
  private positions: TradingPosition[] = []

  constructor() {
    this.loadFromStorage()
  }

  private loadFromStorage() {
    if (typeof window !== "undefined") {
      try {
        const storedCredentials = localStorage.getItem("vp_trading_credentials")
        const storedPositions = localStorage.getItem("vp_trading_positions")

        if (storedCredentials) {
          this.credentials = JSON.parse(storedCredentials).map((cred: any) => ({
            ...cred,
            createdAt: new Date(cred.createdAt),
            lastUsed: cred.lastUsed ? new Date(cred.lastUsed) : undefined,
          }))
        }

        if (storedPositions) {
          this.positions = JSON.parse(storedPositions).map((pos: any) => ({
            ...pos,
            createdAt: new Date(pos.createdAt),
            updatedAt: new Date(pos.updatedAt),
          }))
        }
      } catch (error) {
        console.error("Error loading trading data from storage:", error)
      }
    }
  }

  private saveToStorage() {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("vp_trading_credentials", JSON.stringify(this.credentials))
        localStorage.setItem("vp_trading_positions", JSON.stringify(this.positions))
      } catch (error) {
        console.error("Error saving trading data to storage:", error)
      }
    }
  }

  // Credentials management
  addCredentials(credentials: Omit<ExchangeCredentials, "id" | "createdAt">): ExchangeCredentials {
    const newCredentials: ExchangeCredentials = {
      ...credentials,
      id: Math.random().toString(36).substring(2, 15),
      createdAt: new Date(),
    }

    this.credentials.push(newCredentials)
    this.saveToStorage()
    return newCredentials
  }

  getCredentialsByUserId(userId: string): ExchangeCredentials[] {
    return this.credentials.filter((cred) => cred.userId === userId && cred.isActive)
  }

  updateCredentials(id: string, updates: Partial<ExchangeCredentials>): ExchangeCredentials | null {
    const index = this.credentials.findIndex((cred) => cred.id === id)
    if (index === -1) return null

    this.credentials[index] = { ...this.credentials[index], ...updates }
    this.saveToStorage()
    return this.credentials[index]
  }

  deleteCredentials(id: string): boolean {
    const index = this.credentials.findIndex((cred) => cred.id === id)
    if (index === -1) return false

    this.credentials.splice(index, 1)
    this.saveToStorage()
    return true
  }

  // Positions management
  addPosition(position: Omit<TradingPosition, "id" | "createdAt" | "updatedAt">): TradingPosition {
    const newPosition: TradingPosition = {
      ...position,
      id: Math.random().toString(36).substring(2, 15),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    this.positions.push(newPosition)
    this.saveToStorage()
    return newPosition
  }

  getPositionsByUserId(userId: string): TradingPosition[] {
    return this.positions.filter((pos) => pos.userId === userId)
  }

  updatePosition(id: string, updates: Partial<TradingPosition>): TradingPosition | null {
    const index = this.positions.findIndex((pos) => pos.id === id)
    if (index === -1) return null

    this.positions[index] = {
      ...this.positions[index],
      ...updates,
      updatedAt: new Date(),
    }
    this.saveToStorage()
    return this.positions[index]
  }

  deletePosition(id: string): boolean {
    const index = this.positions.findIndex((pos) => pos.id === id)
    if (index === -1) return false

    this.positions.splice(index, 1)
    this.saveToStorage()
    return true
  }
}

export const tradingAPIStorage = new TradingAPIStorage()
