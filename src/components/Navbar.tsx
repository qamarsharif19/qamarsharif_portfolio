'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from './ThemeProvider'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? theme === 'dark'
              ? 'rgba(7,7,7,0.85)'
              : 'rgba(245,245,240,0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-display font-bold text-xl tracking-tight" style={{ color: 'var(--text)' }}>
            Qamar<span style={{ color: 'var(--accent)' }}>.</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  color: pathname === l.href ? 'var(--accent)' : 'var(--text-muted)',
                  background: pathname === l.href ? 'rgba(200,255,0,0.08)' : 'transparent',
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="p-2 rounded-xl transition-all"
              style={{ color: 'var(--text-muted)', background: 'var(--bg-card)' }}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link
              href="/contact"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
            >
              Hire Me
            </Link>
            <button
              className="md:hidden p-2 rounded-xl"
              style={{ color: 'var(--text-muted)', background: 'var(--bg-card)' }}
              onClick={() => setMobileOpen(v => !v)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            className="md:hidden px-6 pb-6 flex flex-col gap-2"
            style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}
          >
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium transition-all"
                style={{
                  color: pathname === l.href ? 'var(--accent)' : 'var(--text-muted)',
                  background: pathname === l.href ? 'rgba(200,255,0,0.08)' : 'var(--bg-card)',
                }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-semibold text-center mt-2"
              style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
            >
              Hire Me
            </Link>
          </div>
        )}
      </nav>
    </>
  )
}
