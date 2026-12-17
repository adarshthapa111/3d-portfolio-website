import { cx } from '../../lib/format'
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
  return (
    <figure className={cx(s.list, className)}>
      <figcaption className={s.title}>{title}</figcaption>
      <ul role="list">
        {items.map((item) => (
          <li key={item.label} aria-label={`${item.label}: ${item.value.toLocaleString('en-US')} ${unit}`}>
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
