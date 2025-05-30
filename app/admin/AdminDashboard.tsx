"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserKYCManager } from "@/components/admin/UserKYCManager"
import { NewsManager } from "@/components/admin/NewsManager"
import { PageManager } from "@/components/admin/PageManager"

interface AdminDashboardProps {
  user: {
    id: string
    email: string
    name: string
  }
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user.name}. Manage your website content and users.</p>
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
