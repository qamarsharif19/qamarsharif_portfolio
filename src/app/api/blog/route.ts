import { NextRequest, NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { listRecords, putRecord, uploadImage } from '@/lib/cloudinary'
import { BlogPost } from '@/types'

const FOLDER = 'portfolio-data/blog'
const IMAGE_FOLDER = 'portfolio/blog'

function calcReadingTime(content: string): number {
  const words = content.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

function generateSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim()
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status') // 'published' | 'draft' | null (all)
  const category = searchParams.get('category')
  const search = searchParams.get('search')

  try {
    let posts = await listRecords<BlogPost>(FOLDER)

    if (status) posts = posts.filter(p => p.status === status)
    if (category) posts = posts.filter(p => p.category === category)
    if (search) {
      const s = search.toLowerCase()
      posts = posts.filter(p =>
        p.title?.toLowerCase().includes(s) ||
        p.excerpt?.toLowerCase().includes(s) ||
        p.category?.toLowerCase().includes(s)
      )
    }

    posts.sort((a, b) => {
      const aDate = a.published_at || a.created_at
      const bDate = b.published_at || b.created_at
      return new Date(bDate).getTime() - new Date(aDate).getTime()
    })

    return NextResponse.json(posts)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load posts'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { title, content, excerpt, featured_image, category, tags, seo_title, seo_description, status } = body

  if (!title?.trim() || !content?.trim()) {
    return NextResponse.json({ error: 'Title and content are required.' }, { status: 400 })
  }

  try {
    const slug = generateSlug(title)
    const reading_time = calcReadingTime(content)
    const published_at = body.published_at
      ? new Date(body.published_at).toISOString()
      : (status === 'published' ? new Date().toISOString() : null)

    let hostedImage: string | null = null
    if (featured_image && featured_image.trim()) {
      try {
        hostedImage = await uploadImage(featured_image.trim(), IMAGE_FOLDER)
      } catch {
        hostedImage = featured_image.trim()
      }
    }

    const now = new Date().toISOString()
    const post: BlogPost = {
      id: randomUUID(),
      title,
      slug,
      content,
      excerpt: excerpt || null,
      featured_image: hostedImage,
      category: category || null,
      tags: tags || [],
      seo_title: seo_title || null,
      seo_description: seo_description || null,
      reading_time,
      status: status || 'draft',
      published_at,
      created_at: now,
      updated_at: now,
    }

    await putRecord(FOLDER, post)
    return NextResponse.json(post, { status: 201 })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create post'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
