import { useEffect, useState } from 'react'
import { stops } from '../../data/journey'
import { person } from '../../data/profile'
import { cx } from '../../lib/format'
import { useActiveSection } from '../../lib/useActiveSection'
import { Icon } from '../ui/Icon'
import { Mandala } from '../ui/Mandala'
import s from './Navbar.module.css'

const LINKS = stops.filter((stop) => stop.id !== 'top' && stop.id !== 'contact')
const IDS = stops.map((stop) => stop.id)

interface NavbarProps {
  /** Where the sections live: '' on the home page, '/' on other pages so links lead back home. */
  base?: string
  /** The section to mark as current on a page that has no sections of its own (e.g. 'projects'). */
  current?: string
}

export function Navbar({ base = '', current }: NavbarProps) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const scrolled = useActiveSection(IDS)
  const active = current ?? scrolled

  // A deeper shadow once the page has scrolled under the bar.
  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return
    const io = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting), {
      rootMargin: '-68px 0px 0px 0px',
      threshold: 0,
    })
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={cx(s.nav, (solid || open) && s.solid)}>
      <div className={cx('container', s.wrap)}>
        <div className={s.bar}>
          <a className={s.brand} href={base ? '/' : '#top'} onClick={() => setOpen(false)}>
            <Mandala variant="mark" strokeWidth={9} className={s.logo} />
            <span>{person.name}</span>
          </a>

          <nav aria-label="Sections" className={cx(s.menu, open && s.open)} id="site-menu">
            <ul role="list">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`${base}#${link.id}`}
                    aria-current={active === link.id ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className={s.cta} href="#contact" onClick={() => setOpen(false)}>
              Contact
            </a>
          </nav>

          <button
            type="button"
            className={s.toggle}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
            <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
