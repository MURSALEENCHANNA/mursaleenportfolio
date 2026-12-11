import { Asterisk, GraduationCap, Layers, Target } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TextReveal } from '../ui/TextReveal'

const facts = [
  {
    label: 'Education',
    value: 'BS Computer Science',
    meta: 'Superior University Lahore · 5th Semester',
    icon: GraduationCap,
  },
  {
    label: 'Experience',
    value: 'Full Stack Developer Intern',
    meta: 'Musketeers Tech · 3 Months · Completed',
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
              text="I'm a Computer Science student at Superior University Lahore, currently in my 5th semester. I enjoy building modern web applications and continuously improving my development skills."
            />

            <TextReveal
              className="about__statement about__statement--muted"
              text="I have completed a 3-month Full Stack Developer internship at Musketeers Tech."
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
