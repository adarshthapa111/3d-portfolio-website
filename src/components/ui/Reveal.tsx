import { useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { cx } from '../../lib/format'
import { useInView } from '../../lib/useInView'
import s from './Reveal.module.css'

interface RevealProps {
  children: ReactNode
  as?: ElementType
  /** Milliseconds to wait, for staggering siblings. */
  delay?: number
  className?: string
  style?: CSSProperties
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({ children, as: Tag = 'div', delay = 0, className, style }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const shown = useInView(ref, { once: true, rootMargin: '0px 0px -8% 0px' })
  return (
    <Tag
      ref={ref}
      className={cx(s.reveal, className)}
      data-shown={shown ? '' : undefined}
      style={{ ...style, ['--delay' as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
