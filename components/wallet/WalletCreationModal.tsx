"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wallet, Shield, Plus, Minus } from "lucide-react"
import { validateAddress } from "@/lib/wallet-storage"

interface WalletCreationModalProps {
  isOpen: boolean
  onClose: () => void
  onWalletCreated: () => void
  userId: string
}

export default function WalletCreationModal({ isOpen, onClose, onWalletCreated, userId }: WalletCreationModalProps) {
  const [step, setStep] = useState(1)
  const [walletType, setWalletType] = useState<"single" | "multisig">("single")
  const [name, setName] = useState("")
  const [network, setNetwork] = useState("mainnet")
  const [owners, setOwners] = useState([""])
  const [threshold, setThreshold] = useState(1)
  const [isCreating, setIsCreating] = useState(false)

  const addOwner = () => {
    setOwners([...owners, ""])
  }

  const removeOwner = (index: number) => {
    if (owners.length > 1) {
      setOwners(owners.filter((_, i) => i !== index))
      if (threshold > owners.length - 1) {
        setThreshold(owners.length - 1)
      }
    }
  }

  const updateOwner = (index: number, address: string) => {
    const newOwners = [...owners]
    newOwners[index] = address
    setOwners(newOwners)
  }

  const validateForm = () => {
    if (!name.trim()) return false

    if (walletType === "multisig") {
      const validOwners = owners.filter((owner) => owner.trim() && validateAddress(owner))
      return validOwners.length >= threshold && threshold >= 1
    }

    return true
  }

  const handleCreate = async () => {
    if (!validateForm()) {
      console.log("Form validation failed")
      return
    }

    setIsCreating(true)
    try {
      const payload = {
        userId,
        name: name.trim(),
        type: walletType,
        network,
        ...(walletType === "multisig" && {
          owners: owners.filter((owner) => owner.trim() && validateAddress(owner)),
          threshold,
        }),
      }

      console.log("Sending wallet creation request:", payload)

      const response = await fetch("/api/wallet/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      console.log("Response status:", response.status)
      const responseData = await response.json()
      console.log("Response data:", responseData)

      if (response.ok && responseData.success) {
        console.log("Wallet created successfully:", responseData.wallet)
        onWalletCreated()
        onClose()
        resetForm()
        alert("Wallet created successfully!")
      } else {
        console.error("Wallet creation failed:", responseData)
        throw new Error(responseData.error || "Failed to create wallet")
      }
    } catch (error) {
      console.error("Wallet creation error:", error)
      alert(`Failed to create wallet: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsCreating(false)
    }
  }

  const resetForm = () => {
    setStep(1)
    setWalletType("single")
    setName("")
    setNetwork("mainnet")
    setOwners([""])
    setThreshold(1)
  }

  const handleClose = () => {
    onClose()
    resetForm()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Wallet</DialogTitle>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card
                className={`cursor-pointer transition-all ${
                  walletType === "single" ? "ring-2 ring-blue-500" : "hover:shadow-md"
                }`}
                onClick={() => setWalletType("single")}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wallet className="h-5 w-5" />
                    Single Signature
                  </CardTitle>
                  <CardDescription>Standard wallet controlled by one private key</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="secondary">Easy to use</Badge>
                    <Badge variant="secondary">Quick transactions</Badge>
                    <Badge variant="secondary">Personal use</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card
                className={`cursor-pointer transition-all ${
                  walletType === "multisig" ? "ring-2 ring-blue-500" : "hover:shadow-md"
                }`}
                onClick={() => setWalletType("multisig")}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Multi-Signature
                  </CardTitle>
                  <CardDescription>Secure wallet requiring multiple signatures</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="secondary">Enhanced security</Badge>
                    <Badge variant="secondary">Shared control</Badge>
                    <Badge variant="secondary">Business use</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Wallet Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter wallet name"
                />
              </div>

              <div>
                <Label htmlFor="network">Network</Label>
                <Select value={network} onValueChange={setNetwork}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mainnet">Ethereum Mainnet</SelectItem>
                    <SelectItem value="goerli">Goerli Testnet</SelectItem>
                    <SelectItem value="polygon">Polygon</SelectItem>
                    <SelectItem value="arbitrum">Arbitrum</SelectItem>
                    <SelectItem value="optimism">Optimism</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={() => (walletType === "single" ? handleCreate() : setStep(2))} disabled={!name.trim()}>
                {walletType === "single" ? "Create Wallet" : "Next"}
              </Button>
            </div>
          </div>
        )}

        {step === 2 && walletType === "multisig" && (
          <div className="space-y-6">
            <div>
              <Label className="text-base font-medium">Wallet Owners</Label>
              <p className="text-sm text-gray-600 mb-4">
                Add the Ethereum addresses that will control this multisig wallet
              </p>

              <div className="space-y-3">
                {owners.map((owner, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={owner}
                      onChange={(e) => updateOwner(index, e.target.value)}
                      placeholder="0x..."
                      className={owner && !validateAddress(owner) ? "border-red-500" : ""}
                    />
                    {owners.length > 1 && (
                      <Button variant="outline" size="icon" onClick={() => removeOwner(index)}>
                        <Minus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}

                <Button variant="outline" onClick={addOwner} className="w-full" disabled={owners.length >= 10}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Owner
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="threshold">Required Signatures</Label>
              <p className="text-sm text-gray-600 mb-2">Number of signatures required to execute transactions</p>
              <Select value={threshold.toString()} onValueChange={(value) => setThreshold(Number.parseInt(value))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: owners.filter((o) => o.trim()).length }, (_, i) => (
                    <SelectItem key={i + 1} value={(i + 1).toString()}>
                      {i + 1} of {owners.filter((o) => o.trim()).length}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
                <Button onClick={handleCreate} disabled={!validateForm() || isCreating}>
                  {isCreating ? "Creating..." : "Create Multisig Wallet"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
