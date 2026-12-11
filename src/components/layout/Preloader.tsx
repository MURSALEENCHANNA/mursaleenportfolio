import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

type PreloaderProps = {
  onFinish: () => void
}

export function Preloader({ onFinish }: PreloaderProps) {
  const reduceMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (reduceMotion) {
      setProgress(100)
      const timer = window.setTimeout(onFinish, 120)
      return () => window.clearTimeout(timer)
    }

    let frame = 0
    let finishTimer = 0
    const start = performance.now()
    const duration = 1350

    const tick = (now: number) => {
      const value = Math.min(100, Math.round(((now - start) / duration) * 100))
      setProgress(value)

      if (value < 100) {
        frame = window.requestAnimationFrame(tick)
      } else {
        finishTimer = window.setTimeout(onFinish, 340)
      }
    }

    frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(finishTimer)
    }
  }, [onFinish, reduceMotion])

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{
        y: '-100%',
        transition: {
          duration: reduceMotion ? 0.2 : 0.95,
          ease: [0.76, 0, 0.24, 1],
        },
      }}
      role="status"
      aria-live="polite"
      aria-label="Loading Muhammad Mursaleen's portfolio"
    >
      <div className="preloader__grid" aria-hidden="true" />
      <div className="preloader__glow" aria-hidden="true" />

      <div className="preloader__inner">
        <div className="preloader__top">
          <span className="preloader__brand">
            <span className="preloader__monogram">m</span>
            Mursaleen
          </span>
          <span className="preloader__edition">Portfolio — 2026</span>
        </div>

        <div className="preloader__center">
          <p className="preloader__kicker">Full Stack Developer</p>
          <h1 className="preloader__name">
            <span>Muhammad</span>
            <span className="preloader__name-accent">
              <em>Mursaleen</em>
              <i>.</i>
            </span>
          </h1>
        </div>

        <div className="preloader__bottom">
          <div className="preloader__bar" aria-hidden="true">
            <motion.span animate={{ width: `${progress}%` }} transition={{ ease: 'linear', duration: 0.1 }} />
          </div>
          <div className="preloader__count" aria-hidden="true">
            {String(progress).padStart(2, '0')}
            <span>%</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
