import { useMemo, useRef, type CSSProperties } from 'react'
import { FLAG_ORDER } from '../../data/profile'
import { cx } from '../../lib/format'
import { useInView } from '../../lib/useInView'
import { ridgeHeights, SEGMENTS, WIDTH, type RidgeLayer } from './MountainRange'
import s from './Skyline.module.css'

export interface SkylineMarker {
  /** Which layer (index into `layers`) the marker sits on. */
  layer: number
  /** 'peak' for that layer's highest point, or 0–1 across the width. */
  at: 'peak' | number
  label: string
  note?: string
  /** Tiny prayer flags strung from the marker, as on a hilltop shrine. */
  flags?: boolean
  /** Highlight the marker (crimson), e.g. for home. */
  home?: boolean
}

interface SkylineProps {
  /** Drawn back to front. `color` is the ink of the line. */
  layers: RidgeLayer[]
  markers?: SkylineMarker[]
  /** Canvas height (width is 1440). The drawing stretches to its box. */
  height?: number
  className?: string
}

/** How far (px) the nearest ridge rises ahead of the farthest as the page scrolls. */
const PARALLAX = 48

/**
 * A skyline drawn as a single ink line per ridge, like a sketch of the view
 * from a particular place, with labelled points on it. Each ridge is filled
 * with the page colour, so nearer hills hide the ranges behind them.
 *
 * On load the ridges draw themselves left to right, farthest first, and then the
 * points drop in. While scrolling, nearer ridges move a little faster than far ones.
 */
export function Skyline({ layers, markers = [], height = 220, className }: SkylineProps) {
  const ref = useRef<HTMLDivElement>(null)
  // The little flags only flutter while the skyline is on screen.
  const onScreen = useInView(ref)
  const depth = (layer: number) => (layers.length > 1 ? -(layer / (layers.length - 1)) * PARALLAX : 0)

  const ridges = useMemo(
    () =>
      layers.map((layer) => {
        const ys = ridgeHeights(layer).map((v) => layer.base - v * layer.amplitude)
        const pts = ys.map((y, i) => `${((i / SEGMENTS) * WIDTH).toFixed(1)} ${y.toFixed(1)}`)
        return {
          ys,
          line: `M${pts.join('L')}`,
          area: `M0 ${height}L${pts.join('L')}L${WIDTH} ${height}Z`,
        }
      }),
    [layers, height],
  )

  const placed = markers.map((m) => {
    const ys = ridges[m.layer].ys
    let i: number
    if (m.at === 'peak') {
      i = ys.indexOf(Math.min(...ys))
    } else {
      i = Math.round(m.at * SEGMENTS)
    }
    return { ...m, x: (i / SEGMENTS) * 100, y: (ys[i] / height) * 100 }
  })

  return (
    <div ref={ref} className={cx(s.skyline, className)} data-paused={onScreen ? undefined : ''} aria-hidden="true">
      {/* One drawing per ridge, back to front, so each can be drawn in and moved on its own. */}
      {layers.map((layer, i) => (
        <svg
          key={i}
          className={s.layer}
          viewBox={`0 0 ${WIDTH} ${height}`}
          preserveAspectRatio="none"
          focusable="false"
          style={{ '--i': i, '--depth': depth(i) } as CSSProperties}
        >
          <path d={ridges[i].area} className={s.area} />
          <path d={ridges[i].line} className={s.line} style={{ stroke: layer.color }} />
        </svg>
      ))}

      {placed.map((m) => (
        <span
          key={m.label}
          className={cx(s.marker, m.home && s.home)}
          style={{ left: `${m.x}%`, top: `${m.y}%`, '--i': m.layer, '--depth': depth(m.layer) } as CSSProperties}
        >
          {m.home && <span className={s.ping} />}
          {m.flags && (
            <svg className={s.flags} viewBox="0 0 64 26" focusable="false">
              <path d="M0 1Q32 16 64 8" />
              {FLAG_ORDER.map((tone, k) => {
                const t = (k + 0.6) / 5.4
                const x = t * 64
                const y = (1 - t) * (1 - t) * 1 + 2 * (1 - t) * t * 16 + t * t * 8
                return <rect key={tone} className={s[tone]} x={x - 3.5} y={y} width={7} height={9} />
              })}
            </svg>
          )}
          <span className={s.label}>
            {m.label}
            {m.note && <small>{m.note}</small>}
          </span>
        </span>
      ))}
    </div>
  )
}
