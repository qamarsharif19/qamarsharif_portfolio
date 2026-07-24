import { NextRequest, NextResponse } from 'next/server'
import { deleteImageByUrl, deleteRecord, getRecord, putRecord } from '@/lib/cloudinary'
import { Project } from '@/types'

const FOLDER = 'portfolio-data/projects'

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const existing = await getRecord<Project>(FOLDER, id)
    if (existing) await deleteImageByUrl(existing.screenshot_url)
    await deleteRecord(FOLDER, id)
    return NextResponse.json({ success: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete project'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await req.json()

  try {
    const existing = await getRecord<Project>(FOLDER, id)
    if (!existing) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    const updated: Project = {
      ...existing,
      updated_at: new Date().toISOString(),
    }

    if (body.title !== undefined) updated.title = body.title
    if (body.url !== undefined) updated.url = body.url
    if (body.description !== undefined) updated.description = body.description
    if (body.screenshot_url !== undefined) updated.screenshot_url = body.screenshot_url
    if (body.tags !== undefined) {
      updated.tags = typeof body.tags === 'string'
        ? body.tags.split(',').map((t: string) => t.trim()).filter(Boolean)
        : body.tags
    }
    if (body.date_developed !== undefined) updated.date_developed = body.date_developed || null

    await putRecord(FOLDER, updated)
    return NextResponse.json(updated)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update project'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
