'use client'
import { useState, useEffect, useCallback } from 'react'
import { Plus, RefreshCw, LayoutGrid, List, Globe, Lock, X, Eye, EyeOff } from 'lucide-react'
import { Project } from '@/types'
import ProjectCard from '@/components/ProjectCard'
import AddProjectModal from '@/components/AddProjectModal'
import { verifyAdminPassword } from '@/lib/auth'

function PasswordModal({ onSuccess, onClose }: { onSuccess: () => void; onClose: () => void }) {
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (verifyAdminPassword(password)) { onSuccess() }
    else {
      setError('Wrong password. Try again.')
      setShake(true); setPassword('')
      setTimeout(() => setShake(false), 500)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }} onClick={onClose} />
      <div className={`relative w-full max-w-sm rounded-2xl overflow-hidden ${shake ? 'animate-shake' : ''}`}
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(200,255,0,0.1)', border: '1px solid rgba(200,255,0,0.2)' }}>
              <Lock size={15} style={{ color: 'var(--accent)' }} />
            </div>
            <h2 className="font-semibold text-base" style={{ color: 'var(--text)' }}>Password Required</h2>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-dim)' }}><X size={17} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter password to add a project.</p>
          {error && (
            <div className="px-4 py-2.5 rounded-xl text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>{error}</div>
          )}
          <div className="relative">
            <input type={showPw ? 'text' : 'password'} placeholder="Password" value={password}
              onChange={e => { setPassword(e.target.value); setError('') }} autoFocus
              className="w-full px-4 py-3 pr-11 rounded-xl text-sm focus:outline-none transition-all"
              style={{ background: 'var(--bg-card2)', border: '1px solid var(--border)', color: 'var(--text)' }} />
            <button type="button" onClick={() => setShowPw(p => !p)}
              className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-dim)' }}>
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose}
              className="flex-1 px-4 py-3 rounded-xl text-sm transition-all"
              style={{ border: '1px solid var(--border)', color: 'var(--text-muted)' }}>Cancel</button>
            <button type="submit"
              className="flex-1 px-4 py-3 rounded-xl font-semibold text-sm transition-all"
              style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>Confirm</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [search] = useState('')
  const [filterTag, setFilterTag] = useState<string | null>(null)
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [error, setError] = useState('')

  const fetchProjects = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/projects')
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      setProjects(Array.isArray(data) ? data : [])
    } catch { setError('Could not load projects. Check Cloudinary config.') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchProjects() }, [fetchProjects])

  const handleAdd = async (formData: { title: string; url: string; description: string; tags: string; screenshot_url?: string; date_developed?: string }) => {
    const res = await fetch('/api/projects', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    if (!res.ok) { const e = await res.json(); throw new Error(e.error || 'Failed') }
    await fetchProjects()
  }

  const handleDelete = async (id: string) => {
    await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    setProjects(prev => prev.filter(p => p.id !== id))
  }

  const handleEdit = async (id: string, data: { title: string; url: string; description: string; tags: string; screenshot_url: string; date_developed: string }) => {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) { const e = await res.json(); throw new Error(e.error || 'Failed to update') }
    const updated = await res.json()
    setProjects(prev => prev.map(p => p.id === id ? updated : p))
  }

  const handleRefreshScreenshot = async (id: string) => {
    const res = await fetch(`/api/projects/${id}/screenshot`, { method: 'POST' })
    const updated = await res.json()
    setProjects(prev => prev.map(p => p.id === id ? updated : p))
  }

  // Collect all unique tags (case-insensitive dedup, preserve original casing)
  const allTags = Array.from(
    new Map(
      projects
        .flatMap(p => (p.tags || []).map(t => t.trim()).filter(Boolean))
        .map(t => [t.toLowerCase(), t])
    ).values()
  )

  const filtered = projects.filter(p => {
    const ms = !search || p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.url.toLowerCase().includes(search.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(search.toLowerCase())
    // Case-insensitive tag filter
    const mt = !filterTag || (p.tags || []).some(t => t.toLowerCase() === filterTag.toLowerCase())
    return ms && mt
  })

  return (
    <div style={{ paddingTop: '100px' }} className="relative">
      {/* Animated SVG Background — code / browser / grid theme */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{zIndex:0}} aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <defs>
              <style>{`
                @keyframes pr-dash { from { stroke-dashoffset: 500; } to { stroke-dashoffset: 0; } }
                @keyframes pr-dash-rev { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 500; } }
                @keyframes pr-blink { 0%,100% { opacity:0; } 50% { opacity:0.7; } }
                @keyframes pr-float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-12px); } }
                .pr-h1 { animation: pr-dash 10s linear infinite; }
                .pr-h2 { animation: pr-dash-rev 14s linear infinite 2s; }
                .pr-h3 { animation: pr-dash 12s linear infinite 4s; }
                .pr-v1 { animation: pr-dash 9s linear infinite 1s; }
                .pr-v2 { animation: pr-dash 11s linear infinite 3s; }
                .pr-cursor { animation: pr-blink 1.2s step-end infinite; }
                .pr-bracket { animation: pr-float 5s ease-in-out infinite; }
                .pr-bracket2 { animation: pr-float 7s ease-in-out infinite 1.5s; }
              `}</style>
              <radialGradient id="projGlow" cx="20%" cy="15%" r="50%">
                <stop offset="0%" stopColor="rgba(200,255,0,0.05)" />
                <stop offset="100%" stopColor="rgba(200,255,0,0)" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#projGlow)" />

            {/* Horizontal flowing scan lines */}
            <line className="pr-h1" x1="-5%" y1="18%" x2="105%" y2="18%"
              stroke="rgba(200,255,0,0.12)" strokeWidth="1" strokeDasharray="140 360" />
            <line className="pr-h2" x1="-5%" y1="45%" x2="105%" y2="45%"
              stroke="rgba(200,255,0,0.07)" strokeWidth="0.7" strokeDasharray="100 400" />
            <line className="pr-h3" x1="-5%" y1="78%" x2="105%" y2="78%"
              stroke="rgba(200,255,0,0.06)" strokeWidth="0.6" strokeDasharray="80 420" />

            {/* Vertical lines — like code columns */}
            <line className="pr-v1" x1="15%" y1="-5%" x2="15%" y2="105%"
              stroke="rgba(200,255,0,0.08)" strokeWidth="0.8" strokeDasharray="120 380" />
            <line className="pr-v2" x1="80%" y1="-5%" x2="80%" y2="105%"
              stroke="rgba(200,255,0,0.05)" strokeWidth="0.6" strokeDasharray="90 410" />

            {/* Code bracket symbols — floating top right */}
            <g className="pr-bracket">
              <text x="82%" y="12%" fontSize="64" fontFamily="monospace" fill="rgba(200,255,0,0.06)"
                style={{userSelect:'none'}}>{'{}'}</text>
            </g>
            <g className="pr-bracket2">
              <text x="5%" y="90%" fontSize="40" fontFamily="monospace" fill="rgba(200,255,0,0.04)"
                style={{userSelect:'none'}}>{'</>'}</text>
            </g>

            {/* Blinking cursor dot */}
            <rect className="pr-cursor" x="15%" y="18%" width="8" height="14"
              fill="rgba(200,255,0,0.5)" rx="1" transform="translate(-4,-7)" />

            {/* Corner bracket bottom-left */}
            <path d="M 0 calc(100% - 50px) L 0 100% L 50px 100%"
              fill="none" stroke="rgba(200,255,0,0.1)" strokeWidth="1.5" />
          </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 pb-28" style={{position:'relative', zIndex:1}}>
        {/* Header */}
        <div className="mb-12">
          <div className="text-xs font-medium uppercase tracking-widest mb-3"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>My Work</div>
          <h1 className="font-display font-bold" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', color: 'var(--text)', lineHeight: 1 }}>
            All <span style={{ color: 'var(--accent)' }}>Projects</span>
          </h1>
          <p className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>
            {projects.length > 0 ? `${projects.length} project${projects.length !== 1 ? 's' : ''} in collection` : 'Add your first project'}
          </p>
        </div>

        {error && (
          <div className="mb-8 px-5 py-4 rounded-2xl text-sm flex items-center justify-between"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
            <span>{error}</span>
            <button onClick={() => setError('')} style={{ color: 'var(--text-dim)' }}>×</button>
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex rounded-xl p-1 gap-1" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <button onClick={() => setView('grid')} className="p-2 rounded-lg transition-all"
              style={{ background: view === 'grid' ? 'var(--bg-card2)' : 'transparent', color: view === 'grid' ? 'var(--text)' : 'var(--text-dim)' }}>
              <LayoutGrid size={16} />
            </button>
            <button onClick={() => setView('list')} className="p-2 rounded-lg transition-all"
              style={{ background: view === 'list' ? 'var(--bg-card2)' : 'transparent', color: view === 'list' ? 'var(--text)' : 'var(--text-dim)' }}>
              <List size={16} />
            </button>
          </div>
          <button onClick={fetchProjects} className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm transition-all"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Tag filters */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <button onClick={() => setFilterTag(null)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{ background: filterTag === null ? 'var(--accent)' : 'var(--bg-card)', color: filterTag === null ? 'var(--accent-text)' : 'var(--text-muted)', border: '1px solid var(--border)' }}>
              All
            </button>
            {allTags.map(tag => (
              <button key={tag} onClick={() => setFilterTag(filterTag?.toLowerCase() === tag.toLowerCase() ? null : tag)}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                style={{
                  background: filterTag?.toLowerCase() === tag.toLowerCase() ? 'var(--accent)' : 'var(--bg-card)',
                  color: filterTag?.toLowerCase() === tag.toLowerCase() ? 'var(--accent-text)' : 'var(--text-muted)',
                  border: '1px solid var(--border)'
                }}>
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div className={`grid gap-5 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden animate-pulse" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="w-full h-48" style={{ background: 'var(--bg-card2)' }} />
                <div className="p-4 space-y-3">
                  <div className="h-4 rounded-lg w-2/3" style={{ background: 'var(--bg-card2)' }} />
                  <div className="h-3 rounded-lg w-1/2" style={{ background: 'var(--bg-card2)' }} />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <Globe size={24} style={{ color: 'var(--text-dim)' }} />
            </div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text)' }}>
              {projects.length === 0 ? 'No projects yet' : 'No results'}
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {projects.length === 0 ? 'Click the + button to add your first project.' : 'Try a different tag filter.'}
            </p>
          </div>
        ) : (
          <div className={`grid gap-5 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 max-w-2xl'}`}>
            {filtered.map(project => (
              <ProjectCard key={project.id} project={project} onDelete={handleDelete} onEdit={handleEdit} />
            ))}
          </div>
        )}

        {!loading && projects.length > 0 && (
          <div className="mt-16 pt-8 flex items-center justify-between text-xs" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-dim)' }}>
            <span>Showing {filtered.length} of {projects.length} projects</span>
          </div>
        )}
      </div>

      {/* FAB */}
      <button onClick={() => setShowPasswordModal(true)}
        className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
        style={{ background: 'var(--accent)', color: 'var(--accent-text)', boxShadow: '0 8px 30px rgba(200,255,0,0.35)' }}
        title="Add Project">
        <Plus size={26} strokeWidth={2.5} />
      </button>

      {showPasswordModal && <PasswordModal onSuccess={() => { setShowPasswordModal(false); setShowAddModal(true) }} onClose={() => setShowPasswordModal(false)} />}
      {showAddModal && <AddProjectModal onClose={() => setShowAddModal(false)} onAdd={handleAdd} />}
    </div>
  )
}