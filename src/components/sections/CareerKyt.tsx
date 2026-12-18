import { useRef, useState, type KeyboardEvent } from 'react'
import { careerkyt, FLAG_ORDER } from '../../data/profile'
import { cx, devaIndex } from '../../lib/format'
import { BarList } from '../ui/BarList'
import { CountUp } from '../ui/CountUp'
import { BrowserFrame } from '../ui/BrowserFrame'
import { Button } from '../ui/Button'
import { DevaText } from '../ui/DevaText'
import { FlagMark } from '../ui/FlagMark'
import { Icon } from '../ui/Icon'
import { Mandala } from '../ui/Mandala'
import { Reveal } from '../ui/Reveal'
import { TagList } from '../ui/Tag'
import { TrendChart } from '../ui/TrendChart'
import s from './CareerKyt.module.css'

/** The screens, as tabs over one browser window. Arrow keys move between tabs. */
function ScreenTour() {
  const [index, setIndex] = useState(0)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const screens = careerkyt.screens
  const current = screens[index]

  /** Show a screen; from the tabs keep focus with the tab, from the arrows just bring the tab into view. */
  const go = (next: number, focus = true) => {
    const i = (next + screens.length) % screens.length
    setIndex(i)
    const tab = tabs.current[i]
    if (focus) tab?.focus()
    else tab?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight') go(index + 1)
    else if (e.key === 'ArrowLeft') go(index - 1)
    else if (e.key === 'Home') go(0)
    else if (e.key === 'End') go(screens.length - 1)
    else return
    e.preventDefault()
  }

  return (
    <div className={s.stage}>
      <Mandala variant="lotus" strokeWidth={0.6} className={s.stageMandala} />
      <div className={s.tabs} role="tablist" aria-label="CareerKyt screens">
        {screens.map((screen, i) => (
          <button
            key={screen.label}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`ck-tab-${i}`}
            aria-selected={i === index}
            aria-controls="ck-screen"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={onKey}
          >
            {screen.label}
          </button>
        ))}
      </div>

      <div className={s.screen} id="ck-screen" role="tabpanel" aria-labelledby={`ck-tab-${index}`}>
        <button type="button" className={cx(s.step, s.prev)} onClick={() => go(index - 1, false)}>
          <Icon name="arrowUp" size={18} />
          <span className="visually-hidden">Previous screen</span>
        </button>
        <BrowserFrame address={current.path} className={s.frame}>
          <img key={current.src} src={current.src} alt={current.alt} width={1280} height={800} decoding="async" />
        </BrowserFrame>
        <button type="button" className={cx(s.step, s.next)} onClick={() => go(index + 1, false)}>
          <Icon name="arrowUp" size={18} />
          <span className="visually-hidden">Next screen</span>
        </button>
      </div>
      <p className={s.caption}>
        <span className={s.count}>
          {index + 1} / {screens.length}
        </span>
        {current.alt}
      </p>
    </div>
  )
}

interface ShowcaseProps {
  /**
   * summary: the cover and the headline numbers, with a link to the case study (home page).
   * full: everything, on its own page at /careerkyt, where the name is the page's h1.
   */
  variant?: 'summary' | 'full'
}

/**
 * CareerKyt, told in full: what it is, a tour of the real screens, its live
 * traffic, what's inside and how it's built.
 */
