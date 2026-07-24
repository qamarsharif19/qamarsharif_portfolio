export interface Project {
  id: string
  title: string
  url: string
  description: string | null
  screenshot_url: string | null
  tags: string[]
  date_developed: string | null
  created_at: string
  updated_at: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string | null
  featured_image: string | null
  category: string | null
  tags: string[] | null
  seo_title: string | null
  seo_description: string | null
  reading_time: number | null
  status: 'draft' | 'published'
  published_at: string | null
  created_at: string
  updated_at: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string | null
  message: string
  created_at: string
}
