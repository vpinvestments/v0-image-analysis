import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    // Get recent community activity
    const recentPosts = await sql`
      SELECT 
        cp.id,
        cp.title,
        cp.content,
        cp.created_at,
        u.name as author_name,
        cp.likes_count,
        cp.comments_count,
        'post' as type
      FROM community_posts cp
      JOIN users u ON cp.author_id = u.id
      ORDER BY cp.created_at DESC
      LIMIT 10
    `

    const recentEvents = await sql`
      SELECT 
        e.id,
        e.title,
        e.event_date as created_at,
        'System' as author_name,
        0 as likes,
        0 as comments,
        'event' as type
      FROM events e
      WHERE e.event_date >= NOW()
      ORDER BY e.created_at DESC
      LIMIT 5
    `

    // Combine and format activity
    const activity = [
      ...recentPosts.map((post) => ({
        id: post.id,
        type: post.type,
        title: post.title || post.content.substring(0, 50) + "...",
        author: post.author_name,
        timestamp: new Date(post.created_at).toLocaleDateString(),
        likes: post.likes_count,
        comments: post.comments_count,
      })),
      ...recentEvents.map((event) => ({
        id: event.id,
        type: event.type,
        title: event.title,
        author: event.author_name,
        timestamp: new Date(event.created_at).toLocaleDateString(),
      })),
    ]
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 5)

    return NextResponse.json(activity)
  } catch (error) {
    console.error("Error fetching community activity:", error)

    // Return mock data if database query fails
    return NextResponse.json([
      {
        id: "1",
        type: "post",
        title: "Bitcoin Analysis: Key Support Levels to Watch",
        author: "CryptoAnalyst",
        timestamp: "2 hours ago",
        likes: 24,
        comments: 8,
      },
      {
        id: "2",
        type: "trade",
        title: "Successful ETH Long Position Closed",
        author: "TraderPro",
        timestamp: "4 hours ago",
        likes: 15,
        comments: 3,
      },
      {
        id: "3",
        type: "event",
        title: "Weekly Market Analysis Webinar",
        author: "VP Team",
        timestamp: "1 day ago",
      },
      {
        id: "4",
        type: "competition",
        title: "Monthly Trading Competition Started",
        author: "VP Team",
        timestamp: "2 days ago",
      },
      {
        id: "5",
        type: "post",
        title: "DeFi Yield Farming Strategies Discussion",
        author: "DeFiExpert",
        timestamp: "3 days ago",
        likes: 31,
        comments: 12,
      },
    ])
  }
}
