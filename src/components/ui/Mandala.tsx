import { useMemo, useRef, type CSSProperties } from 'react'
import { cx } from '../../lib/format'
import { useInView } from '../../lib/useInView'
import s from './Mandala.module.css'

/** One concentric ring of the mandala, drawn on a 200 × 200 canvas centred on 0,0. */
export type Ring =
  | { kind: 'circle'; r: number; fill?: boolean }
  | { kind: 'petals'; count: number; r1: number; r2: number; width: number; offset?: number; fill?: boolean }
  | { kind: 'dots'; count: number; r: number; size: number; offset?: number }
  | { kind: 'spikes'; count: number; r1: number; r2: number; offset?: number }

/** Layered lotus: the default, for frames and backdrops. */
const LOTUS: Ring[] = [
  { kind: 'circle', r: 5, fill: true },
  { kind: 'petals', count: 8, r1: 7, r2: 25, width: 10 },
  { kind: 'circle', r: 28 },
  { kind: 'dots', count: 16, r: 32, size: 1.6, offset: 0.5 },
  { kind: 'petals', count: 16, r1: 35, r2: 55, width: 8 },
  { kind: 'petals', count: 16, r1: 38, r2: 50, width: 5, offset: 0.5 },
  { kind: 'circle', r: 58 },
  { kind: 'spikes', count: 36, r1: 60, r2: 68 },
  { kind: 'circle', r: 70 },
  { kind: 'petals', count: 24, r1: 72, r2: 90, width: 7 },
  { kind: 'dots', count: 48, r: 94, size: 1.2 },
  { kind: 'circle', r: 97.5 },
]

/** A rising sun: rays and a ring of petals. */
const SUN: Ring[] = [
  { kind: 'circle', r: 30 },
  { kind: 'circle', r: 34 },
  { kind: 'petals', count: 12, r1: 37, r2: 56, width: 10 },
  { kind: 'dots', count: 24, r: 60, size: 1.5 },
  { kind: 'spikes', count: 48, r1: 64, r2: 76 },
  { kind: 'circle', r: 79 },
  { kind: 'petals', count: 36, r1: 82, r2: 97, width: 4.5 },
]

/** Bold and simple enough to read at 20px, for the logo and favicon. */
const MARK: Ring[] = [
  { kind: 'circle', r: 14, fill: true },
  { kind: 'petals', count: 8, r1: 22, r2: 82, width: 34 },
  { kind: 'circle', r: 92 },
]

export const MANDALAS = { lotus: LOTUS, sun: SUN, mark: MARK } as const

const TAU = Math.PI * 2

function petalPath(r1: number, r2: number, w: number) {
  const mid = -(r1 + r2) / 2
  return `M0 ${-r1}Q${w} ${mid} 0 ${-r2}Q${-w} ${mid} 0 ${-r1}Z`
}

function spikesPath(count: number, r1: number, r2: number, offset = 0) {
  const step = TAU / count
  let d = ''
  for (let i = 0; i <= count; i++) {
    const a = (i + offset) * step
    const b = (i + offset + 0.5) * step
    d += `${i === 0 ? 'M' : 'L'}${(Math.sin(a) * r1).toFixed(2)} ${(-Math.cos(a) * r1).toFixed(2)}`
    if (i < count) d += `L${(Math.sin(b) * r2).toFixed(2)} ${(-Math.cos(b) * r2).toFixed(2)}`
  }
  return d
}

function renderRing(ring: Ring, key: number) {
  switch (ring.kind) {
    case 'circle':
      return <circle key={key} r={ring.r} fill={ring.fill ? 'currentColor' : 'none'} />
    case 'petals': {
      const d = petalPath(ring.r1, ring.r2, ring.width)
      const step = 360 / ring.count
      return (
        <g key={key} fill={ring.fill ? 'currentColor' : 'none'}>
          {Array.from({ length: ring.count }, (_, i) => (
            <path key={i} d={d} transform={`rotate(${((i + (ring.offset ?? 0)) * step).toFixed(2)})`} />
          ))}
        </g>
      )
    }
    case 'dots': {
      const step = TAU / ring.count
      return (
        <g key={key} fill="currentColor" stroke="none">
          {Array.from({ length: ring.count }, (_, i) => {
            const a = (i + (ring.offset ?? 0)) * step
            return (
              <circle
                key={i}
                cx={(Math.sin(a) * ring.r).toFixed(2)}
                cy={(-Math.cos(a) * ring.r).toFixed(2)}
                r={ring.size}
              />
            )
          })}
        </g>
      )
    }
    case 'spikes':
      return <path key={key} d={spikesPath(ring.count, ring.r1, ring.r2, ring.offset)} />
  }
}

interface MandalaProps {
  /** A preset, or your own rings. */
  variant?: keyof typeof MANDALAS
  rings?: Ring[]
  /** Seconds per turn; 0 holds it still. It pauses whenever off screen. */
  spin?: number
  reverse?: boolean
  strokeWidth?: number
  className?: string
  style?: CSSProperties
}

/**
 * A mandala generated from concentric rings: lotus petals, dots and rays.
 * It draws in `currentColor`, so set `color` to tint it.
 */
export function Mandala({
  variant = 'lotus',
  rings,
  spin = 0,
  reverse,
  strokeWidth = 0.7,
  className,
  style,
}: MandalaProps) {
  const ref = useRef<SVGSVGElement>(null)
  const visible = useInView(ref, { rootMargin: '120px' })
  const art = useMemo(() => (rings ?? MANDALAS[variant]).map(renderRing), [rings, variant])

  return (
    <svg
      ref={ref}
      className={cx(s.mandala, spin > 0 && s.spin, reverse && s.reverse, className)}
      style={{ ...style, ['--spin' as string]: `${spin}s` }}
      data-paused={visible ? undefined : ''}
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round">
        {art}
      </g>
    </svg>
  )
}
