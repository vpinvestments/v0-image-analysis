"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertTriangle, CheckCircle } from "lucide-react"

interface ExchangeConnectionModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function ExchangeConnectionModal({ isOpen, onClose, onSuccess }: ExchangeConnectionModalProps) {
  const [formData, setFormData] = useState({
    exchange: "",
    name: "",
    apiKey: "",
    apiSecret: "",
    passphrase: "",
    sandbox: false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)

    try {
      const response = await fetch("/api/trading/credentials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(true)
        setTimeout(() => {
          onSuccess()
          handleClose()
        }, 1500)
      } else {
        setError(data.error || "Failed to connect exchange")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setFormData({
      exchange: "",
      name: "",
      apiKey: "",
      apiSecret: "",
      passphrase: "",
      sandbox: false,
    })
    setError("")
    setSuccess(false)
    onClose()
  }

  const exchangeInfo = {
    binance: {
      name: "Binance",
      icon: "🟡",
      needsPassphrase: false,
      apiUrl: "https://www.binance.com/en/my/settings/api-management",
    },
    kucoin: {
      name: "KuCoin",
      icon: "🟢",
      needsPassphrase: true,
      apiUrl: "https://www.kucoin.com/account/api",
    },
    okx: {
      name: "OKX",
      icon: "⚫",
      needsPassphrase: true,
      apiUrl: "https://www.okx.com/account/my-api",
    },
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Connect Exchange API</DialogTitle>
          <DialogDescription>Add your exchange API credentials to enable multi-exchange trading</DialogDescription>
        </DialogHeader>

        {success ? (
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Exchange Connected!</h3>
            <p className="text-gray-500 text-center">
              Your {formData.exchange} API has been successfully connected and verified.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="exchange">Exchange</Label>
              <Select
                value={formData.exchange}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, exchange: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select an exchange" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(exchangeInfo).map(([key, info]) => (
                    <SelectItem key={key} value={key}>
                      <div className="flex items-center space-x-2">
                        <span>{info.icon}</span>
                        <span>{info.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Account Name</Label>
              <Input
                id="name"
                placeholder="e.g., Main Trading Account"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="apiKey">API Key</Label>
              <Input
                id="apiKey"
                type="password"
                placeholder="Enter your API key"
                value={formData.apiKey}
                onChange={(e) => setFormData((prev) => ({ ...prev, apiKey: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="apiSecret">API Secret</Label>
              <Input
                id="apiSecret"
                type="password"
                placeholder="Enter your API secret"
                value={formData.apiSecret}
                onChange={(e) => setFormData((prev) => ({ ...prev, apiSecret: e.target.value }))}
                required
              />
            </div>

            {formData.exchange && exchangeInfo[formData.exchange as keyof typeof exchangeInfo]?.needsPassphrase && (
              <div className="space-y-2">
                <Label htmlFor="passphrase">Passphrase</Label>
                <Input
                  id="passphrase"
                  type="password"
                  placeholder="Enter your passphrase"
                  value={formData.passphrase}
                  onChange={(e) => setFormData((prev) => ({ ...prev, passphrase: e.target.value }))}
                  required
                />
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Switch
                id="sandbox"
                checked={formData.sandbox}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, sandbox: checked }))}
              />
              <Label htmlFor="sandbox">Use Sandbox/Testnet</Label>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loading ? "Testing Connection..." : "Connect Exchange"}
              </Button>
            </div>
          </form>
        )}

        {formData.exchange && !success && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">API Setup Instructions</h4>
            <p className="text-sm text-blue-700 mb-2">
              Create your API credentials at:{" "}
              <a
                href={exchangeInfo[formData.exchange as keyof typeof exchangeInfo]?.apiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-800"
              >
                {exchangeInfo[formData.exchange as keyof typeof exchangeInfo]?.name} API Management
              </a>
            </p>
            <p className="text-sm text-blue-700">
              <strong>Required permissions:</strong> Spot Trading, Futures Trading, Read Account Info
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
