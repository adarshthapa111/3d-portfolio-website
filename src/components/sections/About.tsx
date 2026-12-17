import { about, home } from '../../data/profile'
import { Icon } from '../ui/Icon'
import { MountainRange, type RidgeLayer } from '../ui/MountainRange'
import { PrayerFlags } from '../ui/PrayerFlags'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { StatGrid } from '../ui/Stat'
import s from './About.module.css'

/** A postcard from home: green Gulmi hills by day, the snow range behind them. */
const GULMI: RidgeLayer[] = [
  { seed: 3, base: 92, amplitude: 52, color: '#a9b6cc', snow: '#fbfcff', snowDepth: 34, peaks: 4, roughness: 0.62 },
  { seed: 14, base: 138, amplitude: 70, color: '#6f8f76', peaks: 1, roughness: 0.42, tilt: -0.3 },
  { seed: 9, base: 168, amplitude: 52, color: '#3f6450', peaks: 0, roughness: 0.4 },
  { seed: 31, base: 196, amplitude: 22, color: 'var(--paper)', peaks: 0, roughness: 0.38 },
]

export function About() {
  return (
    <Section stopId="about" title={about.title}>
      <div className={s.grid}>
        <Reveal>
          <article className={s.home} aria-labelledby="home-title">
            <div className={s.art}>
              <PrayerFlags className={s.flags} count={9} from={6} to={30} sag={20} flagWidth={40} flagHeight={48} />
              <MountainRange className={s.range} layers={GULMI} height={200} />
            </div>
            <div className={s.homeBody}>
              <p className={s.homeLabel}>
                <Icon name="pin" size={14} />
                Where I’m from
              </p>
              <h3 id="home-title" className={s.homeTitle}>
                {home.title}
              </h3>
              <p className={s.homeDeva} lang="ne">
                {home.deva}
              </p>
              <dl className={s.homeFacts}>
                {home.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </Reveal>

        <div className={s.text}>
          {about.paragraphs.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 80} className={i === 0 ? s.first : undefined}>
              {p}
            </Reveal>
          ))}

          <Reveal as="dl" className={s.facts} delay={160}>
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <Reveal delay={120}>
        <StatGrid stats={about.stats} className={s.stats} />
      </Reveal>
    </Section>
  )
}
