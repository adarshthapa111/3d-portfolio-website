import { FLAG_ORDER, work, type Campaign, type CaseStudy as CaseStudyData } from '../../data/profile'
import { devaIndex } from '../../lib/format'
import { Icon } from '../ui/Icon'
import { Khukuri } from '../ui/Khukuri'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { TagList } from '../ui/Tag'
import s from './Experience.module.css'

/** Pipeline step colours: the prayer-flag tones that show on a light card (white is left out). */
const STEP_TONES = FLAG_ORDER.filter((tone) => tone !== 'white')

/** A role told as a case study: how the product works, where it sends, and what I built in it. */
function CaseStudy({ study, org }: { study: CaseStudyData; org: string }) {
  return (
    <div className={s.study}>
      <h4 className={s.studyLabel}>How the product works</h4>
      <ol className={s.flow} role="list" aria-label={`How ${org}'s product works, step by step`}>
        {study.flow.map((step, i) => (
          <li key={step.title} style={{ ['--tone' as string]: `var(--flag-${STEP_TONES[i % STEP_TONES.length]})` }}>
            <span className={s.stepIndex} lang="ne" aria-hidden="true">
              {devaIndex(i + 1)}
            </span>
            <strong>{step.title}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>

      <p className={s.platforms}>
        <span className={s.platformsLabel}>Sends to</span>
        {study.platforms.map((p) => (
          <span key={p} className={s.platform}>
            {p}
          </span>
        ))}
        {study.platformsMore && <span className={s.platformsLabel}>{study.platformsMore}</span>}
      </p>

      <h4 className={s.studyLabel}>What I built</h4>
      <ul className={s.built} role="list">
        {study.built.map((b) => (
          <li key={b.title}>
            <strong>{b.title}</strong>
            <span>{b.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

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
          {(work.campaigns as Campaign[]).map((c, i) => (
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
                {c.caseStudy ? (
                  <CaseStudy study={c.caseStudy} org={c.org} />
                ) : (
                  c.highlights && (
                    <ul className={s.highlights}>
                      {c.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )
                )}
                {c.more && (
                  <p className={s.more}>
                    <a href={c.more.href}>
                      {c.more.label}
                      <Icon name="arrowRight" size={16} />
                    </a>
                  </p>
                )}
                <TagList items={c.stack} label={`Tech used at ${c.org}`} />
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}
