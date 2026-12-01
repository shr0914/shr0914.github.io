import { useEffect, useRef } from 'react'
import { me } from './data.js'

// The hero name works like a Grad-CAM heatmap: a "heat" spot follows the
// pointer and colors the letters underneath it. The position is stored in
// CSS variables (--x, --y) so moving the pointer never re-renders React.
export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const setHeat = (x, y) => {
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
    }

    // Starting point: over the first letters of the name.
    const rect = el.getBoundingClientRect()
    setHeat(rect.width * 0.22, rect.height * 0.5)

    // One sweep across the name on page load (skipped for reduced motion).
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    if (!reduce) {
      const start = performance.now()
      const sweep = (now) => {
        const t = Math.min((now - start) / 1600, 1)
        const ease = 1 - Math.pow(1 - t, 3)
        setHeat(rect.width * (0.05 + 0.6 * ease), rect.height * (0.35 + 0.25 * Math.sin(t * Math.PI)))
        if (t < 1) frame = requestAnimationFrame(sweep)
      }
      frame = requestAnimationFrame(sweep)
    }

    const onMove = (e) => {
      cancelAnimationFrame(frame)
      const r = el.getBoundingClientRect()
      setHeat(e.clientX - r.left, e.clientY - r.top)
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <header className="hero" id="top">
      <div className="hero__name" ref={ref} aria-label={me.name}>
        <span className="hero__ink" aria-hidden="true">{me.name}</span>
        <span className="hero__heat" aria-hidden="true">{me.name}</span>
      </div>
      <div className="hero__text">
        <p className="hero__lead">
          I study AI and build interfaces. I train models, then turn them into things people can
          use in a browser.
        </p>
        <p className="hero__meta">
          Frontend developer in Kuching, finishing a Computer Science degree (AI major) at
          Swinburne Sarawak. Open to graduate and junior frontend roles.
        </p>
      </div>
    </header>
  )
}
