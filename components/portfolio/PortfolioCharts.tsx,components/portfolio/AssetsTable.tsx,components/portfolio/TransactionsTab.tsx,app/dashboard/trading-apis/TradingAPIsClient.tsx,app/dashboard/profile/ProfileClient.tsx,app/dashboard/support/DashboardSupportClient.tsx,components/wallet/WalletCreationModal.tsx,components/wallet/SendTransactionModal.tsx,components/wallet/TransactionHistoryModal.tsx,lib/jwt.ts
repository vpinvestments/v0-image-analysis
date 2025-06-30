// PortfolioCharts.tsx
const PortfolioCharts = () => {
  return <div>{/* Portfolio Charts Content */}</div>
}

export default PortfolioCharts
export { default as PortfolioCharts } from "./PortfolioCharts"

// AssetsTable.tsx
const AssetsTable = () => {
  return <div>{/* Assets Table Content */}</div>
}

export default AssetsTable;
export { default as AssetsTable } from "./AssetsTable"

// TransactionsTab.tsx
const TransactionsTab = () => {
  return <div>{/* Transactions Tab Content */}</div>
}

export default TransactionsTab;
export { default as TransactionsTab } from "./TransactionsTab"

// TradingAPIsClient.tsx
const TradingAPIsClient = () => {
  return <div>{/* Trading APIs Client Content */}</div>
}

export default TradingAPIsClient;
export { default as TradingAPIsClient } from "./TradingAPIsClient"

// ProfileClient.tsx
const ProfileClient = () => {
  return <div>{/* Profile Client Content */}</div>
}

export default ProfileClient;
export { default as ProfileClient } from "./ProfileClient"

// DashboardSupportClient.tsx
const DashboardSupportClient = () => {
  return <div>{/* Dashboard Support Client Content */}</div>
}

export default DashboardSupportClient;
export { default as DashboardSupportClient } from "./DashboardSupportClient"

// WalletCreationModal.tsx
const WalletCreationModal = () => {
  return <div>{/* Wallet Creation Modal Content */}</div>
}

export default WalletCreationModal;
export { default as WalletCreationModal } from "./WalletCreationModal"

// SendTransactionModal.tsx
const SendTransactionModal = () => {
  return <div>{/* Send Transaction Modal Content */}</div>
}

export default SendTransactionModal;
export { default as SendTransactionModal } from "./SendTransactionModal"

// TransactionHistoryModal.tsx
const TransactionHistoryModal = () => {
  return <div>{/* Transaction History Modal Content */}</div>
}

export default TransactionHistoryModal;
export { default as TransactionHistoryModal } from "./TransactionHistoryModal"

// lib/jwt.ts
import { jwtVerify, SignJWT } from "jose"

const secretKey = process.env.JWT_SECRET || "secret"

export type JWTPayload = {
  sub: string
  name: string
  email: string
  isAdmin: boolean
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const verified = await jwtVerify(token, new TextEncoder().encode(secretKey))
    return verified.payload as JWTPayload
  } catch (error) {
    return null
  }
}

export async function createToken(payload: JWTPayload): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(secretKey))
}

export function extractTokenFromHeader(authHeader: string | null): string | null {
  if (!authHeader) return null
  if (!authHeader.startsWith("Bearer ")) return null
  return authHeader.split(" ")[1]
}

// Helpers required for server-side auth checks
export function verifyAdminToken(token: string): JWTPayload | null {
  const payload = verifyToken(token)
  return payload && payload.isAdmin ? payload : null
}

export function getUserFromRequest(req: Request): JWTPayload | null {
  const authHeader = req.headers.get("authorization")
  const token = extractTokenFromHeader(authHeader)
  return token ? verifyToken(token) : null
}
