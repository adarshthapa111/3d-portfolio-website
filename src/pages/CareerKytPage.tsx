import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { CareerKytShowcase } from '../components/sections/CareerKyt'
import { Contact } from '../components/sections/Contact'
import { Icon } from '../components/ui/Icon'
import s from './CareerKytPage.module.css'

/** /careerkyt: the full CareerKyt case study, on a page of its own. */
export function CareerKytPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar base="/" current="projects" />
      <main id="main">
        <div id="top" className={`container ${s.page}`}>
          <nav aria-label="Breadcrumb" className={s.crumbs}>
            <ol role="list">
              <li>
                <a href="/">Adarsh Thapa</a>
              </li>
              <li>
                <a href="/#projects">Projects</a>
              </li>
              <li aria-current="page">CareerKyt case study</li>
            </ol>
          </nav>

          <CareerKytShowcase variant="full" />

          <p className={s.back}>
            <a href="/#projects">
              <Icon name="arrowRight" size={17} className={s.backIcon} />
              All projects
            </a>
          </p>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  )
}
