"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { UserKYCManager } from "@/components/admin/UserKYCManager"
import { NewsManager } from "@/components/admin/NewsManager"
import { PageManager } from "@/components/admin/PageManager"
import { Loader2 } from "lucide-react"

export default function AdminPage() {
  const { token, user } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const checkAdmin = async () => {
      if (!token) {
        router.push("/login?redirect=/admin")
        return
      }

      try {
        const response = await fetch("/api/admin/check-auth", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (response.ok) {
          setIsAdmin(true)
        } else {
          router.push("/")
        }
      } catch (error) {
        console.error("Error checking admin status:", error)
        router.push("/")
      } finally {
        setLoading(false)
      }
    }

    checkAdmin()
  }, [token, router])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isAdmin) {
    return null // Will redirect in useEffect
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage your website content and users.</p>
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">Users & KYC</TabsTrigger>
          <TabsTrigger value="news">News Articles</TabsTrigger>
          <TabsTrigger value="pages">Pages</TabsTrigger>
        </TabsList>
        <TabsContent value="users" className="space-y-4">
          <UserKYCManager />
        </TabsContent>
        <TabsContent value="news" className="space-y-4">
          <NewsManager />
        </TabsContent>
        <TabsContent value="pages" className="space-y-4">
          <PageManager />
        </TabsContent>
      </Tabs>
    </div>
  )
}
