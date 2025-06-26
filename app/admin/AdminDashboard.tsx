"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart3,
  Users,
  DollarSign,
  TrendingUp,
  MessageSquare,
  FileText,
  HelpCircle,
  Calendar,
  Trophy,
  UserPlus,
} from "lucide-react"
import AnalyticsManager from "@/components/admin/AnalyticsManager"
import UserKYCManager from "@/components/admin/UserKYCManager"
import TradingManager from "@/components/admin/TradingManager"
import FinancialManager from "@/components/admin/FinancialManager"
import NewsManager from "@/components/admin/NewsManager"
import PageManager from "@/components/admin/PageManager"
import SupportManager from "@/components/admin/SupportManager"
import EventsManager from "@/components/admin/EventsManager"
import CompetitionsManager from "@/components/admin/CompetitionsManager"
import ReferralManager from "@/components/admin/ReferralManager"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("analytics")

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300">Manage your VP Investments platform</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 lg:grid-cols-10 mb-8">
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Users</span>
            </TabsTrigger>
            <TabsTrigger value="trading" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Trading</span>
            </TabsTrigger>
            <TabsTrigger value="financial" className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4" />
              <span className="hidden sm:inline">Financial</span>
            </TabsTrigger>
            <TabsTrigger value="referrals" className="flex items-center space-x-2">
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Referrals</span>
            </TabsTrigger>
            <TabsTrigger value="news" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">News</span>
            </TabsTrigger>
            <TabsTrigger value="pages" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Pages</span>
            </TabsTrigger>
            <TabsTrigger value="events" className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">Events</span>
            </TabsTrigger>
            <TabsTrigger value="competitions" className="flex items-center space-x-2">
              <Trophy className="h-4 w-4" />
              <span className="hidden sm:inline">Contests</span>
            </TabsTrigger>
            <TabsTrigger value="support" className="flex items-center space-x-2">
              <HelpCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Support</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analytics">
            <AnalyticsManager />
          </TabsContent>

          <TabsContent value="users">
            <UserKYCManager />
          </TabsContent>

          <TabsContent value="trading">
            <TradingManager />
          </TabsContent>

          <TabsContent value="financial">
            <FinancialManager />
          </TabsContent>

          <TabsContent value="referrals">
            <ReferralManager />
          </TabsContent>

          <TabsContent value="news">
            <NewsManager />
          </TabsContent>

          <TabsContent value="pages">
            <PageManager />
          </TabsContent>

          <TabsContent value="events">
            <EventsManager />
          </TabsContent>

          <TabsContent value="competitions">
            <CompetitionsManager />
          </TabsContent>

          <TabsContent value="support">
            <SupportManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
