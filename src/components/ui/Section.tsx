import type { ReactNode } from 'react'
import { getStop, stopIndex } from '../../data/journey'
import { cx, devaIndex } from '../../lib/format'
import { DevaText } from './DevaText'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import s from './Section.module.css'

interface SectionHeadingProps {
  /** The section's id in src/data/journey.ts. */
  stopId: string
  title: ReactNode
  lead?: string
  surface?: 'paper' | 'night'
}

/**
 * The marker that opens every section: its number in Devanagari, the Nepali
 * word for it, and where this part of the journey happens.
 */
export function SectionHeading({ stopId, title, lead, surface = 'paper' }: SectionHeadingProps) {
  const stop = getStop(stopId)
  return (
    <div className={cx(s.heading, surface === 'night' && s.onNight)}>
      <Reveal className={s.meta}>
        <span className={s.index} lang="ne">
          {devaIndex(stopIndex(stopId))}
        </span>
        <span className={s.rule} aria-hidden="true" />
        <span className={s.word}>
          <span lang="ne">{stop.deva}</span>
          <span className={s.latin}>{stop.devaLatin}</span>
        </span>
        {stop.where && (
          <span className={s.where}>
            <Icon name="pin" size={14} />
            {stop.where}
          </span>
        )}
      </Reveal>
      <Reveal as="h2" className={s.title} delay={80}>
        {title}
      </Reveal>
      {lead && (
        <Reveal as="p" className={s.lead} delay={160}>
          <DevaText text={lead} />
        </Reveal>
      )}
    </div>
  )
}

interface SectionProps {
  /** The section's id in src/data/journey.ts. */
  stopId: string
  title: ReactNode
  lead?: string
  surface?: 'paper' | 'paper-2' | 'night'
  children: ReactNode
  className?: string
  /** Rendered behind the content, full-bleed (for art). */
  backdrop?: ReactNode
}

/** A full-width stop on the journey, with its heading and a large Nepali watermark. */
export function Section({ stopId, title, lead, surface = 'paper', children, className, backdrop }: SectionProps) {
  const stop = getStop(stopId)
  return (
    <section id={stop.id} className={cx(s.section, s[surface], className)} aria-labelledby={`${stop.id}-title`}>
      <span className={s.watermark} lang="ne" aria-hidden="true">
        {stop.deva}
      </span>
      {backdrop}
      <div className={cx('container', s.inner)}>
        <SectionHeading
          stopId={stopId}
          title={<span id={`${stop.id}-title`}>{title}</span>}
          lead={lead}
          surface={surface === 'night' ? 'night' : 'paper'}
        />
        {children}
      </div>
    </section>
  )
}
