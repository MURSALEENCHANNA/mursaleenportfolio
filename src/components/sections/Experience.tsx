import { BadgeCheck, CheckCircle2 } from 'lucide-react'
import { experience } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'

export function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          index="03"
          label="Experience"
          title={
            <span id="experience-title">
              Where the learning became <em>real</em>.
            </span>
          }
          description="A focused internship spent working across the stack and learning how modern web products come together."
        />

        <Reveal y={32}>
          <SpotlightCard className="experience__card">
            <div className="experience__glow" aria-hidden="true" />

            <div className="experience__head">
              <span className="experience__label">
                <span className="experience__label-dot" aria-hidden="true" />
                Internship · Completed
              </span>
              <span className="experience__status">
                <BadgeCheck size={16} aria-hidden="true" />
                {experience.status}
              </span>
            </div>

            <div className="experience__main">
              <div className="experience__company">
                <span className="experience__mark" aria-hidden="true">
                  M
                </span>
                <div>
                  <p className="experience__company-name">{experience.company}</p>
                  <p className="experience__company-note">Full stack development internship</p>
                </div>
              </div>

              <h3 className="experience__role">{experience.role}</h3>
              <p className="experience__description">{experience.description}</p>

              <ul className="experience__chips" aria-label="Areas covered">
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Full Stack
                </li>
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Web Development
                </li>
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Modern Applications
                </li>
              </ul>
            </div>

            <div className="experience__side">
              <span className="experience__side-label">Duration</span>
              <div className="experience__duration">
                <strong>{experience.durationValue}</strong>
                <span>{experience.durationUnit}</span>
              </div>
              <span className="experience__side-note">Completed</span>
            </div>

            <span className="experience__index" aria-hidden="true">
              01
            </span>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}
