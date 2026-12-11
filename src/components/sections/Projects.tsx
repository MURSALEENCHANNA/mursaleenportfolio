import { ArrowUpRight, Check } from 'lucide-react'
import type { CSSProperties } from 'react'
import { profile, projects } from '../../data/portfolio'
import { GithubIcon } from '../ui/BrandIcons'
import { Magnetic } from '../ui/Magnetic'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'
import { ProjectVisual } from '../projects/ProjectMockups'

export function Projects() {
  return (
    <section className="section projects" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          index="04"
          label="Selected work"
          title={
            <span id="work-title">
              Projects built to solve <em>real problems</em>.
            </span>
          }
          description="Three full stack builds, each focused on a different corner of the web — commerce, community and management."
        />

        <div className="projects__list">
          {projects.map((project, index) => (
            <Reveal key={project.id} y={36} delay={0.02}>
              <SpotlightCard
                className={`project project--${project.id}`}
                style={
                  {
                    '--project-accent': project.accent,
                    '--project-rgb': project.accentRgb,
                  } as CSSProperties
                }
              >
                <div className="project__media">
                  <div className="project__media-glow" aria-hidden="true" />
                  <div className="project__media-inner" aria-hidden="true">
                    <ProjectVisual id={project.id} />
                  </div>
                </div>

                <div className="project__content">
                  <div className="project__top">
                    <span className="project__index">{project.index}</span>
                    <span className="project__category">{project.category}</span>
                  </div>

                  <h3 className="project__title">
                    <a href={project.githubUrl} target="_blank" rel="noreferrer noopener">
                      {project.title}
                    </a>
                  </h3>

                  <p className="project__description">{project.description}</p>

                  <ul className="project__features" aria-label={`${project.title} features`}>
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <Check size={13} strokeWidth={2.4} aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="project__tech" aria-label={`${project.title} technologies`}>
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project__footer">
                    <a
                      className="project__link"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      <GithubIcon size={16} />
                      View on GitHub
                      <span className="project__link-arrow" aria-hidden="true">
                        <ArrowUpRight size={14} />
                      </span>
                    </a>
                    <span className="project__number" aria-hidden="true">
                      0{index + 1} / 03
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="projects__footer" y={20}>
          <p>More code, experiments and repositories live on my GitHub.</p>
          <Magnetic strength={0.16}>
            <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer noopener">
              <GithubIcon size={16} />
              Explore GitHub
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  )
}
