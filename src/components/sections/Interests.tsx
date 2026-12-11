import { ArrowUpRight } from 'lucide-react'
import { interests } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Interests() {
  return (
    <section className="section interests" id="interests" aria-labelledby="interests-title">
      <div className="container">
        <SectionHeading
          index="06"
          label="Beyond code"
          title={
            <span id="interests-title">
              What keeps me <em>curious</em>.
            </span>
          }
          description="The habits and hobbies that shape how I think, focus and approach problems."
        />

        <div className="interests__list">
          {interests.map((interest, index) => {
            const Icon = interest.icon
            return (
              <Reveal key={interest.title} delay={index * 0.07} y={24}>
                <article className="interest-row">
                  <span className="interest-row__index">0{index + 1}</span>
                  <span className="interest-row__icon">
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="interest-row__title">{interest.title}</h3>
                  <p className="interest-row__copy">{interest.copy}</p>
                  <span className="interest-row__arrow" aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
