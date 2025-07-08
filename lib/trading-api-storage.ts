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
    this.initializeMockAccounts()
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

  private initializeMockAccounts() {
    // Only add mock accounts if no credentials exist
    if (this.credentials.length === 0) {
      const mockAccounts: Omit<ExchangeCredentials, "id" | "createdAt">[] = [
        {
          userId: "demo-user",
          exchange: "binance",
          name: "Binance Demo Account",
          apiKey: "demo_binance_api_key_12345",
          apiSecret: "demo_binance_secret_67890",
          sandbox: true,
          isActive: true,
          permissions: ["spot", "futures", "margin", "wallet"],
          lastUsed: new Date(Date.now() - 86400000), // 1 day ago
        },
        {
          userId: "demo-user",
          exchange: "kucoin",
          name: "KuCoin Trading Account",
          apiKey: "demo_kucoin_api_key_abcde",
          apiSecret: "demo_kucoin_secret_fghij",
          passphrase: "demo_passphrase_123",
          sandbox: true,
          isActive: true,
          permissions: ["spot", "futures", "margin"],
          lastUsed: new Date(Date.now() - 172800000), // 2 days ago
        },
        {
          userId: "demo-user",
          exchange: "okx",
          name: "OKX Futures Account",
          apiKey: "demo_okx_api_key_xyz789",
          apiSecret: "demo_okx_secret_uvw456",
          passphrase: "demo_okx_pass_789",
          sandbox: true,
          isActive: true,
          permissions: ["futures", "spot", "options"],
          lastUsed: new Date(Date.now() - 3600000), // 1 hour ago
        },
      ]

      mockAccounts.forEach((account) => {
        this.addCredentials(account)
      })

      // Add some mock positions
      this.addMockPositions()
    }
  }

  private addMockPositions() {
    const mockPositions: Omit<TradingPosition, "id" | "createdAt" | "updatedAt">[] = [
      {
        userId: "demo-user",
        exchangeId: this.credentials.find((c) => c.exchange === "binance")?.id || "binance-demo",
        symbol: "BTCUSDT",
        side: "long",
        size: 0.5,
        entryPrice: 43250.0,
        currentPrice: 44100.0,
        pnl: 425.0,
        pnlPercent: 1.96,
        margin: 2162.5,
        leverage: 10,
      },
      {
        userId: "demo-user",
        exchangeId: this.credentials.find((c) => c.exchange === "kucoin")?.id || "kucoin-demo",
        symbol: "ETHUSDT",
        side: "short",
        size: 2.0,
        entryPrice: 2650.0,
        currentPrice: 2620.0,
        pnl: 60.0,
        pnlPercent: 1.13,
        margin: 1325.0,
        leverage: 4,
      },
      {
        userId: "demo-user",
        exchangeId: this.credentials.find((c) => c.exchange === "okx")?.id || "okx-demo",
        symbol: "BTCUSDT",
        side: "long",
        size: 0.25,
        entryPrice: 43800.0,
        currentPrice: 44100.0,
        pnl: 75.0,
        pnlPercent: 0.68,
        margin: 1095.0,
        leverage: 20,
      },
    ]

    mockPositions.forEach((position) => {
      this.addPosition(position)
    })
  }
}

export const tradingAPIStorage = new TradingAPIStorage()
