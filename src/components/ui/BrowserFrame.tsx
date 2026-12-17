import type { ReactNode } from 'react'
import { cx } from '../../lib/format'
import s from './BrowserFrame.module.css'

interface BrowserFrameProps {
  /** The address shown in the bar, without https://. */
  address: string
  children: ReactNode
  className?: string
}

/** A quiet browser window around a screenshot: three dots and an address bar. */
export function BrowserFrame({ address, children, className }: BrowserFrameProps) {
  return (
    <div className={cx(s.frame, className)}>
      <div className={s.chrome} aria-hidden="true">
        <span className={s.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.address}>
          <svg viewBox="0 0 12 12" width="10" height="10">
            <path d="M3.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5M2.5 5.5h7v5h-7z" />
          </svg>
          {address}
        </span>
      </div>
      <div className={s.view}>{children}</div>
    </div>
  )
}
