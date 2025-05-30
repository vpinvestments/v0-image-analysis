"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { FluidContainer } from "@/components/fluid-container"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, AlertCircle } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [debugInfo, setDebugInfo] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  useEffect(() => {
    // Check for messages from URL parameters
    const message = searchParams.get("message")
    const errorParam = searchParams.get("error")

    if (message === "registration_success") {
      setSuccessMessage("Account created successfully! Please sign in with your credentials.")
    }

    if (errorParam === "session_error") {
      setError("Your session has expired. Please sign in again.")
    }

    // Clean up URL parameters
    if (message || errorParam) {
      const newUrl = window.location.pathname
      window.history.replaceState({}, "", newUrl)
    }
  }, [searchParams])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (error) setError(null)
    if (debugInfo) setDebugInfo(null)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setDebugInfo(null)

    console.log("=== LOGIN FORM SUBMIT ===")
    console.log("Login attempt for email:", formData.email)

    // Client-side validation
    if (!formData.email || !formData.password) {
      setError("Please enter both email and password")
      setIsLoading(false)
      return
    }

    try {
      console.log("Sending login request...")
      setDebugInfo("Sending login request...")

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      })

      console.log("Login response status:", response.status)
      setDebugInfo(`Response status: ${response.status}`)

      const data = await response.json()
      console.log("Login response data:", data)

      if (!response.ok) {
        console.error("Login failed:", data)
        setDebugInfo(`Login failed: ${data.error}`)
        throw new Error(data.error || "Login failed")
      }

      console.log("Login successful! Redirecting to dashboard...")
      setDebugInfo("Login successful! Redirecting...")

      // Force a page reload to ensure session is properly set
      window.location.href = "/dashboard"
    } catch (err) {
      console.error("Login error:", err)
      const errorMessage = err instanceof Error ? err.message : "An error occurred during login"
      setError(errorMessage)
      setDebugInfo(`Error: ${errorMessage}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <FluidContainer className="py-8">
      <div className="max-w-md mx-auto">
        <Card className="border-0 shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
            <CardDescription>Enter your credentials to access your account</CardDescription>
          </CardHeader>
          <CardContent>
            {successMessage && (
              <Alert className="mb-4 border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-700">{successMessage}</AlertDescription>
              </Alert>
            )}

            {debugInfo && (
              <Alert className="mb-4 border-blue-200 bg-blue-50">
                <AlertDescription className="text-blue-700">Debug: {debugInfo}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  required
                  disabled={isLoading}
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-4 p-3 bg-gray-50 rounded text-xs">
              <strong>Debug Info:</strong>
              <br />
              Email: {formData.email}
              <br />
              Password Length: {formData.password.length}
              <br />
              Loading: {isLoading ? "Yes" : "No"}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-2">
            <div className="text-sm text-center text-gray-500">
              Don't have an account?{" "}
              <Link href="/register" className="text-blue-600 hover:underline">
                Create an account
              </Link>
            </div>
            <div className="text-sm text-center">
              <Link href="/" className="text-blue-600 hover:underline">
                ← Back to Homepage
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </FluidContainer>
  )
}
