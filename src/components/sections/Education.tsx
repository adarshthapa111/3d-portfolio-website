import { education } from '../../data/profile'
import { devaIndex } from '../../lib/format'
import { PrayerFlags } from '../ui/PrayerFlags'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import s from './Education.module.css'

/** Spire of a stupa: gajur, parasol, the thirteen rings and the harmika. */
function Spire() {
  const rings = Array.from({ length: 13 }, (_, i) => i)
  return (
    <svg className={s.spire} viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <path className={s.gold} d="M60 2c4 6 6 9 6 13a6 6 0 0 1-12 0c0-4 2-7 6-13Z" />
      <path className={s.gold} d="M38 30q22-14 44 0Z" />
      <rect className={s.gold} x="57" y="18" width="6" height="10" />
      <path className={s.gold} d="M49 34h22l9 80H40Z" />
      {rings.map((i) => {
        const y = 38 + i * 6
        const half = 11 + i * 0.95
        return <line key={i} className={s.ringLine} x1={60 - half} x2={60 + half} y1={y} y2={y} />
      })}
      <rect className={s.harmika} x="30" y="114" width="60" height="30" rx="2" />
      <path className={s.harmikaTrim} d="M26 114h68M26 144h68" />
    </svg>
  )
}

export function Education() {
  return (
    <Section stopId="education" title={education.title} lead={education.lead}>
      <div className={s.stupa}>
        <div className={s.flags} aria-hidden="true">
          <PrayerFlags className={s.left} from={250} to={14} sag={30} count={10} flagWidth={40} flagHeight={50} />
          <PrayerFlags className={s.right} from={14} to={250} sag={30} count={10} flagWidth={40} flagHeight={50} />
        </div>

        <Spire />

        <ol className={s.tiers} role="list">
          {education.tiers.map((tier, i) => (
            <Reveal as="li" key={tier.school} delay={i * 90} className={s.tier}>
              <span className={s.num} lang="ne">
                {devaIndex(education.tiers.length - i)}
              </span>
              <h3 className={s.title}>{tier.title}</h3>
              <p className={s.school}>{tier.school}</p>
              <p className={s.note}>{tier.note}</p>
            </Reveal>
          ))}
        </ol>
        <div className={s.plinth} aria-hidden="true" />
      </div>
    </Section>
  )
}
