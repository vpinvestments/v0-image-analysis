"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserKYCManager } from "@/components/admin/UserKYCManager"
import { NewsManager } from "@/components/admin/NewsManager"
import { PageManager } from "@/components/admin/PageManager"
import { TradingManager } from "@/components/admin/TradingManager"
import { FinancialManager } from "@/components/admin/FinancialManager"
import { AnalyticsManager } from "@/components/admin/AnalyticsManager"
import { SupportManager } from "@/components/admin/SupportManager"
import { CompetitionsManager } from "@/components/admin/CompetitionsManager"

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
          <TabsTrigger value="trading">Trading</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="support">Support</TabsTrigger>
          <TabsTrigger value="competitions">Competitions</TabsTrigger>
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
        <TabsContent value="trading" className="space-y-4">
          <TradingManager />
        </TabsContent>
        <TabsContent value="financial" className="space-y-4">
          <FinancialManager />
        </TabsContent>
        <TabsContent value="analytics" className="space-y-4">
          <AnalyticsManager />
        </TabsContent>
        <TabsContent value="support" className="space-y-4">
          <SupportManager />
        </TabsContent>
        <TabsContent value="competitions" className="space-y-4">
          <CompetitionsManager />
        </TabsContent>
      </Tabs>
    </div>
  )
}
