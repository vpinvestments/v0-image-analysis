// Safe (Gnosis Safe) API integration
export interface SafeInfo {
  address: string
  nonce: number
  threshold: number
  owners: string[]
  masterCopy: string
  modules: string[]
  fallbackHandler: string
  guard: string
  version: string
}

export interface SafeTransaction {
  safe: string
  to: string
  value: string
  data: string
  operation: number
  gasToken: string
  safeTxGas: number
  baseGas: number
  gasPrice: string
  refundReceiver: string
  nonce: number
  executionDate: string
  submissionDate: string
  modified: string
  blockNumber: number
  transactionHash: string
  safeTxHash: string
  executor: string
  isExecuted: boolean
  isSuccessful: boolean
  ethGasPrice: string
  gasUsed: number
  fee: string
  origin: string
  dataDecoded: any
  confirmationsRequired: number
  confirmations: SafeConfirmation[]
  signatures: string
}

export interface SafeConfirmation {
  owner: string
  submissionDate: string
  transactionHash: string
  confirmationType: string
  signature: string
  signatureType: string
}

export class SafeAPI {
  private baseUrl: string
  private network: string

  constructor(network = "mainnet") {
    this.network = network
    this.baseUrl = this.getBaseUrl(network)
  }

  private getBaseUrl(network: string): string {
    const urls = {
      mainnet: "https://safe-transaction-mainnet.safe.global",
      goerli: "https://safe-transaction-goerli.safe.global",
      polygon: "https://safe-transaction-polygon.safe.global",
      arbitrum: "https://safe-transaction-arbitrum.safe.global",
      optimism: "https://safe-transaction-optimism.safe.global",
    }
    return urls[network as keyof typeof urls] || urls.mainnet
  }

  async getSafeInfo(safeAddress: string): Promise<SafeInfo> {
    const response = await fetch(`${this.baseUrl}/api/v1/safes/${safeAddress}/`)
    if (!response.ok) {
      throw new Error(`Failed to fetch Safe info: ${response.statusText}`)
    }
    return response.json()
  }

  async getSafeTransactions(safeAddress: string, limit = 20): Promise<SafeTransaction[]> {
    const response = await fetch(
      `${this.baseUrl}/api/v1/safes/${safeAddress}/multisig-transactions/?limit=${limit}&ordering=-nonce`,
    )
    if (!response.ok) {
      throw new Error(`Failed to fetch Safe transactions: ${response.statusText}`)
    }
    const data = await response.json()
    return data.results
  }

  async getSafeBalance(safeAddress: string) {
    const response = await fetch(`${this.baseUrl}/api/v1/safes/${safeAddress}/balances/`)
    if (!response.ok) {
      throw new Error(`Failed to fetch Safe balance: ${response.statusText}`)
    }
    return response.json()
  }

  async getPendingTransactions(safeAddress: string): Promise<SafeTransaction[]> {
    const response = await fetch(
      `${this.baseUrl}/api/v1/safes/${safeAddress}/multisig-transactions/?executed=false&ordering=-nonce`,
    )
    if (!response.ok) {
      throw new Error(`Failed to fetch pending transactions: ${response.statusText}`)
    }
    const data = await response.json()
    return data.results
  }

  // Mock function for creating a Safe (in production, this would be done via SDK)
  async createSafe(owners: string[], threshold: number): Promise<string> {
    // This is a mock implementation
    // In production, you would use the Safe SDK to deploy a new Safe
    const mockSafeAddress = `0x${Math.random().toString(16).substr(2, 40)}`
    return mockSafeAddress
  }

  async proposeTransaction(safeAddress: string, to: string, value: string, data = "0x"): Promise<string> {
    // Mock implementation for proposing a transaction
    // In production, this would use the Safe SDK
    const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`
    return mockTxHash
  }
}
