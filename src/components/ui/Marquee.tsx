import { Asterisk } from 'lucide-react'
import type { CSSProperties } from 'react'

type MarqueeProps = {
  items: string[]
  speed?: number
  className?: string
  separator?: 'asterisk' | 'dot'
}

export function Marquee({ items, speed = 34, className = '', separator = 'asterisk' }: MarqueeProps) {
  const style = { '--marquee-duration': `${speed}s` } as CSSProperties

  const content = (duplicate = false) => (
    <div className="marquee__group" aria-hidden={duplicate ? 'true' : undefined}>
      {items.map((item, index) => (
        <span className="marquee__item" key={`${item}-${index}`}>
          <span>{item}</span>
          {separator === 'asterisk' ? (
            <Asterisk className="marquee__icon" size={15} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <span className="marquee__dot" aria-hidden="true" />
          )}
        </span>
      ))}
    </div>
  )

  return (
    <div className={`marquee ${className}`.trim()} style={style}>
      <div className="marquee__track">
        {content()}
        {content(true)}
      </div>
    </div>
  )
}
