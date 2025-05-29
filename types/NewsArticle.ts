export interface NewsArticle {
  id?: string
  title: string
  description: string
  content?: string
  url: string
  imageUrl?: string
  source: string
  publishedAt: string
  author?: string
  category?: string
  tags?: string[]
}
