import { FLAG_ORDER, projects, type Project } from '../../data/profile'
import { FlagCard, FlagLine } from '../ui/FlagCard'
import { Icon } from '../ui/Icon'
import { Mandala } from '../ui/Mandala'
import { Section } from '../ui/Section'
import { TagList } from '../ui/Tag'
import { CareerKytShowcase } from './CareerKyt'
import s from './Projects.module.css'

/** A live-site button when it's hosted, then source and other links. */
function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className={s.links}>
      {project.live && (
        <a className={s.live} href={project.live} target="_blank" rel="noopener noreferrer">
          <span className={s.pulse} aria-hidden="true" />
          Live site
          <Icon name="arrowUpRight" size={15} />
        </a>
      )}
      {project.links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label}
          <Icon name="arrowUpRight" size={15} />
        </a>
      ))}
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const tone = FLAG_ORDER[index % FLAG_ORDER.length]
  return (
    <FlagCard tone={tone}>
      <div className={s.media} data-tone={tone}>
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? ''}
            width={1000}
            height={625}
            loading="lazy"
            decoding="async"
          />
        ) : (
          // No screenshot: a mandala drawn in the flag's colour stands in.
          <div className={s.art} aria-hidden="true">
            <Mandala strokeWidth={0.9} className={s.artMandala} />
            <span className={s.wordmark}>{project.name}</span>
          </div>
        )}
      </div>
      <div className={s.body}>
        <p className={s.meta}>
          <span>{project.year}</span>
          <span>{project.tagline}</span>
        </p>
        <h3 className={s.name}>{project.name}</h3>
        <p className={s.description}>{project.description}</p>
        <TagList items={project.stack} label="Built with" />
        <ProjectLinks project={project} />
      </div>
    </FlagCard>
  )
}

export function Projects() {
  const main = projects.list.filter((p) => !p.early)
  const early = projects.list.filter((p) => p.early)
  return (
    <Section stopId="projects" title={projects.title} lead={projects.lead} surface="paper-2">
      <CareerKytShowcase variant="summary" />

      <h3 className={s.subhead}>More expeditions</h3>
      <FlagLine minWidth={310}>
        {main.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </FlagLine>

      {/* First builds, kept for the record but folded away so the strongest work leads. */}
      <details className={s.early}>
        <summary>
          <span className={s.earlyTitle}>Early builds</span>
          <span className={s.earlyMeta}>{early.length} projects from 2024, built end to end in JavaScript</span>
          <Icon name="arrowDown" size={18} className={s.earlyIcon} />
        </summary>
        <ul role="list">
          {early.map((project) => (
            <li key={project.name}>
              <div>
                <h4 className={s.earlyName}>
                  {project.name} <span>{project.tagline}</span>
                </h4>
                <p>{project.description}</p>
              </div>
              <ProjectLinks project={project} />
            </li>
          ))}
        </ul>
      </details>
    </Section>
  )
}
