export interface Wallet {
  id: string
  name: string
  address: string
  balance: number
  currency: "ETH" | "BTC" | "USD"
}

export interface Transaction {
  id: string
  walletId: string
  type: "send" | "receive"
  amount: number
  currency: string
  timestamp: string
  toAddress?: string
  fromAddress?: string
}
