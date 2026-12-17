import type { ReactNode } from 'react'
import { cx } from '../../lib/format'
import s from './Tag.module.css'

interface TagProps {
  children: ReactNode
  /** default: on paper · onTone: on a coloured flag card · dark: on night */
  surface?: 'default' | 'onTone' | 'dark'
}

/** A small pennant with a swallowtail end, for tech stacks and skills. */
export function Tag({ children, surface = 'default' }: TagProps) {
  return <span className={cx(s.tag, s[surface])}>{children}</span>
}

interface TagListProps {
  items: string[]
  surface?: TagProps['surface']
  label?: string
}

export function TagList({ items, surface, label }: TagListProps) {
  return (
    <ul className={s.list} role="list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Tag surface={surface}>{item}</Tag>
        </li>
      ))}
    </ul>
  )
}
