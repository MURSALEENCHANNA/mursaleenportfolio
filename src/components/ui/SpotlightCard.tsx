import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export function SpotlightCard({ children, className = '', style }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current
    if (!element) return
    const bounds = element.getBoundingClientRect()
    element.style.setProperty('--mx', `${event.clientX - bounds.left}px`)
    element.style.setProperty('--my', `${event.clientY - bounds.top}px`)
  }

  return (
    <div
      ref={ref}
      className={`spotlight-card ${className}`.trim()}
      style={style}
      onPointerMove={handlePointerMove}
    >
      {children}
    </div>
  )
}
