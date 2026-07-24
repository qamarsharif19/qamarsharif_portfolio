import { v2 as cloudinary } from 'cloudinary'

let _configured = false

function getCloudinary() {
  if (!_configured) {
    const cloud_name = process.env.CLOUDINARY_CLOUD_NAME
    const api_key = process.env.CLOUDINARY_API_KEY
    const api_secret = process.env.CLOUDINARY_API_SECRET
    if (!cloud_name || !api_key || !api_secret) {
      throw new Error(
        'Missing CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY or CLOUDINARY_API_SECRET in .env.local'
      )
    }
    cloudinary.config({ cloud_name, api_key, api_secret, secure: true })
    _configured = true
  }
  return cloudinary
}

// ─────────────────────────────────────────────────────────────
// Image storage (screenshots, featured images, etc.)
// ─────────────────────────────────────────────────────────────

/**
 * Upload an image to Cloudinary from a remote URL (or a data URI) and
 * return its secure HTTPS URL. Used instead of storing raw third-party
 * screenshot links directly.
 */
export async function uploadImage(source: string, folder: string): Promise<string> {
  const cld = getCloudinary()
  const res = await cld.uploader.upload(source, {
    folder,
    resource_type: 'image',
    overwrite: true,
  })
  return res.secure_url
}

/** Delete an image given its Cloudinary secure URL (best-effort). */
export async function deleteImageByUrl(url: string | null | undefined): Promise<void> {
  if (!url || !url.includes('res.cloudinary.com')) return
  try {
    const cld = getCloudinary()
    const publicId = extractPublicId(url)
    if (publicId) await cld.uploader.destroy(publicId, { resource_type: 'image' })
  } catch {
    // best-effort cleanup — ignore failures
  }
}

function extractPublicId(url: string): string | null {
  const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-zA-Z0-9]+$/)
  return match ? match[1] : null
}

// ─────────────────────────────────────────────────────────────
// JSON "record" storage — Cloudinary raw resources act as our DB.
// Each record is uploaded as a JSON file under `folder/id.json`.
// ─────────────────────────────────────────────────────────────

function recordPublicId(folder: string, id: string): string {
  return `${folder}/${id}`
}

export async function putRecord<T extends { id: string }>(
  folder: string,
  record: T
): Promise<T> {
  const cld = getCloudinary()
  const json = JSON.stringify(record)
  const dataUri = `data:application/json;base64,${Buffer.from(json).toString('base64')}`
  await cld.uploader.upload(dataUri, {
    public_id: recordPublicId(folder, record.id),
    resource_type: 'raw',
    overwrite: true,
    invalidate: true,
  })
  return record
}

export async function deleteRecord(folder: string, id: string): Promise<void> {
  const cld = getCloudinary()
  await cld.uploader.destroy(recordPublicId(folder, id), { resource_type: 'raw' })
}

export async function getRecord<T>(folder: string, id: string): Promise<T | null> {
  const records = await listRecords<T & { id: string }>(folder)
  return (records.find(r => (r as { id: string }).id === id) as T) || null
}

/** List every JSON record stored under a folder (matched by public_id prefix). */
export async function listRecords<T>(folder: string): Promise<T[]> {
  const cld = getCloudinary()
  const resources: { secure_url: string; created_at: string }[] = []
  let next_cursor: string | undefined

  do {
    const result = await cld.api.resources({
      resource_type: 'raw',
      type: 'upload',
      prefix: `${folder}/`,
      max_results: 500,
      next_cursor,
    })
    resources.push(...(result.resources || []))
    next_cursor = result.next_cursor
  } while (next_cursor)

  resources.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

  const records: (T | null)[] = await Promise.all(
    resources.map(async (r): Promise<T | null> => {
      try {
        const res = await fetch(r.secure_url, { cache: 'no-store' })
        if (!res.ok) return null
        return (await res.json()) as T
      } catch {
        return null
      }
    })
  )
  return records.filter((r): r is T => r !== null)
}
