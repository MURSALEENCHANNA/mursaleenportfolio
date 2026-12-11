import { Mail } from 'lucide-react'
import { socials } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'

type SocialLinksProps = {
  className?: string
  showEmail?: boolean
}

export function SocialLinks({ className = '', showEmail = true }: SocialLinksProps) {
  const visible = showEmail ? socials : socials.filter((social) => social.icon !== 'mail')

  return (
    <div className={`social-links ${className}`.trim()}>
      {visible.map((social) => {
        const isExternal = social.icon !== 'mail'
        return (
          <a
            key={social.label}
            className="social-link"
            href={social.href}
            aria-label={social.label}
            title={social.label}
            {...(isExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
          >
            {social.icon === 'github' ? <GithubIcon size={17} /> : null}
            {social.icon === 'linkedin' ? <LinkedinIcon size={16} /> : null}
            {social.icon === 'whatsapp' ? <WhatsappIcon size={17} /> : null}
            {social.icon === 'mail' ? <Mail size={17} aria-hidden="true" /> : null}
            <span className="sr-only">{social.label}</span>
          </a>
        )
      })}
    </div>
  )
}
