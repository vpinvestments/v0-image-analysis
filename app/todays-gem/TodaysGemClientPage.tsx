"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"

interface TodaysGem {
  title: string
  description: string
  category: string
}

const TodaysGemClientPage = () => {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")

  const [todaysGem, setTodaysGem] = useState<TodaysGem | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTodaysGem = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch(`/api/todays-gem${categoryParam ? `?category=${categoryParam}` : ""}`)
        if (!response.ok) {
          throw new Error(`Failed to fetch today's gem: ${response.status}`)
        }
        const data = await response.json()
        setTodaysGem(data)
      } catch (e: any) {
        setError(e.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTodaysGem()
  }, [categoryParam])

  return (
    <div className="container mx-auto py-6">
      {isLoading ? (
        <Card className="w-full max-w-md mx-auto">
          <CardHeader>
            <CardTitle>
              <Skeleton className="h-6 w-3/4" />
            </CardTitle>
            <CardDescription>
              <Skeleton className="h-4 w-1/2" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-24 w-full" />
          </CardContent>
        </Card>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : todaysGem ? (
        <Card className="w-full max-w-md mx-auto">
          <CardHeader>
            <CardTitle>{todaysGem.title}</CardTitle>
            <CardDescription>
              <Badge>{todaysGem.category}</Badge>
            </CardDescription>
          </CardHeader>
          <CardContent>{todaysGem.description}</CardContent>
        </Card>
      ) : (
        <div>No gem found for today.</div>
      )}
    </div>
  )
}

export default TodaysGemClientPage
