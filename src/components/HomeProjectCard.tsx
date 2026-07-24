'use client'
import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { Project } from '@/types'

export default function HomeProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false)

  const getDomain = (url: string) => {
    try { return new URL(url).hostname.replace('www.', '') } catch { return url }
  }
  const formatDate = (d: string) => {
    if (!d) return ''
    if (!/^\d{4}-\d{2}/.test(d)) return d
    return new Date(d).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  }
  const displayDate = project.date_developed || project.created_at

  return (
    <div
      className="group rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: 'var(--bg-card)',
        border: hovered ? '1px solid rgba(200,255,0,0.3)' : '1px solid var(--border)',
        transform: hovered ? 'translateY(-4px)' : undefined,
        boxShadow: hovered ? '0 12px 40px rgba(0,0,0,0.3)' : undefined,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Screenshot */}
      <div className="relative w-full h-44 overflow-hidden" style={{ background: 'var(--bg-card2)' }}>
        {project.screenshot_url ? (
          <>
            <img
              src={project.screenshot_url}
              alt={project.title}
              className="w-full h-full object-cover object-top transition-transform duration-700"
              style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
            />
            {/* Hover overlay with Visit Site */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-200"
              style={{ background: 'rgba(0,0,0,0.45)', opacity: hovered ? 1 : 0 }}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                style={{ background: '#fff', color: '#000' }}
                onClick={e => e.stopPropagation()}
              >
                <ExternalLink size={12} /> Visit Site
              </a>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <ExternalLink size={24} style={{ color: 'var(--text-dim)' }} />
          </div>
        )}
        <div className="absolute top-0 left-0 right-0 h-6 flex items-center gap-1.5 px-3"
          style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.35), transparent)' }}>
          <div className="w-2 h-2 rounded-full bg-red-400/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-400/50" />
          <div className="w-2 h-2 rounded-full bg-green-400/50" />
        </div>
      </div>

      {/* Info */}
      <div className="p-4 space-y-2">
        {/* Date — above title */}
        <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--accent)' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span className="font-semibold">Date Created: {formatDate(displayDate)}</span>
        </div>
        <h3 className="font-semibold text-sm truncate" style={{ color: 'var(--text)' }}>{project.title}</h3>
        <a href={project.url} target="_blank" rel="noopener noreferrer"
          className="text-xs transition-colors hover:underline truncate flex items-center gap-1"
          style={{ color: 'var(--text-muted)' }}>
          <ExternalLink size={10} />{getDomain(project.url)}
        </a>
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {project.tags.slice(0, 3).map(t => (
              <span key={t} className="px-2 py-0.5 rounded-full text-xs"
                style={{ background: 'rgba(200,255,0,0.08)', color: 'var(--accent)', border: '1px solid rgba(200,255,0,0.15)' }}>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
