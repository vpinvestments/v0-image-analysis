"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Loader2, Shield } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import AdminDashboard from "./AdminDashboard"

export default function AdminPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)
  const { user, token, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      console.log("🔐 ADMIN AUTH CHECK:", {
        loading,
        hasUser: !!user,
        hasToken: !!token,
        userEmail: user?.email,
        isAdmin: user?.isAdmin || user?.is_admin,
      })

      if (loading) {
        console.log("🔐 ADMIN: Still loading auth...")
        return
      }

      if (!user || !token) {
        console.log("🔐 ADMIN: No user/token, redirecting to login")
        router.push("/login")
        return
      }

      // Check if user is admin (handle both isAdmin and is_admin properties)
      const isAdmin = user.isAdmin || user.is_admin
      if (!isAdmin) {
        console.log("🔐 ADMIN: User is not admin:", user.email)
        setAuthError("Access denied. Admin privileges required.")
        setIsLoading(false)
        return
      }

      console.log("🔐 ADMIN: ✅ Admin access granted for:", user.email)
      setIsLoading(false)
    }

    checkAuth()
  }, [user, token, loading, router])

  if (loading || isLoading) {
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

  return <AdminDashboard user={user} />
}
