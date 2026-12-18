import { skills } from '../../data/profile'
import { FlagCard, FlagLine } from '../ui/FlagCard'
import { Icon } from '../ui/Icon'
import { Mandala } from '../ui/Mandala'
import { Section } from '../ui/Section'
import { TagList } from '../ui/Tag'
import s from './Skills.module.css'

/** Five solid flags on one line: each element of the lungta holds one part of the kit. */
export function Skills() {
  return (
    <Section stopId="skills" title={skills.title} lead={skills.lead}>
      <FlagLine minWidth={200} label="Skills, by element" className={s.line}>
        {skills.groups.map((group) => (
          <FlagCard key={group.tone} tone={group.tone} variant="solid">
            <div className={s.flag}>
              <p className={s.element}>
                <span lang="ne">{group.elementDeva}</span>
                <span>{group.element}</span>
              </p>
              <Mandala variant="mark" strokeWidth={6} className={s.medallion} />
              <h3 className={s.title}>{group.title}</h3>
              <TagList items={group.items} surface="onTone" label={group.title} />
            </div>
          </FlagCard>
        ))}
      </FlagLine>
      <p className={s.hint} aria-hidden="true">
        Swipe along the string <Icon name="arrowRight" size={15} />
      </p>
    </Section>
  )
}
