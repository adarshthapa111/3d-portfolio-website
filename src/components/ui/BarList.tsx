import { useRef, type CSSProperties } from 'react'
import { cx } from '../../lib/format'
import { useInView } from '../../lib/useInView'
import s from './BarList.module.css'

interface BarListProps {
  title: string
  items: Array<{ label: string; value: number }>
  /** e.g. "visitors" — read out with each value. */
  unit: string
  className?: string
}

/** Ranked horizontal bars: a name, a thin bar for size, and the number at its end. */
export function BarList({ title, items, unit, className }: BarListProps) {
  const max = Math.max(...items.map((item) => item.value))
  const ref = useRef<HTMLElement>(null)
  // The bars grow out from the left, one after another, the first time they are seen.
  const seen = useInView(ref, { once: true, rootMargin: '0px 0px -10% 0px' })
  return (
    <figure ref={ref} className={cx(s.list, className)} data-shown={seen ? '' : undefined}>
      <figcaption className={s.title}>{title}</figcaption>
      <ul role="list">
        {items.map((item, i) => (
          <li
            key={item.label}
            style={{ '--i': i } as CSSProperties}
            aria-label={`${item.label}: ${item.value.toLocaleString('en-US')} ${unit}`}
          >
            <span className={s.label} aria-hidden="true">
              {item.label}
            </span>
            <span className={s.track} aria-hidden="true">
              <span className={s.bar} style={{ ['--r' as string]: item.value / max }} />
              <span className={s.value}>{item.value.toLocaleString('en-US')}</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
