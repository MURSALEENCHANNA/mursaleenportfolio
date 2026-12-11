import { motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, GraduationCap, Sparkles } from 'lucide-react'
import { education } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'

const radius = 46
const circumference = 2 * Math.PI * radius
const cgpaRatio = Number(education.cgpa) / Number(education.cgpaMax)

function CgpaRing() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="cgpa-ring" aria-label={`CGPA ${education.cgpa} out of ${education.cgpaMax}`}>
      <svg viewBox="0 0 120 120" role="img" aria-hidden="true">
        <circle className="cgpa-ring__track" cx="60" cy="60" r={radius} fill="none" strokeWidth="7" />
        <motion.circle
          className="cgpa-ring__value"
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference * (1 - cgpaRatio) }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduceMotion ? 0.01 : 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          transform="rotate(-90 60 60)"
        />
      </svg>
      <div className="cgpa-ring__center">
        <strong>{education.cgpa}</strong>
        <span>/ {education.cgpaMax}</span>
      </div>
    </div>
  )
}

export function Education() {
  return (
    <section className="section education" id="education" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          index="05"
          label="Education"
          title={
            <span id="education-title">
              Foundations in <em>computer science</em>.
            </span>
          }
          description="Building a strong technical base while applying what I learn to real, working products."
        />

        <div className="education__grid">
          <Reveal className="education__main" y={32}>
            <SpotlightCard className="education__card">
              <div className="education__top">
                <span className="education__badge">
                  <GraduationCap size={15} aria-hidden="true" />
                  Currently pursuing
                </span>
                <span className="education__period">
                  {education.period}
                  <small>{education.periodNote}</small>
                </span>
              </div>

              <div className="education__degree-wrap">
                <p className="education__kicker">Bachelor of Science</p>
                <h3 className="education__degree">
                  Computer <em>Science</em>
                </h3>
                <p className="education__university">{education.university}</p>
              </div>

              <div className="education__footer">
                <span>
                  <Sparkles size={14} aria-hidden="true" />
                  {education.semester}
                </span>
                <span>
                  <CalendarDays size={14} aria-hidden="true" />
                  Lahore, Pakistan
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          <div className="education__stats">
            <Reveal delay={0.08} y={28}>
              <SpotlightCard className="education-stat education-stat--semester">
                <div className="education-stat__top">
                  <span className="education-stat__label">Current semester</span>
                  <span className="education-stat__index">05</span>
                </div>
                <div className="education-stat__value">
                  <strong>5th</strong>
                  <span>Semester</span>
                </div>
                <div className="semester-dots" aria-hidden="true">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <span
                      key={index}
                      className={index < 5 ? 'is-filled' : ''}
                    />
                  ))}
                </div>
                <p className="education-stat__note">Expected graduation in 2028</p>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.14} y={28}>
              <SpotlightCard className="education-stat education-stat--cgpa">
                <div className="education-stat__text">
                  <span className="education-stat__label">Academic performance</span>
                  <p className="education-stat__title">CGPA</p>
                  <p className="education-stat__note">A record of consistent, focused work.</p>
                </div>
                <CgpaRing />
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
