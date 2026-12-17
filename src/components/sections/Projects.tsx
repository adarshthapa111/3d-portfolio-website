import { FLAG_ORDER, projects, type Project } from '../../data/profile'
import { FlagCard, FlagLine } from '../ui/FlagCard'
import { Icon } from '../ui/Icon'
import { Mandala } from '../ui/Mandala'
import { Section } from '../ui/Section'
import { TagList } from '../ui/Tag'
import { CareerKytShowcase } from './CareerKyt'
import s from './Projects.module.css'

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
      </div>
    </FlagCard>
  )
}

export function Projects() {
  return (
    <Section stopId="projects" title={projects.title} lead={projects.lead} surface="paper-2">
      <CareerKytShowcase />

      <h3 className={s.subhead}>More expeditions</h3>
      <FlagLine minWidth={310}>
        {projects.list.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </FlagLine>
    </Section>
  )
}
