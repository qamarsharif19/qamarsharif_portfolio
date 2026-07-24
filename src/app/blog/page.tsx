'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Plus, Clock, Tag, Lock, X, Eye, EyeOff, Pencil, Trash2, ExternalLink, Save } from 'lucide-react'
import { BlogPost } from '@/types'
import { verifyAdminPassword } from '@/lib/auth'

function PasswordModal({ title, onSuccess, onClose }: { title: string; onSuccess: () => void; onClose: () => void }) {
  const [pw, setPw] = useState(''); const [show, setShow] = useState(false)
  const [err, setErr] = useState(''); const [shake, setShake] = useState(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (verifyAdminPassword(pw)) { onSuccess() }
    else { setErr('Wrong password.'); setShake(true); setPw(''); setTimeout(() => setShake(false), 500) }
  }
  const isDelete = title.toLowerCase().includes('delete')
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }} onClick={onClose} />
      <div className={`relative w-full max-w-sm rounded-2xl overflow-hidden ${shake ? 'animate-shake' : ''}`}
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: isDelete ? 'rgba(239,68,68,0.1)' : 'rgba(200,255,0,0.1)' }}>
              <Lock size={15} style={{ color: isDelete ? '#f87171' : 'var(--accent)' }} />
            </div>
            <h2 className="font-semibold" style={{ color: 'var(--text)' }}>{title}</h2>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-dim)' }}><X size={17} /></button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          {err && <div className="px-4 py-2.5 rounded-xl text-sm" style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171' }}>{err}</div>}
          <div className="relative">
            <input type={show ? 'text' : 'password'} placeholder="Admin password" value={pw}
              onChange={e => { setPw(e.target.value); setErr('') }} autoFocus
              className="w-full px-4 py-3 pr-11 rounded-xl text-sm focus:outline-none"
              style={{ background: 'var(--bg-card2)', border: '1px solid var(--border)', color: 'var(--text)' }} />
            <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-dim)' }}>
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl text-sm" style={{ border: '1px solid var(--border)', color: 'var(--text-muted)' }}>Cancel</button>
            <button type="submit" className="flex-1 py-3 rounded-xl text-sm font-semibold"
              style={{ background: isDelete ? '#ef4444' : 'var(--accent)', color: isDelete ? '#fff' : 'var(--accent-text)' }}>Confirm</button>
          </div>
        </form>
      </div>
    </div>
  )
}

