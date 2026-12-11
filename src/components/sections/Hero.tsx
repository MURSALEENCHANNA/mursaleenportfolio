import { motion, type Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { scrollToSection } from '../../lib/scroll'
import { Magnetic } from '../ui/Magnetic'
import { SocialLinks } from '../ui/SocialLinks'

type HeroProps = {
  ready: boolean
}

const contentVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const lineVariants: Variants = {
  hidden: { y: '118%' },
  show: { y: '0%', transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] } },
}

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export function Hero({ ready }: HeroProps) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__orb hero__orb--one" aria-hidden="true" />
      <div className="hero__orb hero__orb--two" aria-hidden="true" />
      <div className="hero__ghost" aria-hidden="true">
        MM
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__copy"
          variants={contentVariants}
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
        >
          <motion.div className="hero__intro" variants={fadeVariants}>
            <span className="hero__intro-name">{profile.name}</span>
            <span className="hero__intro-slash" aria-hidden="true" />
            <span className="hero__intro-role">{profile.role}</span>
          </motion.div>

          <h1 className="hero__title" id="hero-title">
            <span className="hero-title__line">
              <motion.span variants={lineVariants}>Turning Ideas</motion.span>
            </span>
            <span className="hero-title__line">
              <motion.span variants={lineVariants}>
                Into <em>Powerful</em>
              </motion.span>
            </span>
            <span className="hero-title__line">
              <motion.span variants={lineVariants}>Digital Experiences.</motion.span>
            </span>
          </h1>

          <motion.p className="hero__description" variants={fadeVariants}>
            {profile.description}
          </motion.p>

          <motion.div className="hero__actions" variants={fadeVariants}>
            <Magnetic>
              <a
                className="btn btn--primary"
                href="#work"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToSection('work')
                }}
              >
                Explore My Work
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic strength={0.16}>
              <a
                className="btn btn--ghost"
                href="#contact"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToSection('contact')
                }}
              >
                Let&apos;s Connect
                <span className="btn__dot" aria-hidden="true" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="hero__meta" variants={fadeVariants}>
            <SocialLinks />
            <span className="hero__meta-rule" aria-hidden="true" />
            <span className="hero__location">
              <MapPin size={14} aria-hidden="true" />
              Layyah, Punjab, PK
            </span>
          </motion.div>
        </motion.div>

        <div className="hero__visual">
          <div className="hero__portrait-shell">
            <div className="portrait">
              <div className="portrait__frame">
                <div className="portrait__image-wrap">
                  <img
                    src="/profile.jpg"
                    alt="Portrait of Muhammad Mursaleen"
                    width="1000"
                    height="1268"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="portrait__grade" aria-hidden="true" />
                  <span className="portrait__corner portrait__corner--tl" aria-hidden="true" />
                  <span className="portrait__corner portrait__corner--br" aria-hidden="true" />
                  <div className="portrait__caption">
                    <div className="portrait__identity">
                      <strong>Muhammad Mursaleen</strong>
                      <span>Full Stack Developer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__foot">
        <div className="container hero__foot-inner">
          <button
            className="hero__scroll"
            type="button"
            onClick={() => scrollToSection('about')}
          >
            <span className="hero__scroll-line" aria-hidden="true">
              <span />
            </span>
            Scroll to explore
            <ArrowDown size={14} aria-hidden="true" />
          </button>
          <span className="hero__foot-note">Portfolio 2026</span>
          <span className="hero__foot-role">Full Stack Developer</span>
        </div>
      </div>
    </section>
  )
}
