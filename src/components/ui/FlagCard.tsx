import type { CSSProperties, ReactNode } from 'react'
import type { FlagTone } from '../../data/profile'
import { cx } from '../../lib/format'
import s from './FlagCard.module.css'

interface FlagLineProps {
  children: ReactNode
  /** Smallest card width before the line wraps onto a new row. */
  minWidth?: number
  /** Name for the list. Give one when the line can scroll sideways: it also makes the line focusable, for keyboards. */
  label?: string
  className?: string
}

/**
 * A line of hanging cards. Each card draws its own stretch of rope, reaching
 * into the gaps, so every row reads as one continuous string of flags.
 */
export function FlagLine({ children, minWidth = 300, label, className }: FlagLineProps) {
  return (
    <ul
      className={cx(s.line, className)}
      role="list"
      aria-label={label}
      tabIndex={label ? 0 : undefined}
      style={{ ['--min' as string]: `${minWidth}px` } as CSSProperties}
    >
      {children}
    </ul>
  )
}

interface FlagCardProps {
  tone: FlagTone
  /** strip: paper card with a coloured band · solid: the whole card is the flag */
  variant?: 'strip' | 'solid'
  children: ReactNode
  className?: string
}

/** A card pegged to the rope, in one of the five lungta colours. It swings a little when you hover it. */
export function FlagCard({ tone, variant = 'strip', children, className }: FlagCardProps) {
  return (
    <li className={s.hang}>
      <span className={s.peg} aria-hidden="true" />
      <article className={cx(s.card, s[variant], s[tone], className)}>{children}</article>
    </li>
  )
}
