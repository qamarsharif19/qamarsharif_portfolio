import { NextRequest, NextResponse } from 'next/server'
import { deleteImageByUrl, deleteRecord, getRecord, listRecords, putRecord, uploadImage } from '@/lib/cloudinary'
import { BlogPost } from '@/types'

const FOLDER = 'portfolio-data/blog'
const IMAGE_FOLDER = 'portfolio/blog'

function calcReadingTime(content: string): number {
  const words = content.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

async function findByIdOrSlug(idOrSlug: string): Promise<BlogPost | null> {
  const byId = await getRecord<BlogPost>(FOLDER, idOrSlug)
  if (byId) return byId
  const all = await listRecords<BlogPost>(FOLDER)
  return all.find(p => p.slug === idOrSlug) || null
}

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    const post = await findByIdOrSlug(id)
    if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(post)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load post'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()

  try {
    const existing = await findByIdOrSlug(id)
    if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const updates: Partial<BlogPost> = { ...body }
    if (body.content) updates.reading_time = calcReadingTime(body.content)
    if (body.status === 'published') {
      updates.published_at = body.published_at
        ? new Date(body.published_at).toISOString()
        : new Date().toISOString()
    }
    if (body.featured_image !== undefined && body.featured_image !== existing.featured_image) {
      if (body.featured_image && body.featured_image.trim()) {
        try {
          await deleteImageByUrl(existing.featured_image)
          updates.featured_image = await uploadImage(body.featured_image.trim(), IMAGE_FOLDER)
        } catch {
          updates.featured_image = body.featured_image.trim()
        }
      }
    }

    const updated: BlogPost = {
      ...existing,
      ...updates,
      id: existing.id,
      updated_at: new Date().toISOString(),
    }

    await putRecord(FOLDER, updated)
    return NextResponse.json(updated)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update post'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    const existing = await findByIdOrSlug(id)
    if (existing) {
      await deleteImageByUrl(existing.featured_image)
      await deleteRecord(FOLDER, existing.id)
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete post'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
