import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../../data/portfolio'
import { useLocalTime } from '../../hooks/useLocalTime'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Reveal } from '../ui/Reveal'

async function writeToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const localTime = useLocalTime()

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function handleCopy() {
    try {
      await writeToClipboard(profile.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal y={40}>
          <div className="contact__panel">
            <div className="contact__grid-bg" aria-hidden="true" />
            <div className="contact__glow" aria-hidden="true" />
            <span className="contact__star" aria-hidden="true">
              <svg viewBox="0 0 100 100" fill="none">
                <path
                  d="M50 0v100M0 50h100M17.5 17.5l65 65M82.5 17.5l-65 65"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </span>

            <div className="contact__top">
              <span className="contact__label">
                <span aria-hidden="true">07</span>
                Contact
              </span>
              <span className="contact__availability">
                <span className="contact__availability-dot" aria-hidden="true" />
                Based in Layyah, Pakistan
              </span>
            </div>

            <div className="contact__content">
              <h2 className="contact__title" id="contact-title">
                Have an idea?
                <br />
                Let&apos;s <em>build it</em>.
              </h2>
              <p className="contact__description">
                Whether it&apos;s a product, a collaboration or a conversation about building
                something meaningful on the web — my inbox is open.
              </p>

              <div className="contact__email-row">
                <a className="contact__email" href={`mailto:${profile.email}`}>
                  <span>{profile.email}</span>
                  <ArrowUpRight size={22} aria-hidden="true" />
                </a>

                <button
                  className={`contact__copy ${copied ? 'is-copied' : ''}`.trim()}
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                      >
                        <Check size={15} aria-hidden="true" />
                        Copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                      >
                        <Copy size={14} aria-hidden="true" />
                        Copy email
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>
              </div>

              <div className="contact__info">
                <a className="contact__info-item" href={`tel:${profile.phoneHref}`}>
                  <span className="contact__info-icon">
                    <Phone size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <small>Phone</small>
                    <strong>{profile.phone}</strong>
                  </span>
                </a>

                <div className="contact__info-item">
                  <span className="contact__info-icon">
                    <MapPin size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <small>Location</small>
                    <strong>{profile.location}</strong>
                  </span>
                </div>

                <a className="contact__info-item" href={`mailto:${profile.email}`}>
                  <span className="contact__info-icon">
                    <Mail size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <small>Email</small>
                    <strong>{profile.email}</strong>
                  </span>
                </a>

                <div className="contact__info-item">
                  <span className="contact__info-icon">
                    <Clock size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <small>Local time</small>
                    <strong>{localTime} PKT</strong>
                  </span>
                </div>
              </div>

              <div className="contact__bottom">
                <span className="contact__bottom-label">Find me online</span>
                <div className="contact__socials">
                  <a href={profile.github} target="_blank" rel="noreferrer noopener">
                    <GithubIcon size={17} />
                    GitHub
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
                    <LinkedinIcon size={16} />
                    LinkedIn
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
