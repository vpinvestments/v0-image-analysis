"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const checkAdminAuth = async () => {
      try {
        const token = localStorage.getItem("auth_token")

        if (!token) {
          router.push("/login?redirect=/admin")
          return
        }

        const response = await fetch("/api/admin/check-auth", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error("You don't have admin privileges")
        }

        const data = await response.json()
        setIsAdmin(data.isAdmin)
      } catch (error) {
        setError(error instanceof Error ? error.message : "Authentication failed")
        setTimeout(() => {
          router.push("/login?redirect=/admin")
        }, 3000)
      } finally {
        setIsLoading(false)
      }
    }

    checkAdminAuth()
  }, [router])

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
          <p>Redirecting to login page...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="mb-6 text-3xl font-bold">Admin Dashboard</h1>

      <Tabs defaultValue="pages">
        <TabsList className="mb-4">
          <TabsTrigger value="pages">Pages</TabsTrigger>
          <TabsTrigger value="news">News Articles</TabsTrigger>
          <TabsTrigger value="users">Users & KYC</TabsTrigger>
        </TabsList>

        <TabsContent value="pages">
          <Card>
            <CardHeader>
              <CardTitle>Page Management</CardTitle>
              <CardDescription>Create, edit, and manage website pages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Button>Create New Page</Button>
              </div>

              <div className="rounded-md border">
                <div className="p-4">
                  <p>Page management functionality will be implemented here.</p>
                  <p className="text-sm text-muted-foreground">
                    This is a placeholder for the page management interface.
                  </p>
                </div>
              </div>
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
              <div className="mb-4">
                <Button>Create New Article</Button>
              </div>

              <div className="rounded-md border">
                <div className="p-4">
                  <p>News article management functionality will be implemented here.</p>
                  <p className="text-sm text-muted-foreground">
                    This is a placeholder for the news article management interface.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>User & KYC Management</CardTitle>
              <CardDescription>Manage users and review KYC applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="p-4">
                  <p>User and KYC management functionality will be implemented here.</p>
                  <p className="text-sm text-muted-foreground">
                    This is a placeholder for the user management interface.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
