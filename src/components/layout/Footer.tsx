import { person } from '../../data/profile'
import { FlagMark } from '../ui/FlagMark'
import { Icon } from '../ui/Icon'
import s from './Footer.module.css'

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`container ${s.row}`}>
        <p className={s.made}>
          <FlagMark />
          <span>
            © {new Date().getFullYear()} {person.name}. Built by hand in Kathmandu.
          </span>
        </p>
        <a className={s.top} href="#top">
          Back to top <Icon name="arrowUp" size={16} />
        </a>
      </div>
    </footer>
  )
}
