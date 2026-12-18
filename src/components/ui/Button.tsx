import type { ReactNode } from 'react'
import { cx } from '../../lib/format'
import { Icon, type IconName } from './Icon'
import s from './Button.module.css'

interface ButtonProps {
  href: string
  children: ReactNode
  /** primary: crimson · ghost: outlined, for paper · light: paper fill, for dark · outline-light: outlined, for dark */
  variant?: 'primary' | 'ghost' | 'light' | 'outline-light'
  icon?: IconName
  className?: string
  /** Save the linked file instead of opening it; the value is the file name. */
  download?: string
}

/** Every call to action on the site is a link, so this is always an <a>. External links open in a new tab. */
export function Button({ href, children, variant = 'primary', icon, className, download }: ButtonProps) {
  const external = /^https?:\/\//.test(href)
  return (
    <a
      className={cx(s.button, s[variant], className)}
      href={href}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
      {icon && <Icon name={icon} size={17} className={s.icon} />}
    </a>
  )
}
