"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wallet, Shield, Plus, Minus, Users, Lock, Info } from "lucide-react"

interface WalletCreationModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  userId: string
}

export default function WalletCreationModal({ isOpen, onClose, onSuccess, userId }: WalletCreationModalProps) {
  const [step, setStep] = useState(1)
  const [walletType, setWalletType] = useState<"single" | "multisig">("single")
  const [name, setName] = useState("")
  const [network, setNetwork] = useState("mainnet")
  const [owners, setOwners] = useState([""]) // Keep initial for single-sig
  const [threshold, setThreshold] = useState(1) // Keep initial for single-sig
  const [isCreating, setIsCreating] = useState(false)

  // Keep threshold within valid range whenever owners (or walletType) change
  useEffect(() => {
    if (walletType !== "multisig") return
    const max = Math.max(1, owners.length)
    if (threshold > max) setThreshold(max)
  }, [owners, threshold, walletType])

  // Add this new handler function
  const handleSetWalletType = (type: "single" | "multisig") => {
    setWalletType(type)
    if (type === "multisig") {
      setOwners(["", ""]) // Default to two owner fields for 2-of-2
      setThreshold(2) // Default threshold to 2
    } else {
      // Reset if switching to single or from a previous multisig configuration
      setOwners([""])
      setThreshold(1)
    }
  }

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

  const validateAddress = (address: string) => {
    // Simple Ethereum address validation
    return /^0x[a-fA-F0-9]{40}$/.test(address)
  }

  const validateForm = () => {
    if (!name.trim()) return false

    if (walletType === "multisig") {
      const validOwners = owners.filter((owner) => owner.trim() && validateAddress(owner))
      return validOwners.length >= threshold && threshold >= 1 && validOwners.length === owners.length
    }

    return true
  }

  const handleCreate = async () => {
    if (!validateForm()) {
      console.log("Form validation failed")
      alert("Please fill in all required fields correctly.")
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

      // Check if response is JSON
      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        const textResponse = await response.text()
        console.error("Non-JSON response received:", textResponse)
        throw new Error("Server returned non-JSON response. Please check the console for details.")
      }

      const responseData = await response.json()
      console.log("Response data:", responseData)

      if (response.ok && responseData.success) {
        console.log("Wallet created successfully:", responseData.wallet)
        onSuccess()
        onClose()
        resetForm()
        alert(
          walletType === "multisig"
            ? "Multisig wallet created! Deployment may take a few moments."
            : "Wallet created successfully!",
        )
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
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-800 border-slate-700">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white">
            <Wallet className="h-5 w-5" />
            Create New Cryptocurrency Wallet
          </DialogTitle>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-6">
            <Alert className="bg-blue-900/50 border-blue-500/50">
              <Info className="h-4 w-4" />
              <AlertDescription className="text-blue-100">
                Choose between a standard single-signature wallet or a secure multi-signature wallet powered by Safe.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card
                className={`cursor-pointer transition-all ${
                  walletType === "single"
                    ? "ring-2 ring-blue-500 bg-blue-900/30 border-blue-500"
                    : "hover:shadow-md bg-slate-700/50 border-slate-600"
                }`}
                onClick={() => handleSetWalletType("single")}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Wallet className="h-5 w-5" />
                    Single Signature Wallet
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Standard wallet controlled by one private key
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Easy to use
                    </Badge>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      Quick transactions
                    </Badge>
                    <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                      Personal use
                    </Badge>
                  </div>
                  <div className="mt-4 text-sm text-gray-300">
                    <p>• Instant transaction execution</p>
                    <p>• Lower gas costs</p>
                    <p>• Simple setup</p>
                  </div>
                </CardContent>
              </Card>

              <Card
                className={`cursor-pointer transition-all ${
                  walletType === "multisig"
                    ? "ring-2 ring-blue-500 bg-blue-900/30 border-blue-500"
                    : "hover:shadow-md bg-slate-700/50 border-slate-600"
                }`}
                onClick={() => handleSetWalletType("multisig")}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Shield className="h-5 w-5" />
                    Multi-Signature Safe Wallet
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Enhanced security with multiple approvals, powered by Safe.global
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="secondary" className="bg-red-100 text-red-800">
                      Maximum Security
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                      Shared Control
                    </Badge>
                    <Badge variant="secondary" className="bg-indigo-100 text-indigo-800">
                      Team Wallets
                    </Badge>
                  </div>
                  <div className="mt-4 text-sm text-gray-300">
                    <p>• Requires multiple approvals</p>
                    <p>• Institutional-grade security</p>
                    <p>• Perfect for organizations</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-white">
                  Wallet Name *
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter a descriptive name for your wallet"
                  className="mt-1 bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div>
                <Label htmlFor="network" className="text-white">
                  Blockchain Network *
                </Label>
                <Select value={network} onValueChange={setNetwork}>
                  <SelectTrigger className="mt-1 bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="mainnet">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        Ethereum Mainnet
                      </div>
                    </SelectItem>
                    <SelectItem value="goerli">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        Goerli Testnet
                      </div>
                    </SelectItem>
                    <SelectItem value="polygon">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        Polygon
                      </div>
                    </SelectItem>
                    <SelectItem value="arbitrum">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                        Arbitrum
                      </div>
                    </SelectItem>
                    <SelectItem value="optimism">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        Optimism
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={handleClose}
                className="border-slate-600 text-white hover:bg-slate-700 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                onClick={() => (walletType === "single" ? handleCreate() : setStep(2))}
                disabled={!name.trim()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {walletType === "single" ? "Create Wallet" : "Configure Multisig"}
              </Button>
            </div>
          </div>
        )}

        {step === 2 && walletType === "multisig" && (
          <div className="space-y-6">
            <Alert className="bg-blue-900/50 border-blue-500/50">
              <Users className="h-4 w-4" />
              <AlertDescription className="text-blue-100">
                Configure your Safe multisig wallet. Add owner addresses and set the required number of signatures for
                transactions.
              </AlertDescription>
            </Alert>

            <div>
              <Label className="text-base font-medium text-white">Wallet Owners *</Label>
              <p className="text-sm text-gray-300 mb-4">
                Add the Ethereum addresses that will control this multisig wallet. Each owner can propose and approve
                transactions.
              </p>

              <div className="space-y-3">
                {owners.map((owner, index) => (
                  <div key={index} className="flex gap-2">
                    <div className="flex-1">
                      <Input
                        value={owner}
                        onChange={(e) => updateOwner(index, e.target.value)}
                        placeholder="0x1234567890123456789012345678901234567890"
                        className={`bg-slate-700 border-slate-600 text-white ${
                          owner && !validateAddress(owner) ? "border-red-500" : ""
                        }`}
                      />
                      {owner && !validateAddress(owner) && (
                        <p className="text-xs text-red-400 mt-1">Invalid Ethereum address</p>
                      )}
                    </div>
                    {owners.length > 1 && (
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => removeOwner(index)}
                        className="border-slate-600 text-white hover:bg-slate-700"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}

                <Button
                  variant="outline"
                  onClick={addOwner}
                  className="w-full border-slate-600 text-white hover:bg-slate-700 bg-transparent"
                  disabled={owners.length >= 10}
                  type="button"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Owner {owners.length >= 10 && "(Maximum 10 owners)"}
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="threshold" className="text-base font-medium text-white">
                Required Signatures *
              </Label>
              <p className="text-sm text-gray-300 mb-2">
                Number of owner signatures required to execute transactions. Higher numbers mean more security but
                slower execution.
              </p>
              <Select value={threshold.toString()} onValueChange={(value) => setThreshold(Number.parseInt(value))}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  {Array.from({ length: Math.max(1, owners.length) }, (_, i) => {
                    const numSigs = i + 1
                    return (
                      <SelectItem key={numSigs} value={numSigs.toString()}>
                        <div className="flex items-center gap-2">
                          <Lock className="h-3 w-3" />
                          {numSigs} of {owners.length} signature{owners.length === 1 ? "" : "s"} required
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            </div>

            <Card className="bg-blue-900/30 border-blue-500/50">
              <CardHeader>
                <CardTitle className="text-sm text-white">Security Summary</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-300">
                <div className="space-y-2">
                  <p>
                    <strong>Owners:</strong> {owners.filter((o) => o.trim() && validateAddress(o)).length} valid
                    addresses
                  </p>
                  <p>
                    <strong>Threshold:</strong> {threshold} signature(s) required
                  </p>
                  <p>
                    <strong>Security Level:</strong>{" "}
                    {threshold === 1 ? "Standard" : threshold >= owners.length / 2 ? "High" : "Medium"}
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="border-slate-600 text-white hover:bg-slate-700"
              >
                Back
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleClose}
                  className="border-slate-600 text-white hover:bg-slate-700 bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreate}
                  disabled={!validateForm() || isCreating}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isCreating ? "Creating Safe Wallet..." : "Create Multisig Wallet"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
