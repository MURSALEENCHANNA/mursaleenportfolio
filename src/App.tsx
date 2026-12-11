import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BackToTop } from './components/layout/BackToTop'
import { CursorGlow } from './components/layout/CursorGlow'
import { Footer } from './components/layout/Footer'
import { GsapEffects } from './components/layout/GsapEffects'
import { Navbar } from './components/layout/Navbar'
import { Preloader } from './components/layout/Preloader'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { SideRail } from './components/layout/SideRail'
import { Ticker } from './components/layout/Ticker'
import { About } from './components/sections/About'
import { Certifications } from './components/sections/Certifications'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Interests } from './components/sections/Interests'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { scrollToSection } from './lib/scroll'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [introDone, setIntroDone] = useState(false)

  useSmoothScroll()

  const finishLoading = useCallback(() => {
    setLoading(false)
    setIntroDone(true)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-loading', loading)
    return () => document.body.classList.remove('is-loading')
  }, [loading])

  useEffect(() => {
    if (!introDone) return
    const hash = window.location.hash.replace('#', '')
    if (!hash) return

    const timer = window.setTimeout(() => scrollToSection(hash), 300)
    return () => window.clearTimeout(timer)
  }, [introDone])

  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <AnimatePresence>
        {loading ? <Preloader key="preloader" onFinish={finishLoading} /> : null}
      </AnimatePresence>

      <ScrollProgress />
      <CursorGlow />
      <Navbar ready={introDone} />
      <SideRail />

      <main id="main-content" tabIndex={-1}>
        <Hero ready={introDone} />
        <Ticker />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Interests />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <GsapEffects enabled={introDone} />
      <div className="grain" aria-hidden="true" />
    </div>
  )
}
