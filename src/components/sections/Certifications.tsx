import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SiFreecodecamp } from 'react-icons/si'
import { certifications } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'

export function Certifications() {
  return (
    <section
      className="section certifications"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="container">
        <SectionHeading
          index="05"
          label="Certifications"
          title={
            <span id="certifications-title">
              Training that sharpens the <em>craft</em>.
            </span>
          }
          description="Structured, project-based learning through freeCodeCamp, focused on responsive interfaces and modern front-end development."
        />

        <div className="certifications__grid">
          {certifications.map((cert, index) => (
            <Reveal key={cert.id} className="certifications__item" delay={index * 0.07} y={30}>
              <SpotlightCard className="cert-card">
                <div className="cert-card__top">
                  <span className="cert-card__logo">
                    <SiFreecodecamp size={22} aria-hidden="true" />
                  </span>
                  <span className="cert-card__index">0{index + 1}</span>
                </div>

                <span className="cert-card__issuer">{cert.issuer}</span>
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__copy">{cert.description}</p>

                <ul className="cert-card__topics" aria-label={`${cert.title} topics`}>
                  {cert.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>

                <a
                  className="cert-card__link"
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  View course
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="certifications__note" delay={0.12} y={18}>
          <span className="certifications__note-icon" aria-hidden="true">
            <Sparkles size={16} />
          </span>
          <p>
            <strong>Always learning.</strong> Currently deepening my TypeScript, Next.js and AI
            API skills through real product work.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
