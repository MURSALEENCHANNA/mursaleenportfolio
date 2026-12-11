import { ArrowUp } from 'lucide-react'
import { navItems, profile } from '../../data/portfolio'
import { scrollToSection, scrollToTop } from '../../lib/scroll'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/BrandIcons'
import { Mail } from 'lucide-react'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              className="footer__logo"
              href="#home"
              onClick={(event) => {
                event.preventDefault()
                scrollToTop()
              }}
            >
              <span className="footer__monogram">m.</span>
              <span>
                {profile.name}
                <small>{profile.role}</small>
              </span>
              <span className="sr-only">Back to top</span>
            </a>
            <p className="footer__tagline">&ldquo;{profile.tagline}&rdquo;</p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <span className="footer__nav-label">Navigate</span>
            <div className="footer__nav-links">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToSection(item.id)
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="footer__connect">
            <span className="footer__nav-label">Connect</span>
            <a className="footer__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="footer__socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Chat on WhatsApp"
              >
                <WhatsappIcon size={17} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Send an email">
                <Mail size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {profile.name}. All rights reserved.
          </span>
          <span className="footer__bottom-role">{profile.role}</span>
          <button className="footer__top-button" type="button" onClick={scrollToTop}>
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="footer__giant" aria-hidden="true">
        MURSALEEN
      </div>
    </footer>
  )
}
