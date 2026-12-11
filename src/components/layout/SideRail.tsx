import { SocialLinks } from '../ui/SocialLinks'

export function SideRail() {
  return (
    <aside className="side-rail" aria-label="Social links">
      <span className="side-rail__label">Follow</span>
      <SocialLinks className="side-rail__socials" showEmail={false} />
      <span className="side-rail__line" aria-hidden="true" />
    </aside>
  )
}
