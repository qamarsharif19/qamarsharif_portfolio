'use client'
import { useState } from 'react'
import { ExternalLink, Trash2, Globe, Calendar, Lock, X, Eye, EyeOff, Pencil } from 'lucide-react'
import { Project } from '@/types'
import { verifyAdminPassword } from '@/lib/auth'
import EditProjectModal from './EditProjectModal'

interface Props {
  project: Project
  onDelete: (id: string) => Promise<void>
  onEdit: (id: string, data: { title: string; url: string; description: string; tags: string; screenshot_url: string; date_developed: string }) => Promise<void>
}

function PasswordModal({ title, onSuccess, onClose }: { title: string; onSuccess: () => void; onClose: () => void }) {
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [shake, setShake] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (verifyAdminPassword(pw)) { onSuccess() }
    else { setErr('Wrong password.'); setShake(true); setPw(''); setTimeout(() => setShake(false), 500) }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }} onClick={onClose} />
      <div className={`relative w-full max-w-sm rounded-2xl overflow-hidden ${shake ? 'animate-shake' : ''}`}
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: title.includes('Delete') ? 'rgba(239,68,68,0.1)' : 'rgba(200,255,0,0.1)', border: `1px solid ${title.includes('Delete') ? 'rgba(239,68,68,0.2)' : 'rgba(200,255,0,0.2)'}` }}>
              <Lock size={15} style={{ color: title.includes('Delete') ? '#f87171' : 'var(--accent)' }} />
            </div>
            <h2 className="font-semibold text-base" style={{ color: 'var(--text)' }}>{title}</h2>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-dim)' }}><X size={17} /></button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Admin password enter karo confirm karne ke liye.</p>
          {err && <div className="px-4 py-2.5 rounded-xl text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>{err}</div>}
          <div className="relative">
            <input type={show ? 'text' : 'password'} placeholder="Admin password" value={pw}
              onChange={e => { setPw(e.target.value); setErr('') }} autoFocus
              className="w-full px-4 py-3 pr-11 rounded-xl text-sm focus:outline-none transition-all"
              style={{ background: 'var(--bg-card2)', border: '1px solid var(--border)', color: 'var(--text)' }} />
            <button type="button" onClick={() => setShow(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-dim)' }}>
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-xl text-sm transition-all"
              style={{ border: '1px solid var(--border)', color: 'var(--text-muted)' }}>Cancel</button>
            <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-semibold text-sm transition-all"
              style={{ background: title.includes('Delete') ? '#ef4444' : 'var(--accent)', color: title.includes('Delete') ? '#fff' : 'var(--accent-text)' }}>
              Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function ProjectCard({ project, onDelete, onEdit }: Props) {
  const [imgError, setImgError] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showEditPwModal, setShowEditPwModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)

  const getDomain = (url: string) => {
    try { return new URL(url).hostname.replace('www.', '') } catch { return url }
  }
  const formatDate = (d: string) => {
    if (!d) return ''
    // Already "November 2023" style — return as-is
    if (!/^\d{4}-\d{2}/.test(d)) return d
    // ISO date — format as "Nov 2023"
    const date = new Date(d)
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  }
  const displayDate = project.date_developed || project.created_at

  const handleDeleteConfirmed = async () => {
    setShowDeleteModal(false); setDeleting(true)
    try { await onDelete(project.id) } finally { setDeleting(false) }
  }

  return (
    <>
      <div
        className={`group relative rounded-2xl overflow-hidden transition-all duration-300 ${deleting ? 'opacity-40 scale-95' : ''}`}
        style={{
          background: 'var(--bg-card)',
          border: hovered ? '1px solid rgba(200,255,0,0.3)' : '1px solid var(--border)',
          transform: hovered && !deleting ? 'translateY(-4px)' : undefined,
          boxShadow: hovered ? '0 12px 40px rgba(0,0,0,0.3)' : undefined,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="relative w-full h-48 overflow-hidden" style={{ background: 'var(--bg-card2)' }}>
          {project.screenshot_url && !imgError ? (
            <>
              <img src={project.screenshot_url} alt={project.title}
                className="w-full h-full object-cover object-top transition-transform duration-700"
                style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
                onError={() => setImgError(true)} />
              <div className="absolute inset-0 flex items-center justify-center gap-3 transition-opacity duration-200"
                style={{ background: 'rgba(0,0,0,0.45)', opacity: hovered ? 1 : 0 }}>
                <a href={project.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                  style={{ background: '#fff', color: '#000' }}
                  onClick={e => e.stopPropagation()}>
                  <ExternalLink size={12} /> Visit Site
                </a>
              </div>
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)' }}>
                <Globe size={20} style={{ color: 'var(--text-dim)' }} />
              </div>
              <p className="text-xs" style={{ color: 'var(--text-dim)' }}>{getDomain(project.url)}</p>
            </div>
          )}
          <div className="absolute top-0 left-0 right-0 h-6 flex items-center gap-1.5 px-3"
            style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.35), transparent)' }}>
            <div className="w-2 h-2 rounded-full bg-red-400/60" />
            <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
            <div className="w-2 h-2 rounded-full bg-green-400/60" />
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--accent)' }}>
            <Calendar size={12} />
            <span className="font-semibold">Date Created: {formatDate(displayDate)}</span>
          </div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate" style={{ color: 'var(--text)' }}>{project.title}</h3>
              <a href={project.url} target="_blank" rel="noopener noreferrer"
                className="text-xs flex items-center gap-1 mt-0.5 truncate hover:underline"
                style={{ color: 'var(--text-dim)' }}>
                <Globe size={10} />{getDomain(project.url)}
              </a>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button onClick={() => setShowEditPwModal(true)} disabled={deleting}
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: 'var(--text-dim)' }}
                onMouseOver={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--text-dim)')}>
                <Pencil size={14} />
              </button>
              <button onClick={() => setShowDeleteModal(true)} disabled={deleting}
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: 'var(--text-dim)' }}
                onMouseOver={e => (e.currentTarget.style.color = '#f87171')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--text-dim)')}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {project.description && (
            <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>{project.description}</p>
          )}

          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 4).map(tag => (
                <span key={tag} className="px-2 py-0.5 rounded-full text-xs"
                  style={{ background: 'rgba(200,255,0,0.08)', color: 'var(--accent)', border: '1px solid rgba(200,255,0,0.15)' }}>
                  {tag}
                </span>
              ))}
              {project.tags.length > 4 && <span className="text-xs" style={{ color: 'var(--text-dim)' }}>+{project.tags.length - 4}</span>}
            </div>
          )}

        </div>
      </div>

      {showDeleteModal && (
        <PasswordModal
          title="Confirm Delete"
          onSuccess={handleDeleteConfirmed}
          onClose={() => setShowDeleteModal(false)}
        />
      )}
      {showEditPwModal && (
        <PasswordModal
          title="Edit Project"
          onSuccess={() => { setShowEditPwModal(false); setShowEditModal(true) }}
          onClose={() => setShowEditPwModal(false)}
        />
      )}
      {showEditModal && (
        <EditProjectModal
          project={project}
          onClose={() => setShowEditModal(false)}
          onSave={onEdit}
        />
      )}
    </>
  )
}
