import Link from 'next/link'
import { ArrowRight, Code2, Layers, Palette, Zap } from 'lucide-react'
import { listRecords } from '@/lib/cloudinary'
import { getExperience } from '@/lib/experience'
import { Project, BlogPost } from '@/types'
import HomeProjectCard from '@/components/HomeProjectCard'

async function getLatestProjects(): Promise<Project[]> {
  try {
    const projects = await listRecords<Project>('portfolio-data/projects')
    return projects
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 6)
  } catch { return [] }
}

async function getLatestPosts(): Promise<BlogPost[]> {
  try {
    const posts = await listRecords<BlogPost>('portfolio-data/blog')
    return posts
      .filter(p => p.status === 'published')
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 3)
  } catch { return [] }
}

const skills = [
  { icon: Code2, label: 'WordPress & Shopify', desc: 'Custom themes, plugins & stores' },
  { icon: Layers, label: 'Framer & Webflow', desc: 'No-code to production-ready' },
  { icon: Palette, label: 'Design to Code', desc: 'Figma, PSD, AI → functional websites' },
  { icon: Zap, label: 'Next.js & React', desc: 'Fast, SEO-optimized custom apps' },
]

export default async function HomePage() {
  const projects = await getLatestProjects()
  const blogPosts = await getLatestPosts()
  const exp = getExperience()

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated SVG Background */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg
            className="absolute inset-0 w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              {/* Diagonal grid lines */}
              <pattern id="grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(200,255,0,0.04)" strokeWidth="0.8"/>
              </pattern>

              {/* Animated dash for flowing lines */}
              <style>{`
                @keyframes flowRight {
                  from { stroke-dashoffset: 400; }
                  to   { stroke-dashoffset: 0; }
                }
                @keyframes flowLeft {
                  from { stroke-dashoffset: 0; }
                  to   { stroke-dashoffset: 400; }
                }
                @keyframes flowDiag {
                  from { stroke-dashoffset: 600; }
                  to   { stroke-dashoffset: 0; }
                }
                @keyframes glowPulse {
                  0%,100% { opacity: 0.15; }
                  50%     { opacity: 0.45; }
                }
                .line-h1 { animation: flowRight 8s linear infinite; }
                .line-h2 { animation: flowRight 11s linear infinite 1.5s; }
                .line-h3 { animation: flowLeft  9s linear infinite 3s; }
                .line-v1 { animation: flowDiag 10s linear infinite 0.5s; }
                .line-v2 { animation: flowDiag  7s linear infinite 2s; }
                .line-d1 { animation: flowDiag 13s linear infinite 1s; }
                .line-d2 { animation: flowLeft 12s linear infinite 4s; }
                .dot-glow { animation: glowPulse 4s ease-in-out infinite; }
                .dot-glow2 { animation: glowPulse 5s ease-in-out infinite 1.5s; }
                .dot-glow3 { animation: glowPulse 6s ease-in-out infinite 3s; }
              `}</style>

              <radialGradient id="heroGlow1" cx="35%" cy="40%" r="50%">
                <stop offset="0%" stopColor="rgba(200,255,0,0.07)"/>
                <stop offset="100%" stopColor="rgba(200,255,0,0)"/>
              </radialGradient>
              <radialGradient id="heroGlow2" cx="75%" cy="70%" r="40%">
                <stop offset="0%" stopColor="rgba(200,255,0,0.04)"/>
                <stop offset="100%" stopColor="rgba(200,255,0,0)"/>
              </radialGradient>
            </defs>

            {/* Base subtle grid */}
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Soft radial glows */}
            <rect width="100%" height="100%" fill="url(#heroGlow1)" />
            <rect width="100%" height="100%" fill="url(#heroGlow2)" />

            {/* Horizontal flowing lines */}
            <line className="line-h1" x1="-5%" y1="28%" x2="105%" y2="28%"
              stroke="rgba(200,255,0,0.18)" strokeWidth="1"
              strokeDasharray="120 280" />
            <line className="line-h2" x1="-5%" y1="55%" x2="105%" y2="55%"
              stroke="rgba(200,255,0,0.10)" strokeWidth="0.8"
              strokeDasharray="80 320" />
            <line className="line-h3" x1="-5%" y1="72%" x2="105%" y2="72%"
              stroke="rgba(200,255,0,0.07)" strokeWidth="0.6"
              strokeDasharray="60 340" />

            {/* Vertical flowing lines */}
            <line className="line-v1" x1="22%" y1="-5%" x2="22%" y2="105%"
              stroke="rgba(200,255,0,0.12)" strokeWidth="0.8"
              strokeDasharray="100 300" />
            <line className="line-v2" x1="68%" y1="-5%" x2="68%" y2="105%"
              stroke="rgba(200,255,0,0.07)" strokeWidth="0.6"
              strokeDasharray="70 330" />

            {/* Diagonal accent lines */}
            <line className="line-d1" x1="-10%" y1="110%" x2="60%" y2="-10%"
              stroke="rgba(200,255,0,0.08)" strokeWidth="0.8"
              strokeDasharray="90 310" />
            <line className="line-d2" x1="40%" y1="110%" x2="110%" y2="-10%"
              stroke="rgba(200,255,0,0.05)" strokeWidth="0.6"
              strokeDasharray="60 340" />

            {/* Intersection dots — where lines cross */}
            <circle className="dot-glow" cx="22%" cy="28%" r="2.5"
              fill="rgba(200,255,0,0.6)" />
            <circle className="dot-glow2" cx="68%" cy="55%" r="2"
              fill="rgba(200,255,0,0.5)" />
            <circle className="dot-glow3" cx="22%" cy="72%" r="1.8"
              fill="rgba(200,255,0,0.4)" />
            <circle className="dot-glow2" cx="68%" cy="28%" r="1.5"
              fill="rgba(200,255,0,0.35)" />

            {/* Corner decorative bracket — top-left */}
            <path d="M 0 60 L 0 0 L 60 0" fill="none"
              stroke="rgba(200,255,0,0.12)" strokeWidth="1.5" />

            {/* Corner decorative bracket — bottom-right */}
            <path d="M 100% calc(100% - 60px) L 100% 100% L calc(100% - 60px) 100%"
              fill="none" stroke="rgba(200,255,0,0.08)" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-up"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
              <span className="text-xs font-medium" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                Available for work
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-display font-bold leading-none mb-6 animate-fade-up delay-100"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', color: 'var(--text)' }}>
              Building{' '}
              <span className="relative inline-block" style={{ color: 'var(--accent)' }}>
                Websites
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 8" fill="none">
                  <path d="M0 4 Q75 8 150 4 Q225 0 300 4" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
                </svg>
              </span>{' '}
              That<br />Actually Work.
            </h1>

            {/* Sub */}
            <p className="text-lg mb-10 max-w-xl animate-fade-up delay-200"
              style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
              I&rsquo;m <strong style={{ color: 'var(--text)' }}>Qamar</strong> — a web developer with{' '}
              <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{exp.label}</span> of experience
              turning designs into fast, beautiful, SEO-optimized websites.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-up delay-300">
              <Link href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold transition-all hover:scale-105"
                style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>
                View My Work <ArrowRight size={18} />
              </Link>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold transition-all hover:scale-105"
                style={{ background: 'var(--bg-card)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                Get In Touch
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-16 animate-fade-up delay-400">
              {[
                { value: exp.years + '+', label: 'Years Experience' },
                { value: '50+', label: 'Projects Completed' },
                { value: '5', label: 'Platforms Mastered' },
              ].map(s => (
                <div key={s.label}>
                  <div className="font-display font-bold text-4xl" style={{ color: 'var(--accent)' }}>{s.value}</div>
                  <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Strip */}
      <section className="py-20" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((s, i) => (
              <div key={s.label}
                className="p-6 rounded-2xl transition-all hover:-translate-y-1"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  animationDelay: `${i * 0.1}s`
                }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'rgba(200,255,0,0.1)', border: '1px solid rgba(200,255,0,0.2)' }}>
                  <s.icon size={20} style={{ color: 'var(--accent)' }} />
                </div>
                <div className="font-display font-semibold text-base mb-1" style={{ color: 'var(--text)' }}>{s.label}</div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Projects */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                Featured Work
              </div>
              <h2 className="font-display font-bold" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--text)' }}>
                Latest Projects
              </h2>
            </div>
            <Link href="/projects"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105"
              style={{ background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
              All Projects <ArrowRight size={15} />
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="text-center py-20" style={{ color: 'var(--text-muted)' }}>
              <p>Projects will appear here once added.</p>
              <Link href="/projects" className="mt-4 inline-block text-sm underline" style={{ color: 'var(--accent)' }}>
                Go to Projects →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((project) => (
                <HomeProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}

          <div className="sm:hidden mt-8 text-center">
            <Link href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium"
              style={{ background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
              All Projects <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Section — only shown when posts exist */}
      {blogPosts.length > 0 && (
        <section className="py-24" style={{ borderTop: '1px solid var(--border)' }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                  Writing
                </div>
                <h2 className="font-display font-bold" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--text)' }}>
                  Latest Posts
                </h2>
              </div>
              <Link href="/blog"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105"
                style={{ background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                All Posts <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {blogPosts.map(post => (
                <Link key={post.id} href={`/blog/${post.slug}`}
                  className="group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                  {post.featured_image && (
                    <div className="w-full h-44 overflow-hidden" style={{ background: 'var(--bg-card2)' }}>
                      <img src={post.featured_image} alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="p-5">
                    {post.category && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium mb-3"
                        style={{ background: 'rgba(200,255,0,0.1)', color: 'var(--accent)', border: '1px solid rgba(200,255,0,0.2)' }}>
                        {post.category}
                      </span>
                    )}
                    <h3 className="font-display font-semibold text-base mb-2 leading-tight line-clamp-2" style={{ color: 'var(--text)' }}>{post.title}</h3>
                    {post.excerpt && <p className="text-sm line-clamp-2" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{post.excerpt}</p>}
                    <div className="mt-4 text-xs font-semibold flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                      Read more <ArrowRight size={11} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="sm:hidden mt-8 text-center">
              <Link href="/blog"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium"
                style={{ background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                All Posts <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-3xl p-12 text-center relative overflow-hidden glow-accent"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(circle at 50% 0%, rgba(200,255,0,0.06) 0%, transparent 60%)' }} />
            <div className="relative">
              <h2 className="font-display font-bold mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--text)' }}>
                Have a project in mind?
              </h2>
              <p className="text-base mb-8 max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
                Let&rsquo;s build something great together. I&rsquo;m ready to bring your vision to life.
              </p>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base transition-all hover:scale-105"
                style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>
                Start a Project <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}