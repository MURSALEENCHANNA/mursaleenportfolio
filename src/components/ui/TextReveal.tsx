import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

type TextRevealProps = {
  text: string
  className?: string
  delay?: number
  stagger?: number
}

export function TextReveal({ text, className, delay = 0, stagger = 0.028 }: TextRevealProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <span className="word-mask" key={`${word}-${index}`} aria-hidden="true">
          <motion.span
            className="word-mask__inner"
            initial={{ y: reduceMotion ? 0 : '105%', opacity: 0 }}
            animate={
              inView
                ? { y: 0, opacity: 1 }
                : { y: reduceMotion ? 0 : '105%', opacity: 0 }
            }
            transition={{
              duration: reduceMotion ? 0.01 : 0.7,
              delay: reduceMotion ? 0 : delay + index * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
          <span className="word-mask__space"> </span>
        </span>
      ))}
    </p>
  )
}
