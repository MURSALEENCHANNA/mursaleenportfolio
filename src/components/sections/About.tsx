import { Asterisk, Award, Layers, Target } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TextReveal } from '../ui/TextReveal'

const facts = [
  {
    label: 'Certifications',
    value: 'freeCodeCamp',
    meta: 'Responsive Web Design · Front-End Libraries',
    icon: Award,
  },
  {
    label: 'Experience',
    value: 'Full Stack Developer Intern',
    meta: 'Musketeers Tech · 1 Year · Completed',
    icon: Layers,
  },
  {
    label: 'Focus',
    value: 'Modern web applications',
    meta: 'Full stack development · Real-world products',
    icon: Target,
  },
]

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="01"
          label="About me"
          title={
            <span id="about-title">
              A developer shaped by curiosity and the <em>details</em>.
            </span>
          }
          description="I care about clean interfaces, dependable backends and the small decisions that make a product feel effortless."
        />

        <div className="about__grid">
          <Reveal className="about__aside" y={36}>
            <div className="about__stamp">
              <Asterisk size={16} className="about__stamp-icon" aria-hidden="true" />
              <span>Based in Layyah, Punjab</span>
            </div>

            <p className="about__motto">
              Build with intent.
              <br />
              Stay <em>curious</em>.
            </p>

            <div className="about__signature" aria-label="Muhammad Mursaleen signature">
              Mursaleen<span>.</span>
            </div>

            <div className="about__aside-rule" aria-hidden="true" />
            <p className="about__aside-note">{profile.role} · Portfolio 2026</p>
          </Reveal>

          <div className="about__body">
            <TextReveal
              className="about__statement"
              text="I'm a Full Stack Developer focused on building modern web applications that solve real problems. I care about clean interfaces, reliable backends and the details that make a product feel effortless."
            />

            <TextReveal
              className="about__statement about__statement--muted"
              text="I have completed a one-year Full Stack Developer internship at Musketeers Tech."
              delay={0.1}
            />

            <div className="about__facts">
              {facts.map((fact, index) => {
                const Icon = fact.icon
                return (
                  <Reveal key={fact.label} delay={index * 0.06} y={20}>
                    <div className="about-fact">
                      <span className="about-fact__icon">
                        <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="about-fact__label">{fact.label}</span>
                      <div className="about-fact__content">
                        <span className="about-fact__value">{fact.value}</span>
                        <span className="about-fact__meta">{fact.meta}</span>
                      </div>
                      <span className="about-fact__index">0{index + 1}</span>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
