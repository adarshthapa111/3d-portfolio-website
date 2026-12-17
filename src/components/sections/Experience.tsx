import { work } from '../../data/profile'
import { Icon } from '../ui/Icon'
import { Khukuri } from '../ui/Khukuri'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { TagList } from '../ui/Tag'
import s from './Experience.module.css'

/**
 * The campaign route: each role is a stop on a march, marked with a
 * double-pennant flag on the trail, under a pair of crossed khukuris.
 */
export function Experience() {
  return (
    <Section stopId="work" title={work.title} lead={work.lead} surface="paper-2">
      <div className={s.route}>
        <Reveal className={s.emblem}>
          <Khukuri crossed title="Crossed khukuris" />
        </Reveal>

        <ol className={s.list} role="list">
          {work.campaigns.map((c, i) => (
            <Reveal as="li" key={c.org} className={s.campaign}>
              <svg className={s.pennant} viewBox="0 0 26 40" aria-hidden="true" focusable="false">
                <rect className={s.pole} x="0" y="0" width="2.5" height="40" rx="1" />
                <path className={s.flag} d="M3.6 1.6 23.4 14H11.2l12.2 13.4H3.6Z" />
              </svg>
              <div className={s.when}>
                <span className={s.count}>Campaign {String(i + 1).padStart(2, '0')}</span>
                <span className={s.period}>{c.period}</span>
                <span className={s.place}>{c.place}</span>
              </div>

              <article className={s.card}>
                <p className={s.org}>
                  {c.orgHref ? (
                    <a href={c.orgHref} target="_blank" rel="noopener noreferrer">
                      {c.org}
                      <Icon name="arrowUpRight" size={15} />
                    </a>
                  ) : (
                    c.org
                  )}
                </p>
                <h3 className={s.role}>{c.role}</h3>
                <p className={s.summary}>{c.summary}</p>
                <ul className={s.highlights}>
                  {c.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <TagList items={c.stack} label={`Tech used at ${c.org}`} />
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}
