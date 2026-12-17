import { FLAG_ORDER } from '../../data/profile'
import { cx } from '../../lib/format'
import s from './FlagMark.module.css'

/** Five tiny squares in lungta order: the site's signature mark, used beside labels. */
export function FlagMark({ className }: { className?: string }) {
  return (
    <span className={cx(s.mark, className)} aria-hidden="true">
      {FLAG_ORDER.map((tone) => (
        <span key={tone} className={s[tone]} />
      ))}
    </span>
  )
}
