import { NextRequest, NextResponse } from 'next/server'
import { deleteImageByUrl, getRecord, putRecord, uploadImage } from '@/lib/cloudinary'
import { Project } from '@/types'

const FOLDER = 'portfolio-data/projects'
const IMAGE_FOLDER = 'portfolio/projects'

async function getScreenshot(url: string): Promise<string | null> {
  try {
    const apiKey = process.env.SCREENSHOTONE_API_KEY
    if (apiKey && apiKey !== 'your_screenshotone_api_key') {
      const params = new URLSearchParams({
        access_key: apiKey,
        url: url,
        viewport_width: '1280',
        viewport_height: '800',
        format: 'jpg',
        image_quality: '80',
        block_ads: 'true',
        block_cookie_banners: 'true',
      })
      return `https://api.screenshotone.com/take?${params.toString()}`
    }

    const microlinkUrl = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`
    const res = await fetch(microlinkUrl)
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

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const project = await getRecord<Project>(FOLDER, id)
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    const rawScreenshot = await getScreenshot(project.url)
    let screenshot_url: string | null = project.screenshot_url
    if (rawScreenshot) {
      try {
        screenshot_url = await uploadImage(rawScreenshot, IMAGE_FOLDER)
        await deleteImageByUrl(project.screenshot_url) // clean up the old asset
      } catch {
        screenshot_url = rawScreenshot
      }
    }

    const updated: Project = { ...project, screenshot_url, updated_at: new Date().toISOString() }
    await putRecord(FOLDER, updated)
    return NextResponse.json(updated)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to refresh screenshot'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
