'use client'
import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

// Storage format: "November 2023"
// Parse from that string
function parse(val: string): { month: number; year: number } | null {
  if (!val) return null
  // "November 2023"
  const parts = val.trim().split(' ')
  if (parts.length === 2) {
    const mi = MONTHS.indexOf(parts[0])
    const yr = parseInt(parts[1])
    if (mi !== -1 && !isNaN(yr)) return { month: mi, year: yr }
  }
  // fallback: "2023-11"
  const iso = val.match(/^(\d{4})-(\d{2})$/)
  if (iso) return { month: parseInt(iso[2]) - 1, year: parseInt(iso[1]) }
  return null
}

function format(month: number, year: number) {
  return `${MONTHS[month]} ${year}`
}

interface Props {
  value: string
  onChange: (val: string) => void
  placeholder?: string
  inputClassName?: string
  inputStyle?: React.CSSProperties
}

export default function MonthYearPicker({ value, onChange, placeholder = 'Select month & year', inputClassName = '', inputStyle = {} }: Props) {
  const parsed = parse(value)
  const now = new Date()
  const [viewYear, setViewYear] = useState(parsed?.year ?? now.getFullYear())
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const select = (month: number) => {
    onChange(format(month, viewYear))
    setOpen(false)
  }

  const displayValue = parsed ? format(parsed.month, parsed.year) : ''

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <div
        className={inputClassName}
        style={{
          ...inputStyle,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          userSelect: 'none',
        }}
        onClick={() => setOpen(o => !o)}
      >
        <span style={{ color: displayValue ? 'var(--text)' : 'var(--text-dim)', fontSize: '0.875rem' }}>
          {displayValue || placeholder}
        </span>
        <Calendar size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
      </div>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            zIndex: 100,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            overflow: 'hidden',
            boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
          }}
        >
          {/* Year navigation */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
            <button
              type="button"
              onClick={() => setViewYear(y => y - 1)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', padding: '4px' }}
            >
              <ChevronLeft size={16} />
            </button>
            <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>{viewYear}</span>
            <button
              type="button"
              onClick={() => setViewYear(y => y + 1)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', padding: '4px' }}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Month grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', padding: '12px' }}>
            {MONTHS.map((m, i) => {
              const isSelected = parsed?.month === i && parsed?.year === viewYear
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => select(i)}
                  style={{
                    padding: '8px 4px',
                    borderRadius: '8px',
                    fontSize: '0.75rem',
                    fontWeight: isSelected ? 600 : 400,
                    cursor: 'pointer',
                    border: isSelected ? '1px solid var(--accent)' : '1px solid transparent',
                    background: isSelected ? 'var(--accent)' : 'var(--bg-card2)',
                    color: isSelected ? 'var(--accent-text)' : 'var(--text-muted)',
                    transition: 'all 0.15s',
                  }}
                  onMouseOver={e => { if (!isSelected) { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(200,255,0,0.08)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent)' } }}
                  onMouseOut={e => { if (!isSelected) { (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-card2)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)' } }}
                >
                  {m.slice(0, 3)}
                </button>
              )
            })}
          </div>

          {/* Clear button */}
          {value && (
            <div style={{ padding: '0 12px 12px' }}>
              <button
                type="button"
                onClick={() => { onChange(''); setOpen(false) }}
                style={{
                  width: '100%', padding: '7px', borderRadius: '8px', fontSize: '0.75rem',
                  cursor: 'pointer', border: '1px solid var(--border)',
                  background: 'transparent', color: 'var(--text-dim)',
                }}
              >
                Clear
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
