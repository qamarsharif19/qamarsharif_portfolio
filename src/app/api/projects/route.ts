import { NextRequest, NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { listRecords, putRecord, uploadImage } from '@/lib/cloudinary'
import { Project } from '@/types'

const FOLDER = 'portfolio-data/projects'
const IMAGE_FOLDER = 'portfolio/projects'

async function getScreenshot(url: string): Promise<string | null> {
  try {
    const apiKey = process.env.SCREENSHOTONE_API_KEY
    if (apiKey && apiKey !== 'your_screenshotone_api_key') {
      const params = new URLSearchParams({
        access_key: apiKey,
        url,
        viewport_width: '1280',
        viewport_height: '800',
        device_scale_factor: '1',
        format: 'jpg',
        image_quality: '80',
        block_ads: 'true',
        block_cookie_banners: 'true',
        cache: 'true',
        cache_ttl: '86400',
      })
      return `https://api.screenshotone.com/take?${params.toString()}`
    }

    const microlinkUrl = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`
    const res = await fetch(microlinkUrl, { next: { revalidate: 86400 } })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data?.screenshot?.url) {
        return data.data.screenshot.url
      }
    }

    return `https://image.thum.io/get/width/1280/crop/800/noanimate/${url}`
  } catch {
    return `https://image.thum.io/get/width/1280/crop/800/noanimate/${url}`
  }
}

export async function GET() {
  try {
    const projects = await listRecords<Project>(FOLDER)
    projects.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    return NextResponse.json(projects)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load projects'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { title, url, description, tags, screenshot_url: manualScreenshot, date_developed } = body

  if (!title || !url) {
    return NextResponse.json({ error: 'Title and URL are required' }, { status: 400 })
  }

  try { new URL(url) } catch {
    return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 })
  }

  try {
    // Resolve a screenshot source (manual override or auto-captured), then
    // rehost it on Cloudinary so we own the asset permanently.
    const rawScreenshot = manualScreenshot && manualScreenshot.trim()
      ? manualScreenshot.trim()
      : await getScreenshot(url)

    let screenshot_url: string | null = null
    if (rawScreenshot) {
      try {
        screenshot_url = await uploadImage(rawScreenshot, IMAGE_FOLDER)
      } catch {
        screenshot_url = rawScreenshot // fall back to the raw link if upload fails
      }
    }

    const tagsArray = typeof tags === 'string'
      ? tags.split(',').map((t: string) => t.trim()).filter(Boolean)
      : tags || []

    const now = new Date().toISOString()
    const project: Project = {
      id: randomUUID(),
      title,
      url,
      description: description || null,
      screenshot_url,
      tags: tagsArray,
      date_developed: date_developed || null,
      created_at: now,
      updated_at: now,
    }

    await putRecord(FOLDER, project)
    return NextResponse.json(project, { status: 201 })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create project'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
