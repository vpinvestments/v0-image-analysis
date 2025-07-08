export interface NewsSource {
  name: string
  url: string
  verified: boolean
  reliability: number
}

export interface NewsArticle {
  id: string
  title: string
  description: string
  summary?: string
  content?: string
  url: string
  imageUrl?: string
  source: string
  sources?: NewsSource[]
  sourceUrls?: string[]
  publishedAt: string
  author?: string
  category?: string
  tags?: string[]
  verified?: boolean
  verificationCount?: number
  readTime?: number
}
