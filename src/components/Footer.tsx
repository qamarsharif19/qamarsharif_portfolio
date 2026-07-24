'use client'
import Link from 'next/link'
import { FaGithub, FaLinkedin, FaEnvelope, FaCode } from 'react-icons/fa'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

const socials = [
  { icon: FaGithub, href: 'https://github.com/qamarsharif19', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/webdev-qamarsharif/', label: 'LinkedIn' },
  { icon: FaEnvelope, href: 'mailto:qamarfix19@gmail.com', label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="font-display font-bold text-2xl tracking-tight inline-block mb-3" style={{ color: 'var(--text)' }}>
              Qamar<span style={{ color: 'var(--accent)' }}>.</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'var(--text-muted)' }}>
              Professional web developer crafting fast, beautiful, and SEO-optimized websites. Available for freelance work.
            </p>
            {/* Socials */}
            <div className="flex gap-3 mt-5">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
                  onMouseOver={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
                  onMouseOut={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <div className="text-xs font-medium uppercase tracking-widest mb-5" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>Navigation</div>
            <ul className="space-y-2.5">
              {navLinks.map(l => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseOver={e => (e.currentTarget.style.color = 'var(--text)')}
                    onMouseOut={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="text-xs font-medium uppercase tracking-widest mb-5" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>Services</div>
            <ul className="space-y-2.5">
              {['WordPress Development', 'Shopify Stores', 'Framer & Webflow', 'Next.js Apps', 'Design to Code', 'SEO Optimization'].map(s => (
                <li key={s} className="text-sm" style={{ color: 'var(--text-muted)' }}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
          <p className="text-xs" style={{ color: 'var(--text-dim)' }}>
            © {year} Qamar. All rights reserved.
          </p>
       
        </div>
      </div>
    </footer>
  )
}
