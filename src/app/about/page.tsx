import { Metadata } from 'next'
import { getExperience } from '@/lib/experience'
import { Code2, Globe, Palette, Zap, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About',
  description: 'Qamar — professional web developer with 3+ years experience in WordPress, Shopify, Framer, Webflow & Next.js.',
}

const techStack = [
  { cat: 'CMS & E-commerce', items: ['WordPress', 'Shopify', 'WooCommerce', 'Elementor'] },
  { cat: 'No-Code', items: ['Framer', 'Webflow', 'Wix Studio'] },
  { cat: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { cat: 'Design Tools', items: ['Figma', 'Adobe PSD', 'AI Design', 'Any Design File'] },
  { cat: 'Backend & DB', items: ['Cloudinary', 'Firebase', 'REST APIs', 'Node.js'] },
  { cat: 'SEO & Performance', items: ['Technical SEO', 'Core Web Vitals', 'Schema', 'Analytics'] },
]

const services = [
  { icon: Code2, title: 'Custom Website Development', desc: 'From scratch Next.js/React builds with clean, maintainable code and smooth animations.' },
  { icon: Globe, title: 'CMS Development', desc: 'WordPress, Shopify & Webflow — fully customized to your brand, products and business goals.' },
  { icon: Palette, title: 'Design to Code Conversion', desc: 'Convert any Figma, PSD, or AI-generated design into a pixel-perfect, fully functional website.' },
  { icon: Zap, title: 'Website Cloning & Redesign', desc: 'Clone any website design and rebuild it with better performance, animations and modern code.' },
]

export default function AboutPage() {
  const exp = getExperience()

  return (
    <div style={{ paddingTop: '100px' }}>
      <section className="py-20 relative overflow-hidden">
        {/* Animated SVG Background — organic / human / skills theme */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <defs>
              <style>{`
                @keyframes drawPath { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
                @keyframes orbitY { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-18px); } }
                @keyframes orbitX { 0%,100% { transform: translateX(0px); } 50% { transform: translateX(14px); } }
                @keyframes fadeBlip { 0%,100% { opacity:0.1; r:2; } 50% { opacity:0.7; r:3.5; } }
                @keyframes spinRing { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .ab-arc1 { stroke-dasharray: 1; stroke-dashoffset: 1; animation: drawPath 4s ease forwards 0.3s; }
                .ab-arc2 { stroke-dasharray: 1; stroke-dashoffset: 1; animation: drawPath 5s ease forwards 0.8s; }
                .ab-arc3 { stroke-dasharray: 1; stroke-dashoffset: 1; animation: drawPath 6s ease forwards 1.2s; }
                .ab-orbit1 { animation: orbitY 6s ease-in-out infinite; }
                .ab-orbit2 { animation: orbitX 8s ease-in-out infinite 1s; }
                .ab-orbit3 { animation: orbitY 10s ease-in-out infinite 2s; }
                .ab-blip1 { animation: fadeBlip 3s ease-in-out infinite; }
                .ab-blip2 { animation: fadeBlip 4s ease-in-out infinite 1s; }
                .ab-blip3 { animation: fadeBlip 5s ease-in-out infinite 2s; }
                .ab-ring { transform-origin: 78% 35%; animation: spinRing 20s linear infinite; }
              `}</style>
              <radialGradient id="aboutGlow" cx="80%" cy="30%" r="45%">
                <stop offset="0%" stopColor="rgba(200,255,0,0.06)" />
                <stop offset="100%" stopColor="rgba(200,255,0,0)" />
              </radialGradient>
            </defs>

            <rect width="100%" height="100%" fill="url(#aboutGlow)" />

            {/* Large organic arc curves — like skill rings or growth paths */}
            <path className="ab-arc1" d="M -50 400 Q 200 50 600 300 Q 900 500 1200 200"
              fill="none" stroke="rgba(200,255,0,0.12)" strokeWidth="1.2" pathLength="1" />
            <path className="ab-arc2" d="M 0 600 Q 300 200 700 450 Q 1000 650 1400 300"
              fill="none" stroke="rgba(200,255,0,0.07)" strokeWidth="0.8" pathLength="1" />
            <path className="ab-arc3" d="M 200 0 Q 500 300 400 600 Q 350 800 600 900"
              fill="none" stroke="rgba(200,255,0,0.09)" strokeWidth="1" pathLength="1" />

            {/* Spinning dashed ring — top right, like a skill orbit */}
            <g className="ab-ring">
              <circle cx="78%" cy="35%" r="90" fill="none"
                stroke="rgba(200,255,0,0.08)" strokeWidth="1" strokeDasharray="8 14" />
              <circle cx="78%" cy="35%" r="130" fill="none"
                stroke="rgba(200,255,0,0.05)" strokeWidth="0.8" strokeDasharray="5 20" />
            </g>

            {/* Orbiting accent dots */}
            <g className="ab-orbit1">
              <circle cx="78%" cy="35%" r="2.5" fill="rgba(200,255,0,0.6)" />
            </g>
            <g className="ab-orbit2">
              <circle cx="62%" cy="20%" r="2" fill="rgba(200,255,0,0.4)" />
            </g>
            <g className="ab-orbit3">
              <circle cx="88%" cy="55%" r="1.8" fill="rgba(200,255,0,0.35)" />
            </g>

            {/* Scattered blip dots — skill nodes */}
            <circle className="ab-blip1" cx="15%" cy="25%" r="2" fill="rgba(200,255,0,0.5)" />
            <circle className="ab-blip2" cx="45%" cy="70%" r="2" fill="rgba(200,255,0,0.4)" />
            <circle className="ab-blip3" cx="70%" cy="80%" r="2" fill="rgba(200,255,0,0.35)" />

            {/* Corner bracket top-right */}
            <path d="M 100% 0 L calc(100% - 50px) 0 M 100% 0 L 100% 50px"
              fill="none" stroke="rgba(200,255,0,0.1)" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-up">
              <div className="text-xs font-medium uppercase tracking-widest mb-4"
                style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                About Me
              </div>
              <h1 className="font-display font-bold mb-6"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text)', lineHeight: 1.1 }}>
                Hey, I&rsquo;m<br />
                <span style={{ color: 'var(--accent)' }}>Qamar</span> <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:'inline-block',verticalAlign:'middle',marginLeft:'4px'}}><path d="M10 28C10 28 8 22 12 18C14 16 16 16 17 17C18 12 20 8 23 7C25 6 27 8 26 11C28 9 31 9 32 12C33 15 31 18 29 20L24 25C22 27 19 29 16 29C13 29 10 28 10 28Z" fill="#c8ff00" opacity="0.85"/><path d="M17 17C18 15 20 14 21 15M23 7C21 9 20 12 20 15M26 11C25 13 25 16 25 18" stroke="#c8ff00" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/></svg>
              </h1>
              <div className="space-y-4 text-base" style={{ color: 'var(--text-muted)', lineHeight: 1.75 }}>
                <p>
                  I&rsquo;m a professional web developer with{' '}
                  <strong style={{ color: 'var(--accent)' }}>{exp.label}</strong> of experience building
                  high-quality, fast and beautiful websites that actually perform.
                </p>
                <p>
                  I build with <strong style={{ color: 'var(--text)' }}>WordPress, Shopify, Framer, Webflow</strong>, and custom websites using{' '}
                  <strong style={{ color: 'var(--text)' }}>Next.js</strong>. Whatever platform fits your project — I&rsquo;ve got you covered.
                </p>
                <p>
                  I convert designs from <strong style={{ color: 'var(--text)' }}>Figma, PSD, or any AI-generated design</strong> into fully functional websites
                  with smooth, meaningful animations that feel premium without being overdone.
                </p>
                <p>
                  I can also <strong style={{ color: 'var(--text)' }}>clone the look of any existing website</strong> and rebuild it with better performance,
                  modern code, and improved SEO.
                </p>
              </div>

              <div className="mt-8 inline-flex items-center gap-4 p-4 rounded-2xl"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="text-center px-2">
                  <div className="font-display font-bold text-3xl" style={{ color: 'var(--accent)' }}>{exp.years}</div>
                  <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Years</div>
                </div>
                <div className="w-px h-10" style={{ background: 'var(--border)' }} />
                <div className="text-center px-2">
                  <div className="font-display font-bold text-3xl" style={{ color: 'var(--accent)' }}>{exp.months}</div>
                  <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Months</div>
                </div>
                <div className="w-px h-10" style={{ background: 'var(--border)' }} />
                <div className="px-2">
                  <div className="font-semibold text-sm" style={{ color: 'var(--text)' }}>Total Experience</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>in Web Development</div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 animate-fade-up delay-200">
              {services.map(s => (
                <div key={s.title} className="p-5 rounded-2xl flex gap-4 items-start transition-all hover:-translate-y-0.5"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(200,255,0,0.1)', border: '1px solid rgba(200,255,0,0.2)' }}>
                    <s.icon size={18} style={{ color: 'var(--accent)' }} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm mb-1" style={{ color: 'var(--text)' }}>{s.title}</div>
                    <div className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-xs font-medium uppercase tracking-widest mb-3"
              style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>Tech Stack</div>
            <h2 className="font-display font-bold"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--text)' }}>
              Tools & Technologies
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {techStack.map(cat => (
              <div key={cat.cat} className="p-6 rounded-2xl"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{cat.cat}</div>
                <div className="space-y-2">
                  {cat.items.map(item => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}