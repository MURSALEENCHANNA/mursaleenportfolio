import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'

type MagneticProps = {
  children: ReactNode
  className?: string
  strength?: number
}

export function Magnetic({ children, className, strength = 0.22 }: MagneticProps) {
  const reduceMotion = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 180, damping: 18, mass: 0.12 })
  const y = useSpring(rawY, { stiffness: 180, damping: 18, mass: 0.12 })

  function handlePointerMove(event: PointerEvent<HTMLSpanElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    rawX.set((event.clientX - (bounds.left + bounds.width / 2)) * strength)
    rawY.set((event.clientY - (bounds.top + bounds.height / 2)) * strength)
  }

  function reset() {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.span
      className={`magnetic ${className ?? ''}`.trim()}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  )
}
