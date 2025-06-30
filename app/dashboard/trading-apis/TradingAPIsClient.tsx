"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Settings, Trash2 } from "lucide-react"

interface TradingAPI {
  id: string
  exchange: string
  name: string
  status: "connected" | "disconnected" | "error"
  lastSync: string
}

export default function TradingAPIsClient() {
  const [apis, setApis] = useState<TradingAPI[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data for demonstration
    setApis([
      {
        id: "1",
        exchange: "Binance",
        name: "Main Trading Account",
        status: "connected",
        lastSync: "2024-01-15 10:30:00",
      },
      {
        id: "2",
        exchange: "Coinbase",
        name: "Secondary Account",
        status: "disconnected",
        lastSync: "2024-01-14 15:45:00",
      },
    ])
    setLoading(false)
  }, [])

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Trading APIs</h1>
          <p className="text-muted-foreground">Manage your exchange API connections</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add API
        </Button>
      </div>

      <div className="grid gap-4">
        {apis.map((api) => (
          <Card key={api.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  {api.exchange}
                  <Badge variant={api.status === "connected" ? "default" : "secondary"}>{api.status}</Badge>
                </CardTitle>
                <CardDescription>{api.name}</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Last sync: {api.lastSync}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export { TradingAPIsClient }
