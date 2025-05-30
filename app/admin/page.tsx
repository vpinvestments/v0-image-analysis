"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Loader2, Shield, Users, Newspaper, FileText } from "lucide-react"
import { UserKYCManager } from "@/components/admin/UserKYCManager"
import { NewsManager } from "@/components/admin/NewsManager"
import { PageManager } from "@/components/admin/PageManager"

export default function AdminPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)
  const { user, token } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      console.log("Admin page - checking auth...")
      console.log("User:", user)
      console.log("Token:", token ? "Present" : "Missing")

      // Step 1: Check if user is logged in
      if (!user || !token) {
        console.log("No user or token, redirecting to login")
        router.push("/login")
        return
      }

      // Step 2: Check if user is admin
      if (user.email !== "admin@vpinvestments.com") {
        console.log("User is not admin:", user.email)
        setAuthError("Access denied. Admin privileges required.")
        setIsLoading(false)
        return
      }

      console.log("Admin access granted")
      setIsLoading(false)
    }

    // Add a small delay to ensure auth context is loaded
    const timer = setTimeout(checkAuth, 100)
    return () => clearTimeout(timer)
  }, [user, token, router])

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading Admin Dashboard</h2>
          <p className="text-gray-600">Verifying admin access...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (authError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full">
          <Alert variant="destructive" className="mb-4">
            <Shield className="h-4 w-4" />
            <AlertDescription>{authError}</AlertDescription>
          </Alert>
          <div className="text-center">
            <Button onClick={() => router.push("/")} variant="outline">
              Return to Homepage
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Admin dashboard
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {user?.name || "Administrator"}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-6 w-6 text-green-600" />
              <span className="text-sm font-medium text-green-600">Admin Access</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3">
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Users & KYC</span>
            </TabsTrigger>
            <TabsTrigger value="news" className="flex items-center space-x-2">
              <Newspaper className="h-4 w-4" />
              <span>News</span>
            </TabsTrigger>
            <TabsTrigger value="pages" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Pages</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>User & KYC Management</span>
                </CardTitle>
                <CardDescription>Manage registered users and review KYC applications</CardDescription>
              </CardHeader>
              <CardContent>
                <UserKYCManager />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="news" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Newspaper className="h-5 w-5" />
                  <span>News Article Management</span>
                </CardTitle>
                <CardDescription>Create, edit, and manage news articles</CardDescription>
              </CardHeader>
              <CardContent>
                <NewsManager />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pages" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Page Management</span>
                </CardTitle>
                <CardDescription>Create, edit, and manage website pages</CardDescription>
              </CardHeader>
              <CardContent>
                <PageManager />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
