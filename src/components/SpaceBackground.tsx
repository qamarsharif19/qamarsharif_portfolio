'use client'
import { useTheme } from './ThemeProvider'

// Dev-related SVG paths as inline components
const DevIcons = {
  // </>
  codeTag: (
    <svg viewBox="0 0 40 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 4L2 14L12 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M28 4L38 14L28 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22 2L18 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  // { }
  curlyBrace: (
    <svg viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 2C14 2 14 8 14 12C14 16 10 18 8 20C10 22 14 24 14 28C14 32 14 38 20 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  // Terminal $ _
  terminal: (
    <svg viewBox="0 0 44 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="42" height="30" rx="4" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="8" cy="8" r="2" fill="currentColor" opacity="0.6"/>
      <circle cx="15" cy="8" r="2" fill="currentColor" opacity="0.6"/>
      <circle cx="22" cy="8" r="2" fill="currentColor" opacity="0.6"/>
      <path d="M6 18L11 22L6 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14 26H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  // Git branch
  gitBranch: (
    <svg viewBox="0 0 28 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="6" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="8" cy="34" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="22" cy="16" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M8 10V30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8 10C8 10 8 12 12 14C16 16 18 16 18 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  // Function ()=>{}
  arrow: (
    <svg viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="16" fontFamily="monospace" fontSize="14" fill="currentColor" opacity="0.9">{'()=>{}'}</text>
    </svg>
  ),
  // Hash / component #
  hash: (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 10H22M6 18H22M11 4L9 24M19 4L17 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  // Star / asterisk (small)
  star: (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="2" fill="currentColor"/>
    </svg>
  ),
  // API brackets []
  squareBracket: (
    <svg viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2H6V30H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  // Semicolon ;
  semicolon: (
    <svg viewBox="0 0 10 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="5" cy="6" r="2.5" fill="currentColor"/>
      <path d="M5 14C5 14 5 20 2 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="5" cy="14" r="2.5" fill="currentColor"/>
    </svg>
  ),
  // Satellite dish
  satellite: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 32L14 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <ellipse cx="20" cy="16" rx="10" ry="10" transform="rotate(-45 20 16)" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <circle cx="20" cy="16" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M26 10L30 6M28 6H30V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  // Planet ring
  planet: (
    <svg viewBox="0 0 40 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="14" r="8" stroke="currentColor" strokeWidth="1.5"/>
      <ellipse cx="20" cy="14" rx="18" ry="6" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3"/>
    </svg>
  ),
}

// Each floating element: icon key, position (%), size (px), opacity, animation duration + delay
const ELEMENTS = [
  // dev icons — scattered but not on center
  { icon: 'codeTag',       top: 8,  left: 3,  size: 36, opacity: 0.18, dur: 14, delay: 0,   float: 'y' },
  { icon: 'terminal',      top: 15, left: 88, size: 40, opacity: 0.14, dur: 18, delay: 2,   float: 'x' },
  { icon: 'gitBranch',     top: 42, left: 6,  size: 32, opacity: 0.16, dur: 20, delay: 4,   float: 'y' },
  { icon: 'curlyBrace',    top: 72, left: 91, size: 28, opacity: 0.13, dur: 16, delay: 1,   float: 'y' },
  { icon: 'hash',          top: 60, left: 4,  size: 24, opacity: 0.12, dur: 22, delay: 6,   float: 'x' },
  { icon: 'squareBracket', top: 30, left: 94, size: 22, opacity: 0.11, dur: 19, delay: 3,   float: 'y' },
  { icon: 'semicolon',     top: 85, left: 8,  size: 20, opacity: 0.10, dur: 17, delay: 5,   float: 'x' },
  { icon: 'arrow',         top: 88, left: 82, size: 48, opacity: 0.10, dur: 24, delay: 8,   float: 'y' },
  // space elements
  { icon: 'satellite',     top: 20, left: 78, size: 34, opacity: 0.13, dur: 26, delay: 7,   float: 'y' },
  { icon: 'planet',        top: 70, left: 82, size: 38, opacity: 0.11, dur: 30, delay: 10,  float: 'x' },
  { icon: 'planet',        top: 5,  left: 55, size: 28, opacity: 0.09, dur: 28, delay: 12,  float: 'y' },
  // tiny stars / dots scattered
  { icon: 'star', top: 12, left: 20, size: 6,  opacity: 0.35, dur: 4,  delay: 0,  float: 'y' },
  { icon: 'star', top: 25, left: 45, size: 5,  opacity: 0.25, dur: 6,  delay: 1,  float: 'y' },
  { icon: 'star', top: 38, left: 70, size: 7,  opacity: 0.30, dur: 5,  delay: 2,  float: 'x' },
  { icon: 'star', top: 55, left: 30, size: 5,  opacity: 0.22, dur: 7,  delay: 3,  float: 'y' },
  { icon: 'star', top: 65, left: 58, size: 6,  opacity: 0.28, dur: 4,  delay: 1.5,float: 'x' },
  { icon: 'star', top: 78, left: 42, size: 5,  opacity: 0.20, dur: 8,  delay: 4,  float: 'y' },
  { icon: 'star', top: 90, left: 65, size: 6,  opacity: 0.25, dur: 5,  delay: 2.5,float: 'x' },
  { icon: 'star', top: 48, left: 88, size: 5,  opacity: 0.22, dur: 6,  delay: 0.5,float: 'y' },
  { icon: 'star', top: 33, left: 15, size: 7,  opacity: 0.30, dur: 9,  delay: 3.5,float: 'x' },
  { icon: 'star', top: 95, left: 25, size: 5,  opacity: 0.18, dur: 7,  delay: 5,  float: 'y' },
]

export default function SpaceBackground() {
  const { theme } = useTheme()
  if (theme !== 'dark') return null

  return (
    <>
      <style>{`
        @keyframes sp-floatY {
          0%,100% { transform: translateY(0px) }
          50%      { transform: translateY(-16px) }
        }
        @keyframes sp-floatX {
          0%,100% { transform: translateX(0px) }
          50%      { transform: translateX(12px) }
        }
        @keyframes sp-twinkle {
          0%,100% { opacity: var(--op); transform: scale(1) }
          50%      { opacity: calc(var(--op) * 0.3); transform: scale(0.6) }
        }
        .sp-el {
          position: fixed;
          pointer-events: none;
          z-index: 0;
          color: #c8ff00;
          will-change: transform;
        }
        .sp-float-y { animation: sp-floatY var(--dur) ease-in-out infinite var(--delay); }
        .sp-float-x { animation: sp-floatX var(--dur) ease-in-out infinite var(--delay); }
        .sp-twinkle  { animation: sp-twinkle var(--dur) ease-in-out infinite var(--delay); }

        /* Hide edge icons on small screens, keep only central + reduced set */
        @media (max-width: 640px) {
          .sp-hide-mobile { display: none; }
          .sp-el { opacity: calc(var(--op) * 0.6) !important; }
        }
        @media (max-width: 1024px) {
          .sp-hide-tablet { display: none; }
        }
      `}</style>

      {ELEMENTS.map((el, i) => {
        const isStar = el.icon === 'star'
        const isMobileHide = el.left > 80 || el.left < 5  // hide far-edge on mobile
        const isTabletHide = el.left > 88 || el.left < 3  // hide extreme edges on tablet

        return (
          <div
            key={i}
            className={`sp-el ${el.float === 'y' ? 'sp-float-y' : 'sp-float-x'} ${isStar ? 'sp-twinkle' : ''} ${isMobileHide ? 'sp-hide-mobile' : ''} ${isTabletHide ? 'sp-hide-tablet' : ''}`}
            style={{
              top: `${el.top}%`,
              left: `${el.left}%`,
              width: `${el.size}px`,
              height: `${el.size}px`,
              opacity: el.opacity,
              // CSS vars for animation
              ['--op' as string]: el.opacity,
              ['--dur' as string]: `${el.dur}s`,
              ['--delay' as string]: `${el.delay}s`,
            }}
          >
            {DevIcons[el.icon as keyof typeof DevIcons]}
          </div>
        )
      })}
    </>
  )
}