"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/components/ui/use-toast"
import { Eye, EyeOff, Shield, ExternalLink } from "lucide-react"

interface ExchangeApiModalProps {
  exchange: string | null
  isOpen: boolean
  onClose: () => void
  onConnect: (exchange: string) => void
  userId: string
}

const exchangeInfo = {
  binance: {
    name: "Binance",
    fields: ["apiKey", "apiSecret"],
    helpUrl: "https://www.binance.com/en/support/faq/how-to-create-api-key-on-binance-360002502072",
    permissions: "Read-only permissions required",
  },
  coinbase: {
    name: "Coinbase Pro",
    fields: ["apiKey", "apiSecret", "passphrase"],
    helpUrl: "https://help.coinbase.com/en/pro/other-topics/api/how-to-create-an-api-key-for-coinbase-pro",
    permissions: "View permissions required",
  },
  kraken: {
    name: "Kraken",
    fields: ["apiKey", "apiSecret"],
    helpUrl: "https://support.kraken.com/hc/en-us/articles/360000919966-How-to-generate-an-API-key-pair-",
    permissions: "Query Funds and Query Ledger Entries permissions required",
  },
  kucoin: {
    name: "KuCoin",
    fields: ["apiKey", "apiSecret", "passphrase"],
    helpUrl: "https://docs.kucoin.com/#create-an-api",
    permissions: "General and Trade permissions required",
  },
  bybit: {
    name: "Bybit",
    fields: ["apiKey", "apiSecret"],
    helpUrl: "https://www.bybit.com/en-US/help-center/bybitHC_Article?language=en_US&id=000001755",
    permissions: "Read-only permissions required",
  },
  okx: {
    name: "OKX",
    fields: ["apiKey", "apiSecret", "passphrase"],
    helpUrl: "https://www.okx.com/support/hc/en-us/articles/360005329952-How-to-create-an-API-key-",
    permissions: "Read permissions required",
  },
}

export default function ExchangeApiModal({ exchange, isOpen, onClose, onConnect, userId }: ExchangeApiModalProps) {
  const { toast } = useToast()
  const [credentials, setCredentials] = useState({
    apiKey: "",
    apiSecret: "",
    passphrase: "",
  })
  const [showSecrets, setShowSecrets] = useState({
    apiKey: false,
    apiSecret: false,
    passphrase: false,
  })
  const [isConnecting, setIsConnecting] = useState(false)

  if (!exchange || !exchangeInfo[exchange as keyof typeof exchangeInfo]) {
    return null
  }

  const info = exchangeInfo[exchange as keyof typeof exchangeInfo]

  const handleConnect = async () => {
    if (!credentials.apiKey || !credentials.apiSecret) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    if (info.fields.includes("passphrase") && !credentials.passphrase) {
      toast({
        title: "Error",
        description: "Passphrase is required for this exchange",
        variant: "destructive",
      })
      return
    }

    setIsConnecting(true)

    try {
      const response = await fetch(`/api/crypto-tax/exchanges/${exchange}/connect`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          ...credentials,
        }),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: `${info.name} connected successfully`,
        })
        onConnect(exchange)
        onClose()
        setCredentials({ apiKey: "", apiSecret: "", passphrase: "" })
      } else {
        const error = await response.json()
        toast({
          title: "Connection Failed",
          description: error.error || "Failed to connect to exchange",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error connecting exchange:", error)
      toast({
        title: "Error",
        description: "Failed to connect to exchange",
        variant: "destructive",
      })
    } finally {
      setIsConnecting(false)
    }
  }

  const toggleShowSecret = (field: keyof typeof showSecrets) => {
    setShowSecrets((prev) => ({ ...prev, [field]: !prev[field] }))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect {info.name}</DialogTitle>
          <DialogDescription>
            Enter your {info.name} API credentials to import transactions automatically
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Alert>
            <Shield className="h-4 w-4" />
            <AlertDescription>
              Your API keys are encrypted and stored securely. We only use read-only permissions and never access your
              funds.
            </AlertDescription>
          </Alert>

          <div className="space-y-4">
            <div>
              <Label htmlFor="apiKey">API Key</Label>
              <div className="relative">
                <Input
                  id="apiKey"
                  type={showSecrets.apiKey ? "text" : "password"}
                  value={credentials.apiKey}
                  onChange={(e) => setCredentials({ ...credentials, apiKey: e.target.value })}
                  placeholder="Enter your API key"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => toggleShowSecret("apiKey")}
                >
                  {showSecrets.apiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="apiSecret">API Secret</Label>
              <div className="relative">
                <Input
                  id="apiSecret"
                  type={showSecrets.apiSecret ? "text" : "password"}
                  value={credentials.apiSecret}
                  onChange={(e) => setCredentials({ ...credentials, apiSecret: e.target.value })}
                  placeholder="Enter your API secret"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => toggleShowSecret("apiSecret")}
                >
                  {showSecrets.apiSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {info.fields.includes("passphrase") && (
              <div>
                <Label htmlFor="passphrase">Passphrase</Label>
                <div className="relative">
                  <Input
                    id="passphrase"
                    type={showSecrets.passphrase ? "text" : "password"}
                    value={credentials.passphrase}
                    onChange={(e) => setCredentials({ ...credentials, passphrase: e.target.value })}
                    placeholder="Enter your passphrase"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => toggleShowSecret("passphrase")}
                  >
                    {showSecrets.passphrase ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            )}
          </div>

          <Alert>
            <AlertDescription>
              <strong>Required permissions:</strong> {info.permissions}
              <br />
              <a
                href={info.helpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 mt-1"
              >
                How to create API keys <ExternalLink className="h-3 w-3 ml-1" />
              </a>
            </AlertDescription>
          </Alert>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleConnect} disabled={isConnecting}>
              {isConnecting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Connecting...
                </>
              ) : (
                "Connect Exchange"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
