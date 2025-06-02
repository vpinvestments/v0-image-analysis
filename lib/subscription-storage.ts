// Shared subscription storage
export interface VPVaultSubscription {
  id: string
  userId: string
  monthlyAmount: number
  securityModule: string
  paymentMethod: string
  cryptoCurrency?: string
  cardNumber?: string
  bankName?: string
  status: string
  createdAt: string
  nextBillingDate: string
  currentValue: number
  totalInvested: number
  performance: number
}

// In-memory storage (in production, this would be a database)
const subscriptions: VPVaultSubscription[] = []

export const subscriptionStorage = {
  add: (subscription: VPVaultSubscription) => {
    subscriptions.push(subscription)
    console.log("Added subscription:", subscription)
    console.log("Total subscriptions:", subscriptions.length)
  },

  getAll: () => {
    console.log("Getting all subscriptions:", subscriptions)
    return subscriptions
  },

  getByUserId: (userId: string) => {
    const userSubs = subscriptions.filter((sub) => sub.userId === userId)
    console.log(`Getting subscriptions for user ${userId}:`, userSubs)
    return userSubs
  },

  getActive: () => {
    const activeSubs = subscriptions.filter((sub) => sub.status === "active")
    console.log("Getting active subscriptions:", activeSubs)
    return activeSubs
  },
}
