import type { CSSProperties } from 'react'

/**
 * Handle, bolster and the blade: the spine runs straight from the grip, then
 * bends down to a dropped point over a wide belly, with the cho notch by the
 * grip. Drawn on 120 × 48.
 */
const BLADE =
  'M34 9C50 7 70 5.5 86 11C100 16 110 25 117 37C106 41 92 40 82 33C70 24 52 19.6 41 19.2L39.4 22L37.8 19.2L34 19.2Z'
const HANDLE = 'M5 10.6Q1 14.2 5 17.8L30 18.6L30 9.4Z'
const BOLSTER = { x: 30, y: 7.6, width: 4.2, height: 13, rx: 1.2 }

function Blade() {
  return (
    <>
      <path d={HANDLE} />
      <rect {...BOLSTER} />
      <path d={BLADE} />
    </>
  )
}

interface KhukuriProps {
  /** One blade, or two crossed like the Gorkhali emblem. */
  crossed?: boolean
  className?: string
  style?: CSSProperties
  title?: string
}

/** The khukuri, blade of the Gorkhali. Filled with `currentColor`. */
export function Khukuri({ crossed, className, style, title }: KhukuriProps) {
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true }
  if (!crossed) {
    return (
      <svg className={className} style={style} viewBox="0 0 120 48" fill="currentColor" focusable="false" {...a11y}>
        <Blade />
      </svg>
    )
  }
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" fill="currentColor" focusable="false" {...a11y}>
      <g transform="translate(60 60) rotate(-40) translate(-61 -22)">
        <Blade />
      </g>
      <g transform="translate(60 60) scale(-1 1) rotate(-40) translate(-61 -22)">
        <Blade />
      </g>
    </svg>
  )
}
