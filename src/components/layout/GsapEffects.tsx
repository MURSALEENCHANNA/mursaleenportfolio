import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type GsapEffectsProps = {
  enabled: boolean
}

export function GsapEffects({ enabled }: GsapEffectsProps) {
  useEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.section-heading__rule').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: rule, start: 'top 92%', once: true },
          },
        )
      })

      const ghost = document.querySelector('.hero__ghost')
      if (ghost) {
        gsap.to(ghost, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      }

      const portrait = document.querySelector('.hero__portrait-shell')
      if (portrait) {
        gsap.to(portrait, {
          yPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
    })

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      context.revert()
    }
  }, [enabled])

  return null
}
