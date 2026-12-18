import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useInView } from '../../lib/useInView'
import { cx } from '../../lib/format'
import s from './TrendChart.module.css'

interface Span {
  from: number
  to: number
  label: string
}

interface TrendChartProps {
  /** What is plotted; also the table's caption and the chart's accessible name. */
  title: string
  /** One value per day, oldest first. */
  values: number[]
  /** ISO date (YYYY-MM-DD) of values[0]. */
  start: string
  /** What one unit is, e.g. "clicks". */
  unit: string
  /** Day ranges to shade (by index), e.g. holidays. */
  spans?: Span[]
  /** Index where a second period begins: draws a divider and totals each side. */
  splitAt?: number
  className?: string
}

const M = { top: 34, right: 14, bottom: 30, left: 40 }
const STEPS = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000]

function day(start: string, i: number, weekday = false) {
  const [y, m, d] = start.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + i)).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    ...(weekday ? { weekday: 'short' } : {}),
    timeZone: 'UTC',
  })
}

const fmt = (n: number) => n.toLocaleString('en-US')

/**
 * One series over time: a 2px line over a light wash, hairline grid, the best
 * day labelled, and a crosshair readout on hover or with the arrow keys. Drawn
 * at its real pixel width so text never scales.
 */
export function TrendChart({ title, values, start, unit, spans = [], splitAt, className }: TrendChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(720)
  const [active, setActive] = useState<number | null>(null)
  // The line draws itself the first time the chart scrolls into view.
  const seen = useInView(wrapRef, { once: true, rootMargin: '0px 0px -15% 0px' })

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Narrow screens: a shorter plot, fewer dates, and the period totals moved above it.
  const narrow = width < 520
  const HEIGHT = narrow ? 220 : 260
  const n = values.length
  const max = Math.max(...values)
  const best = values.indexOf(max)
  const step = STEPS.find((st) => Math.ceil(max / st) <= 4) ?? STEPS[STEPS.length - 1]
  const top = Math.ceil(max / step) * step
  const ticks = Array.from({ length: top / step + 1 }, (_, k) => k * step)

  const plotW = width - M.left - M.right
  const plotH = HEIGHT - M.top - M.bottom
  const x = (i: number) => M.left + (i / (n - 1)) * plotW
  const y = (v: number) => M.top + (1 - v / top) * plotH
  const base = y(0)

  const line = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')
  const area = `${line}L${x(n - 1).toFixed(1)} ${base}L${x(0).toFixed(1)} ${base}Z`
  const xTicks = (narrow ? [0, Math.round((n - 1) / 2), n - 1] : [0, 14, 28, 42, n - 1]).filter((i) => i < n)
  const half = (i: number) => Math.min(Math.max(i, 0), n - 1)

  const totals =
    splitAt !== undefined
      ? [values.slice(0, splitAt).reduce((a, b) => a + b, 0), values.slice(splitAt).reduce((a, b) => a + b, 0)]
      : null

  const pick = (e: PointerEvent<SVGRectElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    setActive(half(Math.round(((e.clientX - box.left) / box.width) * (n - 1))))
  }

  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    setActive((cur) => {
      const from = cur ?? n - 1
      if (e.key === 'Home') return 0
      if (e.key === 'End') return n - 1
      return half(from + (e.key === 'ArrowLeft' ? -1 : 1))
    })
  }

  const readout = active !== null ? `${fmt(values[active])} ${unit} on ${day(start, active, true)}` : ''
  const tipLeft = active !== null ? Math.min(Math.max(x(active), 70), width - 70) : 0

  return (
    <div className={cx(s.chart, className)} data-shown={seen ? '' : undefined}>
      {totals && narrow && (
        <p className={s.key}>
          <span>
            28 days before <strong>{fmt(totals[0])}</strong>
          </span>
          <span>
            Last 28 days <strong>{fmt(totals[1])}</strong>
          </span>
        </p>
      )}
      <div ref={wrapRef} className={s.plot}>
        <svg
          width={width}
          height={HEIGHT}
          viewBox={`0 0 ${width} ${HEIGHT}`}
          role="img"
          aria-label={`${title}. From ${fmt(values[0])} on ${day(start, 0)} to ${fmt(values[n - 1])} on ${day(start, n - 1)}; best day ${fmt(max)} on ${day(start, best)}. Use the arrow keys to read each day.`}
          tabIndex={0}
          onKeyDown={onKey}
          onBlur={() => setActive(null)}
        >
          {spans.map((span) => (
            <g key={span.label}>
              <rect
                className={s.span}
                x={x(Math.max(span.from - 0.5, 0))}
                y={M.top}
                width={x(Math.min(span.to + 0.5, n - 1)) - x(Math.max(span.from - 0.5, 0))}
                height={plotH}
              />
              <text
                className={s.spanLabel}
                x={(x(Math.max(span.from - 0.5, 0)) + x(Math.min(span.to + 0.5, n - 1))) / 2}
                y={M.top + 15}
              >
                {span.label}
              </text>
            </g>
          ))}

          {ticks.map((t) => (
            <g key={t}>
              <line className={s.grid} x1={M.left} x2={width - M.right} y1={y(t)} y2={y(t)} />
              <text className={s.yTick} x={M.left - 8} y={y(t) + 4}>
                {fmt(t)}
              </text>
            </g>
          ))}

          {xTicks.map((i) => (
            <text
              key={i}
              className={s.xTick}
              x={x(i)}
              y={HEIGHT - 8}
              textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}
            >
              {day(start, i)}
            </text>
          ))}

          <path className={s.area} d={area} />

          {totals && splitAt !== undefined && (
            <g>
              <line
                className={s.divider}
                x1={x(splitAt - 0.5)}
                x2={x(splitAt - 0.5)}
                y1={narrow ? M.top : M.top - 18}
                y2={base}
              />
              {!narrow && (
                <>
                  <text className={s.note} x={x(splitAt - 0.5) - 8} y={M.top - 8} textAnchor="end">
                    28 days before · {fmt(totals[0])}
                  </text>
                  <text className={cx(s.note, s.strong)} x={x(splitAt - 0.5) + 8} y={M.top - 8}>
                    Last 28 days · {fmt(totals[1])}
                  </text>
                </>
              )}
            </g>
          )}

          <path className={s.line} d={line} pathLength={1} />

          <g className={s.best}>
            <circle className={s.dot} cx={x(best)} cy={y(max)} r={4.5} />
            <text className={s.bestLabel} x={x(best) - 9} y={y(max) - 2} textAnchor="end">
              Best day · {fmt(max)}
            </text>
          </g>

          {active !== null && (
            <g className={s.cursor} aria-hidden="true">
              <line x1={x(active)} x2={x(active)} y1={M.top} y2={base} />
              <circle className={s.dot} cx={x(active)} cy={y(values[active])} r={4.5} />
            </g>
          )}

          <rect
            className={s.hit}
            x={M.left}
            y={0}
            width={plotW}
            height={HEIGHT}
            onPointerMove={pick}
            onPointerDown={pick}
            onPointerLeave={() => setActive(null)}
          />
        </svg>

        {active !== null && (
          <div className={s.tip} style={{ left: tipLeft, top: y(values[active]) }} aria-hidden="true">
            <strong>
              {fmt(values[active])} {unit}
            </strong>
            <span>{day(start, active, true)}</span>
          </div>
        )}
        <span className="visually-hidden" aria-live="polite">
          {readout}
        </span>
      </div>

      <details className={s.table}>
        <summary>See every day as a table</summary>
        <div className={s.tableScroll}>
          <table>
            <caption className="visually-hidden">{title}</caption>
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">{unit[0].toUpperCase() + unit.slice(1)}</th>
              </tr>
            </thead>
            <tbody>
              {values.map((v, i) => (
                <tr key={i}>
                  <th scope="row">{day(start, i, true)}</th>
                  <td>{fmt(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  )
}
