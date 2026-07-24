'use client'
import { useState } from 'react'
import { Send, Mail, CheckCircle, AlertCircle } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errMsg, setErrMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrMsg('Name, email and message are required.'); setStatus('error'); return
    }
    setStatus('loading'); setErrMsg('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) { const d = await res.json(); throw new Error(d.error || 'Failed') }
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err: unknown) {
      setStatus('error')
      setErrMsg(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  const inputStyle = {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text)',
    width: '100%', padding: '12px 16px', borderRadius: '12px',
    fontSize: '14px', outline: 'none', transition: 'border-color 0.2s',
  }

  return (
    <div style={{ paddingTop: '100px' }} className="relative">
      {/* Animated SVG Background — signal waves / connection theme */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{zIndex:0}} aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <defs>
              <style>{`
                @keyframes ct-wave { 0% { stroke-dashoffset: 600; } 100% { stroke-dashoffset: 0; } }
                @keyframes ct-pulse { 0%,100% { opacity:0.1; transform:scale(1); } 50% { opacity:0.5; transform:scale(1.3); } }
                @keyframes ct-travel { 0% { offset-distance:0%; opacity:0; } 10% { opacity:1; } 90% { opacity:1; } 100% { offset-distance:100%; opacity:0; } }
                @keyframes ct-ripple { 0% { r:4; opacity:0.5; } 100% { r:40; opacity:0; } }
                .ct-wave1 { animation: ct-wave 8s linear infinite; }
                .ct-wave2 { animation: ct-wave 11s linear infinite 2s; }
                .ct-wave3 { animation: ct-wave 14s linear infinite 4s; }
                .ct-node1 { animation: ct-pulse 3s ease-in-out infinite; transform-origin: 20% 30%; }
                .ct-node2 { animation: ct-pulse 4s ease-in-out infinite 1.2s; transform-origin: 75% 60%; }
                .ct-node3 { animation: ct-pulse 5s ease-in-out infinite 2.5s; transform-origin: 50% 85%; }
                .ct-ripple1 { animation: ct-ripple 3s ease-out infinite; }
                .ct-ripple2 { animation: ct-ripple 3s ease-out infinite 1s; }
                .ct-ripple3 { animation: ct-ripple 3s ease-out infinite 2s; }
              `}</style>
              <radialGradient id="ctGlow" cx="50%" cy="20%" r="60%">
                <stop offset="0%" stopColor="rgba(200,255,0,0.06)" />
                <stop offset="100%" stopColor="rgba(200,255,0,0)" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#ctGlow)" />

            {/* Signal arc waves — emanating from center top */}
            <path className="ct-wave1" d="M 50% 5% Q 20% 35% 8% 65%"
              fill="none" stroke="rgba(200,255,0,0.14)" strokeWidth="1.2" strokeDasharray="80 520" />
            <path className="ct-wave2" d="M 50% 5% Q 80% 35% 92% 65%"
              fill="none" stroke="rgba(200,255,0,0.10)" strokeWidth="1" strokeDasharray="60 540" />
            <path className="ct-wave3" d="M 10% 50% Q 50% 10% 90% 50% Q 50% 90% 10% 50%"
              fill="none" stroke="rgba(200,255,0,0.06)" strokeWidth="0.8" strokeDasharray="100 500" />

            {/* Connection nodes with ripple rings */}
            <g className="ct-node1">
              <circle cx="20%" cy="30%" r="3" fill="rgba(200,255,0,0.55)" />
            </g>
            <circle className="ct-ripple1" cx="20%" cy="30%" r="4" fill="none" stroke="rgba(200,255,0,0.3)" strokeWidth="1" />
            <circle className="ct-ripple2" cx="20%" cy="30%" r="4" fill="none" stroke="rgba(200,255,0,0.2)" strokeWidth="0.8" />

            <g className="ct-node2">
              <circle cx="75%" cy="60%" r="2.5" fill="rgba(200,255,0,0.45)" />
            </g>
            <circle className="ct-ripple2" cx="75%" cy="60%" r="4" fill="none" stroke="rgba(200,255,0,0.25)" strokeWidth="1" />

            <g className="ct-node3">
              <circle cx="50%" cy="85%" r="2" fill="rgba(200,255,0,0.35)" />
            </g>
            <circle className="ct-ripple3" cx="50%" cy="85%" r="4" fill="none" stroke="rgba(200,255,0,0.2)" strokeWidth="0.8" />

            {/* Connecting lines between nodes */}
            <line x1="20%" y1="30%" x2="75%" y2="60%"
              stroke="rgba(200,255,0,0.06)" strokeWidth="0.8" strokeDasharray="6 12" />
            <line x1="75%" y1="60%" x2="50%" y2="85%"
              stroke="rgba(200,255,0,0.05)" strokeWidth="0.7" strokeDasharray="5 14" />
            <line x1="20%" y1="30%" x2="50%" y2="85%"
              stroke="rgba(200,255,0,0.04)" strokeWidth="0.6" strokeDasharray="4 16" />
          </svg>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-20" style={{position:'relative', zIndex:1}}>
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="text-xs font-medium uppercase tracking-widest mb-4"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>Get In Touch</div>
          <h1 className="font-display font-bold mb-4"
            style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', color: 'var(--text)', lineHeight: 1.1 }}>
            Let&rsquo;s Work<br /><span style={{ color: 'var(--accent)' }}>Together</span>
          </h1>
          <p className="text-base max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
            Have a project in mind? Fill out the form below and I&rsquo;ll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6 animate-fade-up delay-100">
            <div className="p-6 rounded-2xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(200,255,0,0.1)', border: '1px solid rgba(200,255,0,0.2)' }}>
                <Mail size={18} style={{ color: 'var(--accent)' }} />
              </div>
              <div className="font-semibold text-sm mb-1" style={{ color: 'var(--text)' }}>Email</div>
              <a href="mailto:qamarfix19@gmail.com" className="text-sm transition-colors hover:underline"
                style={{ color: 'var(--text-muted)' }}>qamarfix19@gmail.com</a>
            </div>

            <div className="p-6 rounded-2xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="font-semibold text-sm mb-3" style={{ color: 'var(--text)' }}>What I offer</div>
              {['WordPress & Shopify', 'Framer & Webflow', 'Next.js development', 'Design to Code', 'Website Redesign'].map(item => (
                <div key={item} className="flex items-center gap-2 py-1.5" style={{ borderBottom: '1px solid var(--border)' }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--accent)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 animate-fade-up delay-200">
            <div className="p-8 rounded-2xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(200,255,0,0.1)', border: '2px solid var(--accent)' }}>
                    <CheckCircle size={30} style={{ color: 'var(--accent)' }} />
                  </div>
                  <h3 className="font-display font-bold text-xl" style={{ color: 'var(--text)' }}>Message Sent!</h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Thank you for reaching out. I&rsquo;ll reply to your email shortly.
                  </p>
                  <button onClick={() => setStatus('idle')} className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold"
                    style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {status === 'error' && errMsg && (
                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm"
                      style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
                      <AlertCircle size={15} /> {errMsg}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium uppercase tracking-widest block mb-2"
                        style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Name *</label>
                      <input style={inputStyle} placeholder="Your name" value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                    </div>
                    <div>
                      <label className="text-xs font-medium uppercase tracking-widest block mb-2"
                        style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Email *</label>
                      <input type="email" style={inputStyle} placeholder="your@email.com" value={form.email}
                        onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium uppercase tracking-widest block mb-2"
                      style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Subject</label>
                    <input style={inputStyle} placeholder="Project inquiry, collaboration..." value={form.subject}
                      onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} />
                  </div>

                  <div>
                    <label className="text-xs font-medium uppercase tracking-widest block mb-2"
                      style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Message *</label>
                    <textarea rows={5} style={{ ...inputStyle, resize: 'none' }}
                      placeholder="Tell me about your project..." value={form.message}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))} />
                  </div>

                  <button type="submit" disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all hover:scale-[1.01] disabled:opacity-60"
                    style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>
                    {status === 'loading' ? (
                      <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Sending...</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}