function BlogFormModal({ post, onClose, onSave }: {
  post?: BlogPost
  onClose: () => void
  onSave: () => void
}) {
  const [form, setForm] = useState({
    title: post?.title || '',
    content: post?.content || '',
    excerpt: post?.excerpt || '',
    featured_image: post?.featured_image || '',
    category: post?.category || '',
    tags: (post?.tags || []).join(', '),
    seo_title: post?.seo_title || '',
    seo_description: post?.seo_description || '',
    status: (post?.status || 'draft') as 'draft' | 'published',
    published_at: post?.published_at ? post.published_at.slice(0, 10) : '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const isEdit = !!post

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.content.trim()) { setError('Title and content are required.'); return }
    setLoading(true)
    try {
      const body = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean), published_at: form.published_at || undefined }
      let res
      if (isEdit) {
        res = await fetch(`/api/blog/${post.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      } else {
        res = await fetch('/api/blog', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      }
      if (!res.ok) { const d = await res.json(); throw new Error(d.error) }
      onSave(); onClose()
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Failed') }
    finally { setLoading(false) }
  }

  const inp = "w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all"
  const inpStyle = { background: 'var(--bg-card2)', border: '1px solid var(--border)', color: 'var(--text)' }
  const lbl = "text-xs font-medium uppercase tracking-widest block mb-2"
  const lblStyle = { color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }} onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
        <div className="flex items-center justify-between px-6 py-5 sticky top-0 z-10"
          style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(200,255,0,0.1)' }}>
              {isEdit ? <Save size={15} style={{ color: 'var(--accent)' }} /> : <Plus size={16} style={{ color: 'var(--accent)' }} />}
            </div>
            <h2 className="font-semibold" style={{ color: 'var(--text)' }}>{isEdit ? 'Edit Blog Post' : 'New Blog Post'}</h2>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-dim)' }}><X size={17} /></button>
        </div>

        <form onSubmit={submit} className="p-6 space-y-5">
          {error && <div className="px-4 py-3 rounded-xl text-sm" style={{ background: 'rgba(239,68,68,0.08)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>{error}</div>}

          <div><label className={lbl} style={lblStyle}>Title *</label>
            <input className={inp} style={inpStyle} placeholder="Blog post title" value={form.title}
              onChange={e => setForm(p => ({ ...p, title: e.target.value }))} /></div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className={lbl} style={lblStyle}>Category</label>
              <input className={inp} style={inpStyle} placeholder="e.g. WordPress, Design" value={form.category}
                onChange={e => setForm(p => ({ ...p, category: e.target.value }))} /></div>
            <div><label className={lbl} style={lblStyle}>Tags (comma separated)</label>
              <input className={inp} style={inpStyle} placeholder="nextjs, react, tips" value={form.tags}
                onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} /></div>
          </div>

          <div><label className={lbl} style={lblStyle}>Excerpt</label>
            <textarea className={inp} style={{ ...inpStyle, resize: 'none' }} rows={2}
              placeholder="Short description shown in blog listing..." value={form.excerpt}
              onChange={e => setForm(p => ({ ...p, excerpt: e.target.value }))} /></div>

          <div><label className={lbl} style={lblStyle}>Featured Image URL</label>
            <input className={inp} style={inpStyle} placeholder="https://..." value={form.featured_image}
              onChange={e => setForm(p => ({ ...p, featured_image: e.target.value }))} /></div>

          <div><label className={lbl} style={lblStyle}>Content * (HTML supported)</label>
            <textarea className={inp} style={{ ...inpStyle, resize: 'vertical', minHeight: '200px' }}
              placeholder="Write your blog post content here... HTML is supported." value={form.content}
              onChange={e => setForm(p => ({ ...p, content: e.target.value }))} /></div>

          <div style={{ padding: '16px', borderRadius: '12px', background: 'var(--bg-card2)', border: '1px solid var(--border)' }}>
            <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>SEO Fields</div>
            <div className="space-y-4">
              <div><label className={lbl} style={lblStyle}>SEO Title</label>
                <input className={inp} style={inpStyle} placeholder="Optimized title for search engines" value={form.seo_title}
                  onChange={e => setForm(p => ({ ...p, seo_title: e.target.value }))} /></div>
              <div><label className={lbl} style={lblStyle}>SEO Description</label>
                <textarea className={inp} style={{ ...inpStyle, resize: 'none' }} rows={2}
                  placeholder="Meta description (150-160 chars)" value={form.seo_description}
                  onChange={e => setForm(p => ({ ...p, seo_description: e.target.value }))} /></div>
            </div>
          </div>

          <div><label className={lbl} style={lblStyle}>Status</label>
            <div className="flex gap-3">
              {(['draft', 'published'] as const).map(s => (
                <button key={s} type="button" onClick={() => setForm(p => ({ ...p, status: s }))}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all capitalize"
                  style={{ background: form.status === s ? 'var(--accent)' : 'var(--bg-card2)', color: form.status === s ? 'var(--accent-text)' : 'var(--text-muted)', border: '1px solid var(--border)' }}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div><label className={lbl} style={lblStyle}>Published Date</label>
            <input type="date" className={inp} style={inpStyle} value={form.published_at}
              onChange={e => setForm(p => ({ ...p, published_at: e.target.value }))} />
            <p className="text-xs mt-1.5" style={{ color: 'var(--text-dim)' }}>Leave empty to use today&apos;s date when publishing.</p>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl text-sm" style={{ border: '1px solid var(--border)', color: 'var(--text-muted)' }}>Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>
              {loading
                ? <><div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" /> {isEdit ? 'Saving...' : 'Publishing...'}</>
                : isEdit ? <><Save size={15} />Save Changes</> : 'Publish Post'
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [showPwModal, setShowPwModal] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)
  const [editTarget, setEditTarget] = useState<BlogPost | null>(null)
  const [showEditPwModal, setShowEditPwModal] = useState(false)
  const [pendingEdit, setPendingEdit] = useState<BlogPost | null>(null)

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/blog?status=published')
      const data = await res.json()
      setPosts(Array.isArray(data) ? data : [])
    } catch { setPosts([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchPosts() }, [])

  const handleDeleteConfirmed = async () => {
    if (!deleteTarget) return
    await fetch(`/api/blog/${deleteTarget}`, { method: 'DELETE' })
    setPosts(prev => prev.filter(p => p.id !== deleteTarget))
    setDeleteTarget(null)
  }

  const categories = Array.from(new Set(posts.map(p => p.category).filter(Boolean).map(c => (c as string).trim()))) as string[]

  const filtered = posts.filter(p => {
    const ms = !search || p.title.toLowerCase().includes(search.toLowerCase()) || (p.excerpt || '').toLowerCase().includes(search.toLowerCase())
    const mc = !category || (p.category || '').toLowerCase() === category.toLowerCase()
    return ms && mc
  })

  return (
    <div style={{ paddingTop: '100px' }}>
      <div className="max-w-7xl mx-auto px-6 py-12 pb-28 relative">
        {/* Animated SVG Background — editorial / ink strokes / writing theme */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <defs>
              <style>{`
                @keyframes bl-write { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
                @keyframes bl-blink { 0%,45% { opacity:1; } 50%,95% { opacity:0; } 100% { opacity:1; } }
                @keyframes bl-float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
                @keyframes bl-slide { from { stroke-dashoffset: 300; } to { stroke-dashoffset: 0; } }
                .bl-line1 { stroke-dasharray:1; stroke-dashoffset:1; animation: bl-write 5s ease forwards 0.2s; }
                .bl-line2 { stroke-dasharray:1; stroke-dashoffset:1; animation: bl-write 4s ease forwards 1s; }
                .bl-line3 { stroke-dasharray:1; stroke-dashoffset:1; animation: bl-write 6s ease forwards 1.8s; }
                .bl-line4 { stroke-dasharray:1; stroke-dashoffset:1; animation: bl-write 3.5s ease forwards 2.5s; }
                .bl-line5 { stroke-dasharray:1; stroke-dashoffset:1; animation: bl-write 5s ease forwards 3s; }
                .bl-cursor { animation: bl-blink 1.1s step-start infinite; }
                .bl-nib { animation: bl-float 6s ease-in-out infinite; }
                .bl-dash1 { animation: bl-slide 9s linear infinite; }
                .bl-dash2 { animation: bl-slide 12s linear infinite 3s; }
              `}</style>
              <radialGradient id="blGlow" cx="85%" cy="15%" r="45%">
                <stop offset="0%" stopColor="rgba(200,255,0,0.05)" />
                <stop offset="100%" stopColor="rgba(200,255,0,0)" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#blGlow)" />

            {/* Handwritten ink strokes — like text lines being written */}
            <path className="bl-line1" d="M 5% 22% Q 25% 20% 45% 22% Q 65% 24% 80% 21%"
              fill="none" stroke="rgba(200,255,0,0.13)" strokeWidth="1.5" strokeLinecap="round" pathLength="1" />
            <path className="bl-line2" d="M 5% 30% Q 30% 28% 55% 30% Q 70% 32% 75% 30%"
              fill="none" stroke="rgba(200,255,0,0.09)" strokeWidth="1" strokeLinecap="round" pathLength="1" />
            <path className="bl-line3" d="M 5% 38% Q 20% 36% 40% 38% Q 55% 40% 65% 37%"
              fill="none" stroke="rgba(200,255,0,0.07)" strokeWidth="0.9" strokeLinecap="round" pathLength="1" />
            <path className="bl-line4" d="M 5% 62% Q 35% 60% 60% 62% Q 75% 64% 85% 61%"
              fill="none" stroke="rgba(200,255,0,0.08)" strokeWidth="1" strokeLinecap="round" pathLength="1" />
            <path className="bl-line5" d="M 5% 70% Q 25% 68% 50% 70% Q 65% 72% 78% 69%"
              fill="none" stroke="rgba(200,255,0,0.06)" strokeWidth="0.8" strokeLinecap="round" pathLength="1" />

            {/* Blinking text cursor at end of first line */}
            <rect className="bl-cursor" x="81%" y="20%" width="7" height="13"
              fill="rgba(200,255,0,0.55)" rx="1" />

            {/* Horizontal ruled lines — like notebook paper */}
            <line className="bl-dash1" x1="-5%" y1="50%" x2="105%" y2="50%"
              stroke="rgba(200,255,0,0.05)" strokeWidth="0.6" strokeDasharray="6 18" />
            <line className="bl-dash2" x1="-5%" y1="55%" x2="105%" y2="55%"
              stroke="rgba(200,255,0,0.04)" strokeWidth="0.5" strokeDasharray="4 20" />

            {/* Floating pen nib icon — top right */}
            <g className="bl-nib" transform="translate(88%, 8%)">
              <path d="M 0 0 L 12 20 L 6 18 L 0 28 L -6 18 L -12 20 Z"
                fill="none" stroke="rgba(200,255,0,0.12)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle cx="0" cy="0" r="2" fill="rgba(200,255,0,0.2)" />
            </g>

            {/* Bottom-right margin line — like notebook */}
            <line x1="92%" y1="0%" x2="92%" y2="100%"
              stroke="rgba(200,255,0,0.04)" strokeWidth="0.8" />
          </svg>
        </div>

        <div className="mb-12 relative">
          <div className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>Blog</div>
          <h1 className="font-display font-bold" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', color: 'var(--text)', lineHeight: 1 }}>
            Articles &<br /><span style={{ color: 'var(--accent)' }}>Insights</span>
          </h1>
          <p className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>Thoughts on web development, design, and tech.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-dim)' }} />
            <input type="text" placeholder="Search posts..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text)' }} />
          </div>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <button onClick={() => setCategory(null)} className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{ background: !category ? 'var(--accent)' : 'var(--bg-card)', color: !category ? 'var(--accent-text)' : 'var(--text-muted)', border: '1px solid var(--border)' }}>All</button>
            {categories.map(cat => (
              <button key={cat} onClick={() => setCategory(category?.toLowerCase() === cat.toLowerCase() ? null : cat)}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                style={{
                  background: category?.toLowerCase() === cat.toLowerCase() ? 'var(--accent)' : 'var(--bg-card)',
                  color: category?.toLowerCase() === cat.toLowerCase() ? 'var(--accent-text)' : 'var(--text-muted)',
                  border: '1px solid var(--border)'
                }}>{cat}</button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden animate-pulse" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="w-full h-44" style={{ background: 'var(--bg-card2)' }} />
                <div className="p-5 space-y-3">
                  <div className="h-4 rounded w-3/4" style={{ background: 'var(--bg-card2)' }} />
                  <div className="h-3 rounded w-full" style={{ background: 'var(--bg-card2)' }} />
                  <div className="h-3 rounded w-2/3" style={{ background: 'var(--bg-card2)' }} />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <Pencil size={24} style={{ color: 'var(--text-dim)' }} />
            </div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text)' }}>No posts yet</h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Click + to write your first blog post.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(post => (
              <article key={post.id} className="group rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                {post.featured_image && (
                  <div className="w-full h-44 overflow-hidden" style={{ background: 'var(--bg-card2)' }}>
                    <img src={post.featured_image} alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    {post.category && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                        style={{ background: 'rgba(200,255,0,0.1)', color: 'var(--accent)', border: '1px solid rgba(200,255,0,0.2)' }}>
                        {post.category}
                      </span>
                    )}
                    {post.reading_time && (
                      <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-dim)' }}>
                        <Clock size={11} /> {post.reading_time} min read
                      </span>
                    )}
                  </div>
                  <h2 className="font-display font-semibold text-base mb-2 leading-tight line-clamp-2" style={{ color: 'var(--text)' }}>{post.title}</h2>
                  {post.excerpt && <p className="text-sm line-clamp-2 mb-4" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{post.excerpt}</p>}
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.slice(0, 3).map(t => (
                        <span key={t} className="flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs"
                          style={{ background: 'var(--bg-card2)', color: 'var(--text-dim)', border: '1px solid var(--border)' }}>
                          <Tag size={9} />{t}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                    <Link href={`/blog/${post.slug}`}
                      className="text-xs font-semibold flex items-center gap-1 transition-colors hover:underline"
                      style={{ color: 'var(--accent)' }}>
                      Read more <ExternalLink size={11} />
                    </Link>
                    {isAdmin && (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => { setPendingEdit(post); setShowEditPwModal(true) }}
                          className="p-1.5 rounded-lg transition-colors"
                          style={{ color: 'var(--text-dim)' }}
                          onMouseOver={e => (e.currentTarget.style.color = 'var(--accent)')}
                          onMouseOut={e => (e.currentTarget.style.color = 'var(--text-dim)')}>
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(post.id)}
                          className="p-1.5 rounded-lg transition-colors"
                          style={{ color: 'var(--text-dim)' }}
                          onMouseOver={e => (e.currentTarget.style.color = '#f87171')}
                          onMouseOut={e => (e.currentTarget.style.color = 'var(--text-dim)')}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* FAB */}
      <button onClick={() => isAdmin ? setShowAddModal(true) : setShowPwModal(true)}
        className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
        style={{ background: 'var(--accent)', color: 'var(--accent-text)', boxShadow: '0 8px 30px rgba(200,255,0,0.35)' }}
        title="Add Blog Post">
        <Plus size={26} strokeWidth={2.5} />
      </button>

      {showPwModal && (
        <PasswordModal title="Admin Access" onSuccess={() => { setIsAdmin(true); setShowPwModal(false); setShowAddModal(true) }} onClose={() => setShowPwModal(false)} />
      )}
      {showAddModal && <BlogFormModal onClose={() => setShowAddModal(false)} onSave={fetchPosts} />}
      {deleteTarget && (
        <PasswordModal title="Confirm Delete" onSuccess={handleDeleteConfirmed} onClose={() => setDeleteTarget(null)} />
      )}
      {showEditPwModal && (
        <PasswordModal
          title="Edit Post"
          onSuccess={() => { setShowEditPwModal(false); setEditTarget(pendingEdit); setPendingEdit(null) }}
          onClose={() => { setShowEditPwModal(false); setPendingEdit(null) }}
        />
      )}
      {editTarget && (
        <BlogFormModal post={editTarget} onClose={() => setEditTarget(null)} onSave={fetchPosts} />
      )}
    </div>
  )
}