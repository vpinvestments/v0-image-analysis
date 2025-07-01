import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const stats = await sql`
      SELECT 
        (SELECT COUNT(*) FROM users WHERE is_admin = false OR is_admin IS NULL) as total_members,
        (SELECT COUNT(*) FROM community_posts) as total_posts,
        (SELECT COUNT(*) FROM community_posts WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as posts_this_week,
        (SELECT COUNT(DISTINCT user_id) FROM community_posts WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') as active_members,
        (SELECT COUNT(*) FROM community_competitions WHERE status = 'active') as active_competitions,
        (SELECT COUNT(*) FROM community_events WHERE status = 'scheduled' AND start_time > NOW()) as upcoming_events
    `

    const topContributors = await sql`
      SELECT 
        u.id,
        u.name,
        u.avatar_url,
        COUNT(p.id) as post_count,
        SUM(p.likes_count) as total_likes
      FROM users u
      JOIN community_posts p ON u.id = p.user_id
      WHERE p.created_at >= CURRENT_DATE - INTERVAL '30 days'
      GROUP BY u.id, u.name, u.avatar_url
      ORDER BY total_likes DESC, post_count DESC
      LIMIT 5
    `

    const trendingTopics = await sql`
      SELECT 
        unnest(tags) as tag,
        COUNT(*) as count
      FROM community_posts 
      WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
        AND tags IS NOT NULL 
        AND array_length(tags, 1) > 0
      GROUP BY tag
      ORDER BY count DESC
      LIMIT 10
    `

    return NextResponse.json({
      stats: stats[0],
      topContributors,
      trendingTopics,
    })
  } catch (error) {
    console.error("Get community stats error:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
