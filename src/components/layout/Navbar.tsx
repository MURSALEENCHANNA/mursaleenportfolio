import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navItems, profile } from '../../data/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToSection, startScroll, stopScroll } from '../../lib/scroll'
import { SocialLinks } from '../ui/SocialLinks'

const SECTION_IDS = ['home', ...navItems.map((item) => item.id)]

type NavbarProps = {
  ready: boolean
}

const menuVariants: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  show: {
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1], staggerChildren: 0.06, delayChildren: 0.2 },
  },
  exit: {
    clipPath: 'inset(0 0 100% 0)',
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
  },
}

const menuItemVariants: Variants = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export function Navbar({ ready }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    stopScroll()
    document.body.classList.add('is-locked')

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const onResize = () => {
      if (window.innerWidth > 920) setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      startScroll()
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  function navigate(id: string) {
    const wasOpen = menuOpen
    setMenuOpen(false)
    window.setTimeout(() => scrollToSection(id), wasOpen ? 80 : 0)
  }

  return (
    <>
      <motion.header
        className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`.trim()}
        initial={{ y: -90, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -90, opacity: 0 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        <div className="nav">
          <a
            className="brand"
            href="#home"
            onClick={(event) => {
              event.preventDefault()
              navigate('home')
            }}
          >
            <span className="brand__avatar" aria-hidden="true">
              <img src="/avatar.jpg" alt="" width="200" height="200" decoding="async" />
            </span>
            <span className="brand__name">
              Mursaleen
              <span className="brand__role">Full Stack Developer</span>
            </span>
            <span className="sr-only">Back to top</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  className={`nav-link ${isActive ? 'is-active' : ''}`.trim()}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate(item.id)
                  }}
                >
                  {isActive ? (
                    <motion.span
                      className="nav-link__pill"
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  ) : null}
                  <span className="nav-link__text">{item.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="nav-actions">
            <a
              className="nav-cta"
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                navigate('contact')
              }}
            >
              <span className="nav-cta__dot" aria-hidden="true" />
              Let&apos;s talk
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mobile-menu"
            id="mobile-menu"
            variants={menuVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <div className="mobile-menu__glow" aria-hidden="true" />
            <nav className="mobile-menu__nav" aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <motion.div key={item.id} variants={menuItemVariants}>
                  <a
                    className="mobile-menu__link"
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(item.id)
                    }}
                  >
                    <span className="mobile-menu__index">0{index + 1}</span>
                    <span>{item.label}</span>
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </a>
                </motion.div>
              ))}
            </nav>

            <motion.div className="mobile-menu__foot" variants={menuItemVariants}>
              <div>
                <p className="mobile-menu__label">Let&apos;s connect</p>
                <a className="mobile-menu__email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <p className="mobile-menu__location">{profile.location}</p>
              </div>
              <SocialLinks className="mobile-menu__socials" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
