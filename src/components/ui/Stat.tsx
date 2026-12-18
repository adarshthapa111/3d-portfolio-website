import type { Stat as StatData } from '../../data/profile'
import { cx } from '../../lib/format'
import { CountUp } from './CountUp'
import s from './Stat.module.css'

interface StatGridProps {
  stats: StatData[]
  /** paper or night background */
  surface?: 'paper' | 'night'
  /** Fixed two-up grid for narrow spaces; otherwise as many columns as fit. */
  columns?: 2
  className?: string
}

/** A row of big numbers with small labels, divided by hairlines. */
export function StatGrid({ stats, surface = 'paper', columns, className }: StatGridProps) {
  return (
    <dl className={cx(s.grid, s[surface], columns === 2 && s.two, className)}>
      {stats.map((stat) => (
        <div key={stat.label} className={s.stat}>
          <dt className={s.label}>{stat.label}</dt>
          <dd className={s.value}>
            <CountUp value={stat.value} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
