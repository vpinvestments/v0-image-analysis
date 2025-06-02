export interface Wallet {
  id: string
  userId: string
  name: string
  address: string
  type: "single" | "multisig"
  network: string
  balance: {
    eth: string
    usd: string
  }
  createdAt: string
  // Multisig specific
  owners?: string[]
  threshold?: number
  safeAddress?: string
  safeVersion?: string
  deploymentStatus?: "pending" | "deployed" | "failed"
}

export interface Transaction {
  id: string
  walletId: string
  hash: string
  safeTxHash?: string
  from: string
  to: string
  value: string
  status: "pending" | "confirmed" | "failed" | "awaiting_confirmations"
  timestamp: string
  gasUsed?: string
  gasPrice?: string
  type: "send" | "receive" | "multisig"
  confirmations?: number
  requiredConfirmations?: number
  confirmedBy?: string[]
}

// In-memory storage (replace with database in production)
const wallets: Wallet[] = []
const transactions: Transaction[] = []

export const walletStorage = {
  // Wallet operations
  createWallet: (wallet: Omit<Wallet, "id" | "createdAt">) => {
    console.log("Creating wallet in storage:", wallet)
    const newWallet: Wallet = {
      ...wallet,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    }
    wallets.push(newWallet)
    console.log("Wallet added to storage. Total wallets:", wallets.length)
    return newWallet
  },

  getWalletsByUserId: (userId: string) => {
    console.log("Getting wallets for user:", userId)
    const userWallets = wallets.filter((wallet) => wallet.userId === userId)
    console.log("Found wallets:", userWallets)
    return userWallets
  },

  getWalletById: (walletId: string) => {
    return wallets.find((wallet) => wallet.id === walletId)
  },

  updateWallet: (walletId: string, updates: Partial<Wallet>) => {
    const index = wallets.findIndex((wallet) => wallet.id === walletId)
    if (index !== -1) {
      wallets[index] = { ...wallets[index], ...updates }
      return wallets[index]
    }
    return null
  },

  deleteWallet: (walletId: string) => {
    const index = wallets.findIndex((wallet) => wallet.id === walletId)
    if (index !== -1) {
      wallets.splice(index, 1)
      return true
    }
    return false
  },

  // Transaction operations
  addTransaction: (transaction: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9),
    }
    transactions.push(newTransaction)
    return newTransaction
  },

  getTransactionsByWalletId: (walletId: string) => {
    return transactions.filter((tx) => tx.walletId === walletId)
  },

  updateTransaction: (transactionId: string, updates: Partial<Transaction>) => {
    const index = transactions.findIndex((tx) => tx.id === transactionId)
    if (index !== -1) {
      transactions[index] = { ...transactions[index], ...updates }
      return transactions[index]
    }
    return null
  },
}

// Utility functions
export const generateWalletAddress = () => {
  // Generate a mock Ethereum address for demo purposes
  const randomHex = () => Math.floor(Math.random() * 16).toString(16)
  const address = "0x" + Array.from({ length: 40 }, randomHex).join("")

  return {
    address,
    privateKey: "0x" + Array.from({ length: 64 }, randomHex).join(""),
    mnemonic: "demo mnemonic phrase for testing purposes only",
  }
}

export const validateAddress = (address: string) => {
  // Simple Ethereum address validation
  return /^0x[a-fA-F0-9]{40}$/.test(address)
}
