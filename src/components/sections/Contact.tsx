import { getStop } from '../../data/journey'
import { contact, person } from '../../data/profile'
import { CopyButton } from '../ui/CopyButton'
import { Icon } from '../ui/Icon'
import { LocalTime } from '../ui/LocalTime'
import { Mandala } from '../ui/Mandala'
import { MountainRange, type RidgeLayer } from '../ui/MountainRange'
import { PrayerFlags } from '../ui/PrayerFlags'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/Section'
import s from './Contact.module.css'

/** The end of the journey for now: Kathmandu at night, the hills rising out of the page. */
const RIDGES: RidgeLayer[] = [
  { seed: 41, base: 250, amplitude: 230, color: '#cbc3b4', snow: '#fffdf8', snowDepth: 90, peaks: 2 },
  { seed: 13, base: 290, amplitude: 160, color: '#7f809d', snow: '#ebe8ef', snowDepth: 50, peaks: 2 },
  { seed: 27, base: 320, amplitude: 120, color: '#343b66', peaks: 2 },
  { seed: 6, base: 340, amplitude: 60, color: 'var(--night)', peaks: 1, roughness: 0.45 },
]

export function Contact() {
  const stop = getStop('contact')
  const githubHandle = person.links.github.replace(/^https:\/\//, '')
  const careerkyt = person.links.careerkyt.replace(/^https:\/\//, '')
  const linkedinHandle = person.links.linkedin.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')

  return (
    <section id={stop.id} className={s.contact} aria-labelledby="contact-title">
      <MountainRange className={s.range} layers={RIDGES} height={340} />

      <div className={s.night}>
        <div className={s.stars} aria-hidden="true" />
        <Mandala spin={220} strokeWidth={0.5} className={s.mandala} />
        <span className={s.watermark} lang="ne" aria-hidden="true">
          {stop.deva}
        </span>

        <div className={`container ${s.inner}`}>
          <SectionHeading
            stopId="contact"
            title={<span id="contact-title">{contact.title}</span>}
            lead={contact.lead}
            surface="night"
          />

          <div className={s.grid}>
            <Reveal className={s.write}>
              <p className={s.label}>Write to me</p>
              <a className={s.email} href={`mailto:${person.email}`}>
                {person.email.split('@')[0]}
                <wbr />@{person.email.split('@')[1]}
              </a>
              <div className={s.writeActions}>
                <a className={s.mailButton} href={`mailto:${person.email}`}>
                  <Icon name="mail" size={18} />
                  Send an email
                </a>
                <CopyButton text={person.email} label="Copy address" />
              </div>
            </Reveal>

            <Reveal as="ul" className={s.channels} delay={120}>
              <li>
                <Icon name="github" />
                <a href={person.links.github} target="_blank" rel="noopener noreferrer">
                  {githubHandle}
                </a>
              </li>
              <li>
                <Icon name="linkedin" />
                <a href={person.links.linkedin} target="_blank" rel="noopener noreferrer">
                  {linkedinHandle}
                </a>
              </li>
              <li>
                <Icon name="download" />
                <a href={person.cv} download="Adarsh_Thapa_CV.pdf">
                  My CV (PDF, 2 pages)
                </a>
              </li>
              <li>
                <Icon name="arrowUpRight" />
                <a href={person.links.careerkyt} target="_blank" rel="noopener noreferrer">
                  {careerkyt}
                </a>
              </li>
              <li>
                <Icon name="pin" />
                <span>{person.location}</span>
              </li>
              <li>
                <Icon name="clock" />
                <span>
                  <LocalTime timeZone={person.timeZone} /> in Kathmandu right now
                </span>
              </li>
            </Reveal>
          </div>
        </div>

        <PrayerFlags className={s.flags} count={21} from={10} to={10} sag={34} />
      </div>
    </section>
  )
}
