import { useRef } from 'react'
import { cx } from '../../lib/format'
import { useInView } from '../../lib/useInView'
import { FLAG_ORDER } from '../../data/profile'
import s from './PrayerFlags.module.css'

interface PrayerFlagsProps {
  /** How many flags hang on the line. Colours always cycle blue, white, red, green, yellow. */
  count?: number
  /** Where the line is tied on the left and right, in canvas units (canvas is `width` wide). */
  from?: number
  to?: number
  /** How far the middle of the line droops. */
  sag?: number
  width?: number
  flagWidth?: number
  flagHeight?: number
  /** Leave the line still (for small or repeated uses). */
  still?: boolean
  className?: string
}

/**
 * A string of lungta, the five-colour prayer flags. The line hangs as a curve
 * between its two ties, each flag follows the line's angle, and they all sway
 * in the wind (paused while off screen).
 */
export function PrayerFlags({
  count = 15,
  from = 12,
  to = 12,
  sag = 40,
  width = 1000,
  flagWidth = 44,
  flagHeight = 54,
  still,
  className,
}: PrayerFlagsProps) {
  const ref = useRef<SVGSVGElement>(null)
  const visible = useInView(ref, { rootMargin: '80px' })

  // Quadratic curve from (0, from) to (width, to), drooping `sag` in the middle.
  const cx0 = width / 2
  const cy0 = (from + to) / 2 + sag * 2
  const point = (t: number) => {
    const u = 1 - t
    return {
      x: 2 * u * t * cx0 + t * t * width,
      y: u * u * from + 2 * u * t * cy0 + t * t * to,
      angle:
        (Math.atan2(2 * u * (cy0 - from) + 2 * t * (to - cy0), 2 * u * cx0 + 2 * t * (width - cx0)) * 180) / Math.PI,
    }
  }
  const height = Math.max(from, to, (from + to) / 2 + sag) + flagHeight + 12

  return (
    <svg
      ref={ref}
      className={cx(s.flags, className)}
      data-paused={visible && !still ? undefined : ''}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
    >
      <path className={s.line} d={`M0 ${from}Q${cx0} ${cy0} ${width} ${to}`} />
      {Array.from({ length: count }, (_, i) => {
        const { x, y, angle } = point((i + 0.5) / count)
        const tone = FLAG_ORDER[i % FLAG_ORDER.length]
        const w = flagWidth
        const h = flagHeight
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(2)})`}>
            <g className={cx(s.flag, s[tone])} style={{ animationDelay: `${(-i * 0.43).toFixed(2)}s` }}>
              <rect x={-w / 2} y={0} width={w} height={h} rx={1} />
              {/* The wind horse medallion and lines of printed prayer. */}
              <circle className={s.print} cx={0} cy={h * 0.36} r={w * 0.17} />
              <rect className={s.ink} x={-w * 0.32} y={h * 0.64} width={w * 0.64} height={1.6} />
              <rect className={s.ink} x={-w * 0.32} y={h * 0.74} width={w * 0.5} height={1.6} />
              <rect className={s.ink} x={-w * 0.32} y={h * 0.84} width={w * 0.58} height={1.6} />
            </g>
          </g>
        )
      })}
    </svg>
  )
}
