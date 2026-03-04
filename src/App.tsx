import { useRef, useEffect, useState, useCallback } from 'react'
import brainImg from './hf_20260304_071852_1ae8616a-6450-438c-879a-667338653c81-removebg-preview.png'
import './App.css'

const DEX_URL = 'https://pump.fun/coin/9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin'
const CONTRACT_ADDRESS = '9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin'
const TWITTER_URL = 'https://x.com/' // update with actual handle

const FEATURES = [
  { icon: '↻', title: 'Auto Reinvest', desc: 'Every fee the dev claims is pumped straight back into $HOST. Zero leakage.' },
  { icon: '🔥', title: 'Burn Supply', desc: 'Supply is permanently burned each cycle. Scarcity is coded into the brain.' },
  { icon: '⚡', title: 'Autonomous', desc: 'No manual dev. No human decisions. The brain runs the engine 24/7.' },
]

const STATS = [
  ['100%', 'Fees Reinvested'],
  ['Auto', 'Burn Each Cycle'],
  ['$HOST', 'Ticker'],
  ['0%', 'Manual Input'],
]

export default function App() {
  const networkRef = useRef<HTMLDivElement>(null)
  const brainRef = useRef<HTMLImageElement>(null)
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([null, null, null])
  const [paths, setPaths] = useState<string[]>(['', '', ''])
  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 })
  const [visible, setVisible] = useState<Record<string, boolean>>({})
  const [caCopied, setCaCopied] = useState(false)

  const copyCa = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCaCopied(true)
    setTimeout(() => setCaCopied(false), 2000)
  }

  const calcPaths = useCallback(() => {
    const container = networkRef.current
    const brain = brainRef.current
    if (!container || !brain || brain.naturalWidth === 0) return

    const cRect = container.getBoundingClientRect()
    const bRect = brain.getBoundingClientRect()
    const ox = bRect.left + bRect.width * 0.48 - cRect.left
    const oy = bRect.top + bRect.height * 0.82 - cRect.top

    setSvgSize({ w: cRect.width, h: cRect.height })
    setPaths(
      nodeRefs.current.map((node) => {
        if (!node) return ''
        const nRect = node.getBoundingClientRect()
        const ex = nRect.left + nRect.width / 2 - cRect.left
        const ey = nRect.top - cRect.top + 8
        const cp1x = ox
        const cp1y = oy + (ey - oy) * 0.38
        const cp2x = ex
        const cp2y = oy + (ey - oy) * 0.7
        return `M ${ox} ${oy} C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${ex} ${ey}`
      })
    )
  }, [])

  useEffect(() => {
    const ro = new ResizeObserver(calcPaths)
    if (networkRef.current) ro.observe(networkRef.current)
    const t = setTimeout(calcPaths, 150)
    return () => { ro.disconnect(); clearTimeout(t) }
  }, [calcPaths])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setVisible((v) => ({ ...v, [e.target.id]: true }))
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    )
    ;['hero', 'network', 'stats', 'about', 'footer'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <div className="host">
      {/* Ambient background */}
      <div className="bg-gradient" aria-hidden />
      <div className="bg-grid" aria-hidden />
      <div className="bg-particles" aria-hidden>
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="particle" style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>
      <div className="scanline" aria-hidden />

      <nav className={`nav ${visible.hero ? 'nav-visible' : ''}`}>
        <span className="nav-logo">HOST</span>
        <div className="nav-buttons">
          <a href={TWITTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Twitter</a>
          <button type="button" onClick={copyCa} className="btn-primary">{caCopied ? 'Copied!' : 'CA'}</button>
          <a href={DEX_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">DEX</a>
        </div>
      </nav>

      <section id="hero" className={`hero ${visible.hero ? 'hero-visible' : ''}`}>
        <p className="hero-ticker">$HOST</p>
        <h1 className="hero-title">
          <span className="hero-title-main">The Main Brain</span>
          <span className="hero-title-glitch" aria-hidden>The Main Brain</span>
        </h1>
        <p className="hero-sub">
          Automatic pump.fun dev · Fees reinvested · Supply burned
        </p>
      </section>

      <section id="network" className={`network ${visible.network ? 'network-visible' : ''}`} ref={networkRef}>
        {svgSize.w > 0 && (
          <svg className="nerves-svg" width={svgSize.w} height={svgSize.h}>
            <defs>
              <linearGradient id="nerveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffd54f" stopOpacity="1" />
                <stop offset="100%" stopColor="#d4af37" stopOpacity="0.4" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {paths.map((d, i) =>
              d ? (
                <g key={i}>
                  <path d={d} fill="none" stroke="url(#nerveGrad)" strokeWidth="8" strokeOpacity="0.15" filter="url(#glow)" />
                  <path d={d} fill="none" stroke="url(#nerveGrad)" strokeWidth="2.5" strokeOpacity="0.9" strokeDasharray="12 8" className="nerve-line" />
                  <circle r="6" fill="#ffd54f" filter="url(#glow)">
                    <animateMotion dur={`${1.6 + i * 0.4}s`} repeatCount="indefinite" path={d} rotate="auto" />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.92;1" dur={`${1.6 + i * 0.4}s`} repeatCount="indefinite" />
                  </circle>
                  <circle r="4" fill="#fff3b0" filter="url(#glow)">
                    <animateMotion dur={`${2.2 + i * 0.3}s`} repeatCount="indefinite" path={d} rotate="auto" begin={`${0.5 + i * 0.2}s`} />
                    <animate attributeName="opacity" values="0;0.8;0.8;0" keyTimes="0;0.1;0.9;1" dur={`${2.2 + i * 0.3}s`} repeatCount="indefinite" begin={`${0.5 + i * 0.2}s`} />
                  </circle>
                </g>
              ) : null
            )}
          </svg>
        )}

        <div className="brain-wrap">
          <div className="brain-ring brain-ring-1" aria-hidden />
          <div className="brain-ring brain-ring-2" aria-hidden />
          <div className="brain-ring brain-ring-3" aria-hidden />
          <div className="brain-aura" aria-hidden />
          <div className="brain-sparks" aria-hidden>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="spark" style={{ '--spark-i': i } as React.CSSProperties} />
            ))}
          </div>
          <img ref={brainRef} src={brainImg} alt="HOST — The central brain" className="brain-img" onLoad={calcPaths} />
        </div>

        <div className="nodes-row">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              id={`node-${i}`}
              className={`node node-${i} ${visible.network ? 'node-visible' : ''}`}
              ref={(el) => { nodeRefs.current[i] = el }}
              style={{ '--node-delay': i * 0.12 } as React.CSSProperties}
            >
              <div className="node-dot" aria-hidden />
              <div className="node-icon">{f.icon}</div>
              <h3 className="node-title">{f.title}</h3>
              <p className="node-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div id="stats" className={`stats-bar ${visible.stats ? 'stats-visible' : ''}`}>
        {STATS.map(([val, lbl], i) => (
          <div key={lbl} className="stat" style={{ '--stat-delay': i * 0.08 } as React.CSSProperties}>
            <span className="stat-val">{val}</span>
            <span className="stat-lbl">{lbl}</span>
          </div>
        ))}
      </div>

      <section id="about" className={`about ${visible.about ? 'about-visible' : ''}`}>
        <h2 className="section-title">What is HOST?</h2>
        <p>
          HOST is an autonomous pump.fun developer agent. Every time developer fees are generated,
          the brain claims them and reinvests 100% back into <code>$HOST</code>. Simultaneously,
          supply is burned — a death spiral for sellers, an infinite loop for holders.
        </p>
        <p>No team wallet. No manual pumping. The brain just runs.</p>
        <div className="about-buttons">
          <a href={TWITTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Twitter</a>
          <button type="button" onClick={copyCa} className="btn-primary">{caCopied ? 'Copied!' : 'CA'}</button>
          <a href={DEX_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">DEX</a>
        </div>
      </section>

      <footer id="footer" className={`footer ${visible.footer ? 'footer-visible' : ''}`}>
        <span className="footer-logo">HOST</span>
        <p className="footer-sub">$HOST · The Main Brain · pump.fun</p>
        <div className="footer-links">
          <a href={TWITTER_URL} target="_blank" rel="noopener noreferrer">Twitter</a>
          <button type="button" onClick={copyCa} className="footer-link-btn">{caCopied ? 'Copied!' : 'CA'}</button>
          <a href={DEX_URL} target="_blank" rel="noopener noreferrer">DEX</a>
        </div>
        <p className="footer-fine">$HOST is a meme coin. Not financial advice. Do your own research.</p>
      </footer>
    </div>
  )
}
