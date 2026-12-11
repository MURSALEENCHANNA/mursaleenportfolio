import { Marquee } from '../ui/Marquee'

const tickerItems = [
  'Full Stack Development',
  'Modern Web Applications',
  'Thoughtful Interfaces',
  'Real-World Problem Solving',
  'Emerging Technologies',
]

export function Ticker() {
  return (
    <div className="ticker" aria-label="Areas of focus">
      <Marquee items={tickerItems} speed={38} className="ticker__marquee" />
      <span className="ticker__edge ticker__edge--left" aria-hidden="true" />
      <span className="ticker__edge ticker__edge--right" aria-hidden="true" />
    </div>
  )
}
