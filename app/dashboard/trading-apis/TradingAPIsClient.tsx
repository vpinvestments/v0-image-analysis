"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, TrendingUp, AlertTriangle, Trash2, Eye, EyeOff, ArrowLeft } from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"
import { ExchangeConnectionModal } from "@/components/trading/ExchangeConnectionModal"
import { TradingInterface } from "@/components/trading/TradingInterface"
import { PositionsTable } from "@/components/trading/PositionsTable"
import type { User } from "@/lib/database"
import { useRouter } from "next/navigation"

type ExchangeCredentials = {
  id: string
  exchange: "binance" | "kucoin" | "okx"
  name: string
  sandbox: boolean
  isActive: boolean
  createdAt: Date
  lastUsed?: Date
  permissions: string[]
  apiKey: string
}

type TradingPosition = {
  id: string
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

interface TradingAPIsClientProps {
  user: User
}

export default function TradingAPIsClient({ user }: TradingAPIsClientProps) {
  const [credentials, setCredentials] = useState<ExchangeCredentials[]>([])
  const [positions, setPositions] = useState<TradingPosition[]>([])
  const [isConnectionModalOpen, setIsConnectionModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [showApiKeys, setShowApiKeys] = useState<Record<string, boolean>>({})

  const router = useRouter()

  useEffect(() => {
    fetchCredentials()
    fetchPositions()
  }, [])

  const fetchCredentials = async () => {
    try {
      const response = await fetch("/api/trading/credentials")
      if (response.ok) {
        const data = await response.json()
        setCredentials(data.credentials)
      }
    } catch (error) {
      console.error("Error fetching credentials:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchPositions = async () => {
    try {
      const response = await fetch("/api/trading/positions")
      if (response.ok) {
        const data = await response.json()
        setPositions(data.positions)
      }
    } catch (error) {
      console.error("Error fetching positions:", error)
    }
  }

  const handleDeleteCredentials = async (id: string) => {
    if (!confirm("Are you sure you want to delete these API credentials?")) {
      return
    }

    try {
      const response = await fetch(`/api/trading/credentials/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setCredentials((prev) => prev.filter((cred) => cred.id !== id))
      }
    } catch (error) {
      console.error("Error deleting credentials:", error)
    }
  }

  const toggleApiKeyVisibility = (id: string) => {
    setShowApiKeys((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const getExchangeIcon = (exchange: string) => {
    const icons = {
      binance: "🟡",
      kucoin: "🟢",
      okx: "⚫",
    }
    return icons[exchange as keyof typeof icons] || "📈"
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <FluidContainer>
      <div className="py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Trading APIs</h1>
          <p className="text-gray-600">
            Connect your exchange accounts to trade Bitcoin and Ethereum futures across multiple platforms
          </p>
        </div>

        <Tabs defaultValue="connections" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="connections">API Connections</TabsTrigger>
            <TabsTrigger value="trading">Multi-Exchange Trading</TabsTrigger>
            <TabsTrigger value="positions">Active Positions</TabsTrigger>
          </TabsList>

          <TabsContent value="connections" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Connected Exchanges</h2>
              <Button onClick={() => setIsConnectionModalOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Exchange
              </Button>
            </div>

            {credentials.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <TrendingUp className="h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No exchanges connected</h3>
                  <p className="text-gray-500 text-center mb-4">
                    Connect your first exchange to start trading Bitcoin and Ethereum futures
                  </p>
                  <Button onClick={() => setIsConnectionModalOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Connect Exchange
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {credentials.map((cred) => (
                  <Card key={cred.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">{getExchangeIcon(cred.exchange)}</span>
                          <div>
                            <CardTitle className="text-lg capitalize">{cred.exchange}</CardTitle>
                            <CardDescription>{cred.name}</CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {cred.sandbox && <Badge variant="secondary">Sandbox</Badge>}
                          <Badge variant={cred.isActive ? "default" : "secondary"}>
                            {cred.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-gray-700">API Key</label>
                        <div className="flex items-center space-x-2 mt-1">
                          <code className="flex-1 px-2 py-1 bg-gray-100 rounded text-sm font-mono">
                            {showApiKeys[cred.id] ? cred.apiKey : cred.apiKey}
                          </code>
                          <Button variant="ghost" size="sm" onClick={() => toggleApiKeyVisibility(cred.id)}>
                            {showApiKeys[cred.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700">Permissions</label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {cred.permissions.map((permission) => (
                            <Badge key={permission} variant="outline" className="text-xs">
                              {permission}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <span className="text-xs text-gray-500">
                          Added {new Date(cred.createdAt).toLocaleDateString()}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteCredentials(cred.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="trading" className="space-y-6">
            {credentials.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <AlertTriangle className="h-12 w-12 text-yellow-500 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No exchanges connected</h3>
                  <p className="text-gray-500 text-center mb-4">
                    You need to connect at least one exchange to start trading
                  </p>
                  <Button onClick={() => setIsConnectionModalOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Connect Exchange
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <TradingInterface credentials={credentials} onTradeExecuted={fetchPositions} />
            )}
          </TabsContent>

          <TabsContent value="positions" className="space-y-6">
            <PositionsTable positions={positions} credentials={credentials} />
          </TabsContent>
        </Tabs>

        <ExchangeConnectionModal
          isOpen={isConnectionModalOpen}
          onClose={() => setIsConnectionModalOpen(false)}
          onSuccess={() => {
            fetchCredentials()
            setIsConnectionModalOpen(false)
          }}
        />
      </div>
    </FluidContainer>
  )
}
