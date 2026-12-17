import { useEffect, useRef } from 'react'
import { JOURNEY, stops } from '../../data/journey'
import { useActiveSection } from '../../lib/useActiveSection'
import { Icon } from '../ui/Icon'
import s from './JourneyRail.module.css'

const IDS = stops.map((stop) => stop.id)

/**
 * Where you are on the journey from Tamghas to Kathmandu. Wide screens get a
 * rail of stops down the right edge; smaller ones a thin prayer-flag line
 * under the navigation. Progress is written straight to a CSS variable on
 * scroll, so scrolling never re-renders React.
 */
export function JourneyRail() {
  const rootRef = useRef<HTMLDivElement>(null)
  const active = useActiveSection(IDS)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let frame = 0

    const update = () => {
      frame = 0
      const tops = IDS.map((id) => document.getElementById(id)?.getBoundingClientRect().top ?? 0)
      // How far between stops the reading line (40% down the screen) has travelled.
      const line = window.innerHeight * 0.4
      let along = 0
      for (let i = 0; i < tops.length - 1; i++) {
        if (line >= tops[i]) along = i + Math.min(1, (line - tops[i]) / (tops[i + 1] - tops[i] || 1))
      }
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      root.style.setProperty('--rail', String(along / (IDS.length - 1)))
      root.style.setProperty('--page', String(scrollable > 0 ? window.scrollY / scrollable : 0))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <div ref={rootRef} className={s.root}>
      <div className={s.bar} aria-hidden="true">
        <span />
      </div>

      <nav className={s.rail} aria-label="Journey" data-hidden={active === 'top' ? '' : undefined}>
        <span className={s.end}>
          <Icon name="pin" size={13} />
          {JOURNEY.from}
        </span>
        <ol className={s.track}>
          {stops.map((stop) => (
            <li key={stop.id}>
              <a href={`#${stop.id}`} aria-current={active === stop.id ? 'step' : undefined}>
                <span className={s.label}>{stop.label}</span>
                <span className={s.dot} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
        <span className={s.end}>{JOURNEY.to}</span>
      </nav>
    </div>
  )
}
