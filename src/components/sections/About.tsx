import { about, home } from '../../data/profile'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { StatGrid } from '../ui/Stat'
import s from './About.module.css'

export function About() {
  return (
    <Section stopId="about" title={about.title}>
      <div className={s.grid}>
        <Reveal>
          <article className={s.home} aria-labelledby="home-title">
            {/* A postcard from home: the temple on Resunga, the hill above Tamghas. */}
            <figure className={s.art}>
              <img
                src={home.photo.src}
                srcSet={home.photo.srcSet}
                sizes="(max-width: 860px) 92vw, 520px"
                alt={home.photo.alt}
                width={1200}
                height={1200}
                loading="lazy"
                decoding="async"
              />
              <figcaption className={s.caption}>{home.photo.caption}</figcaption>
            </figure>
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
