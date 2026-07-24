'use client'
import { useState, useRef, useCallback } from 'react'
import { X, Plus, Globe, Tag, FileText, Link, Image, Upload, Clipboard, ChevronDown, ChevronUp } from 'lucide-react'
import MonthYearPicker from './MonthYearPicker'

interface Props {
  onClose: () => void
  onAdd: (project: { title: string; url: string; description: string; tags: string; screenshot_url?: string; date_developed?: string }) => Promise<void>
}

export default function AddProjectModal({ onClose, onAdd }: Props) {
  const [form, setForm] = useState({ title: '', url: '', description: '', tags: '', screenshot_url: '', date_developed: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showScreenshot, setShowScreenshot] = useState(false)
  const [screenshotMode, setScreenshotMode] = useState<'auto' | 'url' | 'upload' | 'paste'>('auto')
  const [imgPreviewError, setImgPreviewError] = useState(false)
  const [uploadedDataUrl, setUploadedDataUrl] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) { setError('Only image files allowed.'); return }
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setUploadedDataUrl(result)
      setForm(p => ({ ...p, screenshot_url: result }))
      setImgPreviewError(false)
    }
    reader.readAsDataURL(file)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handlePasteFromClipboard = async () => {
    try {
      const items = await navigator.clipboard.read()
      for (const item of items) {
        const imageType = item.types.find(t => t.startsWith('image/'))
        if (imageType) {
          const blob = await item.getType(imageType)
          const file = new File([blob], 'paste.png', { type: imageType })
          handleFile(file); return
        }
      }
      setError('No image found in clipboard. Copy an image first (Ctrl+C on an image).')
    } catch {
      setError('Could not read clipboard. Try URL or upload instead.')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.title.trim() || !form.url.trim()) { setError('Title and URL are required.'); return }
    try { new URL(form.url) } catch { setError('Please enter a valid URL (e.g. https://example.com)'); return }
    if (screenshotMode === 'url' && form.screenshot_url.trim() && !uploadedDataUrl) {
      try { new URL(form.screenshot_url) } catch { setError('Screenshot URL is invalid. Must be a full URL (https://...).'); return }
    }
    setLoading(true)
    try {
      await onAdd({
        ...form,
        screenshot_url: screenshotMode === 'auto' ? '' : form.screenshot_url.trim(),
        date_developed: form.date_developed || undefined,
      })
      onClose()
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Failed to add project.') }
    finally { setLoading(false) }
  }

  const inp = "w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all"
  const inpStyle = { background: 'var(--bg-card2)', border: '1px solid var(--border)', color: 'var(--text)' }
  const lbl = "flex items-center gap-2 text-xs font-medium uppercase tracking-widest mb-2"
  const lblStyle = { color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }

  const previewSrc = uploadedDataUrl || (screenshotMode === 'url' ? form.screenshot_url : '')
  const hasValidPreview = !!(previewSrc && !imgPreviewError)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }} onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 sticky top-0 z-10"
          style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(200,255,0,0.1)', border: '1px solid rgba(200,255,0,0.2)' }}>
              <Plus size={16} style={{ color: 'var(--accent)' }} />
            </div>
            <h2 className="font-semibold text-lg" style={{ color: 'var(--text)' }}>Add Project</h2>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-dim)' }}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="px-4 py-3 rounded-xl text-sm" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
              {error}
            </div>
          )}

          <div>
            <label className={lbl} style={lblStyle}><FileText size={12} />Project Title *</label>
            <input className={inp} style={inpStyle} placeholder="My Awesome Portfolio" value={form.title}
              onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          </div>

          <div>
            <label className={lbl} style={lblStyle}><Link size={12} />Website URL *</label>
            <input type="url" className={`${inp} font-mono`} style={inpStyle} placeholder="https://example.com" value={form.url}
              onChange={e => setForm(p => ({ ...p, url: e.target.value }))} />
          </div>

          <div>
            <label className={lbl} style={lblStyle}><Globe size={12} />Description</label>
            <textarea className={inp} style={{ ...inpStyle, resize: 'none' }} placeholder="Briefly describe this project..." value={form.description}
              onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} />
          </div>

          <div>
            <label className={lbl} style={lblStyle}>
              <Tag size={12} />Tags
              <span className="normal-case tracking-normal font-normal" style={{ color: 'var(--text-dim)' }}>(comma separated)</span>
            </label>
            <input className={inp} style={inpStyle} placeholder="WordPress, Shopify, React" value={form.tags}
              onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} />
          </div>

          <div>
            <label className={lbl} style={lblStyle}><FileText size={12} />Date Developed</label>
            <MonthYearPicker
              value={form.date_developed}
              onChange={val => setForm(p => ({ ...p, date_developed: val }))}
              placeholder="Select month & year"
              inputClassName={inp}
              inputStyle={inpStyle}
            />
          </div>

          {/* Screenshot Section */}
          <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
            <button
              type="button"
              onClick={() => setShowScreenshot(s => !s)}
              className="w-full flex items-center justify-between px-4 py-3 transition-colors"
              style={{ background: 'var(--bg-card2)', color: 'var(--text-muted)' }}>
              <div className="flex items-center gap-2">
                <Image size={13} style={{ color: 'var(--accent)' }} />
                <span className="text-xs font-medium uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>Screenshot</span>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(200,255,0,0.1)', color: 'var(--accent)', border: '1px solid rgba(200,255,0,0.2)' }}>
                  {screenshotMode === 'auto' ? 'Auto' : screenshotMode === 'url' ? 'URL' : screenshotMode === 'upload' ? 'Upload' : 'Paste'}
                </span>
              </div>
              {showScreenshot ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {showScreenshot && (
              <div className="p-4 space-y-4" style={{ borderTop: '1px solid var(--border)' }}>
                {/* Mode tabs */}
                <div className="grid grid-cols-4 gap-1.5">
                  {(['auto', 'url', 'upload', 'paste'] as const).map(mode => (
                    <button key={mode} type="button"
                      onClick={() => { setScreenshotMode(mode); setUploadedDataUrl(null); setImgPreviewError(false); if (mode !== 'url') setForm(p => ({ ...p, screenshot_url: '' })) }}
                      className="py-2 rounded-lg text-xs font-medium transition-all capitalize"
                      style={{
                        background: screenshotMode === mode ? 'var(--accent)' : 'var(--bg-card)',
                        color: screenshotMode === mode ? 'var(--accent-text)' : 'var(--text-muted)',
                        border: '1px solid var(--border)'
                      }}>
                      {mode === 'auto' ? 'Auto' : mode === 'url' ? 'URL' : mode === 'upload' ? 'Upload' : 'Paste'}
                    </button>
                  ))}
                </div>

                {screenshotMode === 'auto' && (
                  <p className="text-xs" style={{ color: 'var(--text-dim)', lineHeight: 1.6 }}>
                    Screenshot automatically capture hogi website URL se. Add karne ke baad "Refresh" button se manually bhi update kar sakte hain.
                  </p>
                )}

                {screenshotMode === 'url' && (
                  <div>
                    <label className={lbl} style={lblStyle}><Link size={11} />Image URL</label>
                    <input className={inp} style={inpStyle} placeholder="https://i.imgur.com/example.png"
                      value={form.screenshot_url}
                      onChange={e => { setForm(p => ({ ...p, screenshot_url: e.target.value })); setImgPreviewError(false) }} />
                    <p className="text-xs mt-1.5" style={{ color: 'var(--text-dim)' }}>Imgur, Google Drive, Dropbox, etc.</p>
                  </div>
                )}

                {screenshotMode === 'upload' && (
                  <div>
                    <input type="file" accept="image/*" ref={fileInputRef} className="hidden"
                      onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }} />
                    <div
                      onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className="flex flex-col items-center justify-center gap-3 py-8 rounded-xl cursor-pointer transition-all"
                      style={{
                        border: dragOver ? '2px solid var(--accent)' : '2px dashed var(--border)',
                        background: dragOver ? 'rgba(200,255,0,0.04)' : 'var(--bg-card2)',
                      }}>
                      <Upload size={24} style={{ color: dragOver ? 'var(--accent)' : 'var(--text-dim)' }} />
                      <div className="text-center">
                        <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>Click to upload or drag & drop</p>
                        <p className="text-xs mt-1" style={{ color: 'var(--text-dim)' }}>PNG, JPG, WebP, GIF supported</p>
                      </div>
                    </div>
                  </div>
                )}

                {screenshotMode === 'paste' && (
                  <div className="space-y-3">
                    <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      Pehle screenshot copy karo (Ctrl+C / Cmd+C ya Snipping Tool se), phir neeche button dabao.
                    </p>
                    <button type="button" onClick={handlePasteFromClipboard}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all"
                      style={{ background: 'var(--bg-card2)', border: '1px solid var(--border)', color: 'var(--text)' }}>
                      <Clipboard size={15} style={{ color: 'var(--accent)' }} />
                      Paste from Clipboard
                    </button>
                  </div>
                )}

                {/* Preview */}
                {previewSrc && (
                  <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)', background: 'var(--bg-card2)' }}>
                    <div className="px-3 py-2 flex items-center gap-1.5" style={{ borderBottom: '1px solid var(--border)' }}>
                      <div className="w-2 h-2 rounded-full bg-red-400/60" />
                      <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                      <div className="w-2 h-2 rounded-full bg-green-400/60" />
                      <span className="text-xs ml-1" style={{ color: 'var(--text-dim)' }}>Preview</span>
                    </div>
                    {hasValidPreview ? (
                      <img src={previewSrc} alt="Screenshot preview" className="w-full object-cover"
                        style={{ maxHeight: '160px', objectPosition: 'top' }}
                        onError={() => setImgPreviewError(true)} />
                    ) : imgPreviewError ? (
                      <div className="flex items-center justify-center h-24 text-xs" style={{ color: '#f87171' }}>
                        Image load nahi ho sake. URL check karo.
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium transition-all"
              style={{ border: '1px solid var(--border)', color: 'var(--text-muted)' }}>Cancel</button>
            <button type="submit" disabled={loading}
              className="flex-1 py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>
              {loading
                ? <><div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />{screenshotMode === 'auto' ? 'Capturing...' : 'Adding...'}</>
                : <><Plus size={16} />Add Project</>
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
