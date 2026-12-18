import { hero, person } from '../../data/profile'
import { Button } from '../ui/Button'
import { FlagMark } from '../ui/FlagMark'
import { Icon } from '../ui/Icon'
import type { RidgeLayer } from '../ui/MountainRange'
import { Skyline, type SkylineMarker } from '../ui/Skyline'
import s from './Hero.module.css'

/**
 * The view from home, drawn in ink: the Dhaulagiri range on the far horizon,
 * Resunga above town, and the Tamghas side of the valley closest.
 */
const VIEW: RidgeLayer[] = [
  {
    seed: 21,
    base: 150,
    amplitude: 112,
    color: 'rgb(23 32 58 / 0.38)',
    roughness: 0.5,
    summits: [
      { x: 0.07, lift: 0.7, reach: 0.05 },
      { x: 0.19, lift: 0.95, reach: 0.06 },
      { x: 0.34, lift: 0.75, reach: 0.05 },
      { x: 0.47, lift: 0.85, reach: 0.05 },
      { x: 0.63, lift: 1.7, reach: 0.08 },
      { x: 0.76, lift: 1.05, reach: 0.06 },
      { x: 0.9, lift: 0.8, reach: 0.05 },
    ],
  },
  {
    seed: 5,
    base: 222,
    amplitude: 104,
    color: 'rgb(23 32 58 / 0.75)',
    roughness: 0.38,
    summits: [{ x: 0.27, lift: 1.7, reach: 0.17 }],
  },
  { seed: 17, base: 246, amplitude: 26, color: 'var(--ink)', roughness: 0.38, summits: [] },
]

const MARKERS: SkylineMarker[] = [
  { layer: 0, at: 'peak', label: 'Dhaulagiri', note: '8,167 m' },
  { layer: 1, at: 'peak', label: 'Resunga', note: '2,347 m', flags: true },
  { layer: 2, at: 0.47, label: 'Tamghas · home', note: '1,547 m', home: true },
]

export function Hero() {
  return (
    <header id="top" className={s.hero}>
      <div className={`container ${s.content}`}>
        <div className={s.top}>
          <p className={s.kicker}>
            <FlagMark />
            <span lang="ne">नमस्ते</span>
            <span className={s.sep} aria-hidden="true" />
            <span>{hero.kicker}</span>
          </p>
          <p className={s.deva} lang="ne">
            {person.nameDeva}
          </p>
        </div>

        <h1 className={s.name}>
          {/* Each word slides up from behind its own edge; see .mask in the CSS. */}
          <span className={s.mask}>
            <span className={s.word}>{person.firstName}</span>
          </span>{' '}
          <span className={s.photo} aria-hidden="true">
            <img src={person.avatar} alt="" width={360} height={360} fetchPriority="high" decoding="async" />
          </span>
          <span className={s.mask}>
            <em className={s.word}>{person.lastName}</em>
          </span>
        </h1>

        <div className={s.below}>
          <div className={s.lead}>
            <p className={s.intro}>
              <strong>{hero.role}</strong> {hero.intro}
            </p>
            <div className={s.actions}>
              <Button href="#work" icon="arrowDown">
                See my work
              </Button>
              <Button href={person.cv} variant="ghost" icon="download" download="Adarsh_Thapa_CV.pdf">
                Download CV
              </Button>
              <a className={s.iconLink} href={person.links.github} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={20} />
                <span className="visually-hidden">GitHub profile</span>
              </a>
              <a className={s.iconLink} href={person.links.linkedin} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" size={19} />
                <span className="visually-hidden">LinkedIn profile</span>
              </a>
            </div>
          </div>

          <dl className={s.facts}>
            {hero.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.href ? (
                    <a href={fact.href} target="_blank" rel="noopener noreferrer">
                      {fact.value}
                      <Icon name="arrowUpRight" size={15} />
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <Skyline className={s.view} layers={VIEW} markers={MARKERS} height={260} />
    </header>
  )
}