export function CareerKytShowcase({ variant = 'full' }: ShowcaseProps) {
  const c = careerkyt
  const t = c.traffic
  const full = variant === 'full'
  const Name = full ? 'h1' : 'h3'
  const growth = t.headline.find((m) => m.label.includes('Google search'))?.note

  return (
    <article className={s.showcase} aria-labelledby="careerkyt-title">
      {/* ---------- Cover ---------- */}
      <div className={s.cover}>
        <Reveal className={s.coverText}>
          <p className={s.kicker}>
            <FlagMark />
            <span>Flagship expedition</span>
            <span className={s.dot} aria-hidden="true" />
            <span>{c.period}</span>
          </p>
          <Name id="careerkyt-title" className={s.name}>
            CareerKyt<span aria-hidden="true">.</span>
          </Name>
          <p className={s.tagline}>{c.tagline}</p>
          <p className={s.description}>
            <DevaText text={c.description} />
          </p>
          <p className={s.role}>
            <Icon name="spark" size={16} />
            {c.role}
          </p>
        </Reveal>

        {full ? (
          <Reveal className={s.coverAside} delay={100}>
            <ul className={s.promises} role="list" aria-label="CareerKyt's promises">
              {c.promises.map((promise) => (
                <li key={promise}>
                  <Icon name="check" size={15} />
                  {promise}
                </li>
              ))}
            </ul>
            <dl className={s.usage}>
              {c.usage.map((u) => (
                <div key={u.label}>
                  <dt>{u.label}</dt>
                  <dd>
                    <CountUp value={u.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className={s.usageNote}>Counted on the CareerKyt home page, December 2026.</p>
            <Button href={c.url} icon="arrowUpRight" className={s.visit}>
              Visit careerkyt.com
            </Button>
          </Reveal>
        ) : (
          // On the home page: the last 28 days in four numbers, and the way into the case study.
          <Reveal className={s.coverAside} delay={100}>
            <p className={s.asideHead}>
              <span>Last 28 days</span>
              <span>{t.period}</span>
            </p>
            <dl className={s.usage}>
              {t.headline.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>
                    <CountUp value={m.value} />
                  </dd>
                </div>
              ))}
            </dl>
            {growth && (
              <p className={s.usageNote}>Clicks from Google: {growth}. Google Analytics and Search Console.</p>
            )}
            <Button href="/careerkyt" icon="arrowRight" className={s.visit}>
              Read the case study
            </Button>
            <a className={s.visitLink} href={c.url} target="_blank" rel="noopener noreferrer">
              Visit careerkyt.com
              <Icon name="arrowUpRight" size={14} />
            </a>
          </Reveal>
        )}
      </div>

      {full && (
        <>
          {/* ---------- Tour ---------- */}
          <Reveal>
            <ScreenTour />
          </Reveal>

          {/* ---------- Traffic ---------- */}
          <section className={s.block} aria-labelledby="ck-traffic">
            <div className={s.blockHead}>
              <h2 id="ck-traffic" className={s.blockTitle}>
                Traffic, last 28 days
              </h2>
              <p className={s.blockMeta}>
                {t.period} ·{' '}
                <a href={t.sourceUrl} target="_blank" rel="noopener noreferrer">
                  {t.source}
                  <Icon name="arrowUpRight" size={13} />
                </a>
              </p>
            </div>

            <Reveal as="dl" className={s.kpis}>
              {t.headline.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd className={s.kpiValue}>
                    <CountUp value={m.value} />
                  </dd>
                  {m.note && <dd className={s.kpiNote}>{m.note}</dd>}
                </div>
              ))}
            </Reveal>

            <div className={s.trafficGrid}>
              <Reveal className={s.chartCard}>
                <p className={s.cardTitle}>Clicks from Google search, per day</p>
                <p className={s.cardMeta}>21 Oct – 15 Dec 2026 · Search Console · festival weeks shaded</p>
                <TrendChart
                  title="Clicks from Google search per day, 21 October to 15 December 2026"
                  values={t.googleDaily.values}
                  start={t.googleDaily.start}
                  unit="clicks"
                  spans={t.googleDaily.festivals}
                  splitAt={t.googleDaily.splitAt}
                />
              </Reveal>

              <Reveal as="dl" className={s.more} delay={100}>
                {t.more.map((m) => (
                  <div key={m.label}>
                    <dd className={s.moreValue}>
                      <CountUp value={m.value} />
                    </dd>
                    <dt>{m.label}</dt>
                    {m.note && <dd className={s.moreNote}>{m.note}</dd>}
                  </div>
                ))}
              </Reveal>
            </div>

            <div className={s.lists}>
              <Reveal>
                <BarList title="Visitors by country" items={t.countries} unit="visitors" />
              </Reveal>
              <Reveal delay={100}>
                <BarList title="Pages read, by section" items={t.sections} unit="pages read" />
              </Reveal>
            </div>
          </section>

          {/* ---------- What's inside ---------- */}
          <section className={s.block} aria-labelledby="ck-inside">
            <div className={s.blockHead}>
              <h2 id="ck-inside" className={s.blockTitle}>
                What’s inside
              </h2>
            </div>
            <ul className={s.features} role="list">
              {c.features.map((f, i) => (
                <Reveal
                  as="li"
                  key={f.title}
                  delay={(i % 4) * 60}
                  className={s.feature}
                  style={{ ['--tone' as string]: `var(--flag-${FLAG_ORDER[i % FLAG_ORDER.length]})` }}
                >
                  <span className={s.featureIndex} lang="ne">
                    {devaIndex(i + 1)}
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.detail}</p>
                </Reveal>
              ))}
            </ul>
          </section>

          {/* ---------- How it's built ---------- */}
          <section className={s.block} aria-labelledby="ck-built">
            <div className={s.blockHead}>
              <h2 id="ck-built" className={s.blockTitle}>
                How it’s built
              </h2>
            </div>
            <ol className={s.build} role="list">
              {c.engineering.map((e, i) => (
                <Reveal as="li" key={e.title} delay={(i % 2) * 80}>
                  <span className={s.buildIndex} lang="ne" aria-hidden="true">
                    {devaIndex(i + 1)}
                  </span>
                  <div>
                    <h3>{e.title}</h3>
                    <p>{e.detail}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <div className={s.stack}>
              <TagList items={c.stack} label="Built with" />
            </div>
          </section>
        </>
      )}
    </article>
  )
}
