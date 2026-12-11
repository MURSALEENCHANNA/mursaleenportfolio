import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export function CursorGlow() {
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const springX = useSpring(x, { stiffness: 70, damping: 22, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 70, damping: 22, mass: 0.4 })

  useEffect(() => {
    if (reduceMotion) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [reduceMotion, x, y])

  return <motion.div className="cursor-glow" style={{ x: springX, y: springY }} aria-hidden="true" />
}
