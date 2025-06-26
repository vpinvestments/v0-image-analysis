"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FluidContainer } from "@/components/fluid-container"
import Link from "next/link"
import {
  Users,
  MessageSquare,
  TrendingUp,
  Trophy,
  Calendar,
  Award,
  UserPlus2,
  Target,
  ArrowRight,
  Check,
} from "lucide-react"

const communityFeatures = [
  {
    id: "forums",
    title: "Trading Forums",
    description: "Discussion boards and trading conversations",
    href: "/community/forums",
    icon: MessageSquare,
    color: "blue",
    features: ["Active trading discussions", "Market analysis sharing", "Strategy discussions", "Q&A with experts"],
  },
  {
    id: "social-trading",
    title: "Social Trading",
    description: "Copy trades and follow top traders",
    href: "/community/social-trading",
    icon: TrendingUp,
    color: "green",
    features: ["Copy successful traders", "Performance tracking", "Risk management tools", "Real-time notifications"],
  },
  {
    id: "competitions",
    title: "Competitions",
    description: "Trading contests and challenges",
    href: "/community/competitions",
    icon: Trophy,
    color: "purple",
    features: ["Monthly trading contests", "Prize pools and rewards", "Skill-based matching", "Leaderboard rankings"],
  },
  {
    id: "events",
    title: "Events & Webinars",
    description: "Live events and educational sessions",
    href: "/community/events",
    icon: Calendar,
    color: "orange",
    features: ["Expert-led webinars", "Live trading sessions", "Market analysis events", "Networking opportunities"],
  },
  {
    id: "leaderboards",
    title: "Leaderboards",
    description: "Top performers and rankings",
    href: "/community/leaderboards",
    icon: Award,
    color: "red",
    features: ["Performance rankings", "Achievement badges", "Monthly champions", "Skill recognition"],
  },
  {
    id: "referrals",
    title: "Referral Program",
    description: "Earn rewards for referrals",
    href: "/community/referrals",
    icon: UserPlus2,
    color: "indigo",
    features: ["Referral bonuses", "Tiered rewards system", "Tracking dashboard", "Instant payouts"],
  },
  {
    id: "challenges",
    title: "Challenges",
    description: "Community trading challenges",
    href: "/community/challenges",
    icon: Target,
    color: "pink",
    features: ["Weekly challenges", "Skill development", "Community goals", "Achievement rewards"],
  },
]

const colorClasses = {
  blue: {
    icon: "bg-blue-500",
    button: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
  },
  green: {
    icon: "bg-green-500",
    button: "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
  },
  purple: {
    icon: "bg-purple-500",
    button: "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700",
  },
  orange: {
    icon: "bg-orange-500",
    button: "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700",
  },
  red: {
    icon: "bg-red-500",
    button: "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700",
  },
  indigo: {
    icon: "bg-indigo-500",
    button: "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700",
  },
  pink: {
    icon: "bg-pink-500",
    button: "bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700",
  },
}

export default function CommunityClient() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <FluidContainer>
        {/* Breadcrumb */}
        <div className="pt-6 pb-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Home
            </Link>
            <span>{">"}</span>
            <span className="text-gray-900 dark:text-gray-100">Community</span>
          </nav>
        </div>

        {/* Header */}
        <div className="text-center py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Community Hub</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Connect with traders, share insights, and grow together in our vibrant cryptocurrency and investment
            community
          </p>
        </div>

        {/* Community Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-16">
          {communityFeatures.map((feature) => {
            const IconComponent = feature.icon
            const colors = colorClasses[feature.color as keyof typeof colorClasses]

            return (
              <Card
                key={feature.id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-8">
                  {/* Icon and Title */}
                  <div className="flex items-start space-x-4 mb-6">
                    <div className={`${colors.icon} p-3 rounded-xl flex-shrink-0`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    {feature.features.map((item, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <Button
                    asChild
                    className={`w-full ${colors.button} text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:shadow-lg`}
                  >
                    <Link href={feature.href} className="flex items-center justify-center space-x-2">
                      <span>Explore {feature.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Community Stats Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 mb-16 border border-gray-200 dark:border-gray-700">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Join Our Growing Community</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Be part of a thriving ecosystem of traders, investors, and crypto enthusiasts
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">15,847+</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">3,421</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Active Traders</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">8,934</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Forum Posts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">127</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Events Hosted</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center pb-16">
          <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-6 opacity-90">Join thousands of traders and investors in our community today</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3">
                <Link href="/register">
                  <Users className="h-4 w-4 mr-2" />
                  Join Community
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-3"
              >
                <Link href="/community/forums">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Browse Forums
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
