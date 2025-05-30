"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Loader2 } from "lucide-react"
import { UserKYCManager } from "@/components/admin/UserKYCManager"
import { NewsManager } from "@/components/admin/NewsManager"
import { PageManager } from "@/components/admin/PageManager"

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { user, token } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const checkAdminAuth = async () => {
      try {
        // Check if user is logged in
        if (!user || !token) {
          router.push("/login?redirect=/admin")
          return
        }

        // Check if user is admin
        if (user.email !== "admin@vpinvestments.com") {
          setError("You don't have admin privileges")
          setTimeout(() => {
            router.push("/")
          }, 3000)
          return
        }

        // Verify token with server
        const response = await fetch("/api/admin/check-auth", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error("Authentication failed")
        }

        const data = await response.json()
        setIsAdmin(data.isAdmin)
      } catch (error) {
        console.error("Admin auth error:", error)
        setError("Authentication failed")
        setTimeout(() => {
          router.push("/login?redirect=/admin")
        }, 3000)
      } finally {
        setIsLoading(false)
      }
    }

    checkAdminAuth()
  }, [user, token, router])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-xl">Loading admin dashboard...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto mt-8 max-w-md">
        <Alert variant="destructive">
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <div className="mt-4 text-center">
          <p>Redirecting...</p>
        </div>
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto mt-8 max-w-md">
        <Alert>
          <AlertTitle>Checking Access</AlertTitle>
          <AlertDescription>Verifying admin privileges...</AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Welcome, {user?.name || user?.email}</p>
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList className="mb-4">
          <TabsTrigger value="users">Users & KYC</TabsTrigger>
          <TabsTrigger value="news">News Articles</TabsTrigger>
          <TabsTrigger value="pages">Pages</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>User & KYC Management</CardTitle>
              <CardDescription>Manage users and review KYC applications</CardDescription>
            </CardHeader>
            <CardContent>
              <UserKYCManager />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="news">
          <Card>
            <CardHeader>
              <CardTitle>News Article Management</CardTitle>
              <CardDescription>Create and manage news articles</CardDescription>
            </CardHeader>
            <CardContent>
              <NewsManager />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pages">
          <Card>
            <CardHeader>
              <CardTitle>Page Management</CardTitle>
              <CardDescription>Create, edit, and manage website pages</CardDescription>
            </CardHeader>
            <CardContent>
              <PageManager />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
