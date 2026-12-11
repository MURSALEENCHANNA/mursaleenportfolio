import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  index: string
  label: string
  title: ReactNode
  description?: string
  className?: string
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      <Reveal className="section-heading__top" y={14} duration={0.6}>
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__rule" />
        <span className="section-heading__label">{label}</span>
      </Reveal>

      <Reveal delay={0.06} y={30}>
        <h2 className="section-heading__title">{title}</h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.12} y={20}>
          <p className="section-heading__description">{description}</p>
        </Reveal>
      ) : null}
    </div>
  )
}
