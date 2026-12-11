import { ArrowUpRight } from 'lucide-react'
import { skillGroups, skillMarquee } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'
import { TechMarquee } from '../ui/TechMarquee'

export function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          index="02"
          label="Toolkit"
          title={
            <span id="skills-title">
              The stack behind the <em>work</em>.
            </span>
          }
          description="A practical, modern toolkit for turning ideas into full stack products, from the first component to the final deployment."
        />

        <Reveal className="skills__marquee-wrap" y={18}>
          <TechMarquee items={skillMarquee} speed={26} className="skills__marquee" />
        </Reveal>

        <div className="skills__grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon
            return (
              <Reveal
                key={group.id}
                className={`skills__item ${group.span === 'wide' ? 'skills__item--wide' : ''}`.trim()}
                delay={index * 0.05}
                y={26}
              >
                <SpotlightCard className="skill-card">
                  <div className="skill-card__top">
                    <span className="skill-card__icon">
                      <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="skill-card__index">0{index + 1}</span>
                  </div>

                  <div className="skill-card__body">
                    <h3 className="skill-card__title">{group.title}</h3>
                    <p className="skill-card__copy">{group.copy}</p>
                  </div>

                  <div className="skill-card__bottom">
                    <ul className="skill-card__list" aria-label={`${group.title} skills`}>
                      {group.skills.map((skill) => (
                        <li className="skill-pill" key={skill}>
                          <span className="skill-pill__dot" aria-hidden="true" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                    <ArrowUpRight className="skill-card__arrow" size={18} aria-hidden="true" />
                  </div>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
