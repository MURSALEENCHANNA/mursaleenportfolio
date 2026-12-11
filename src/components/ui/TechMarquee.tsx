import type { CSSProperties, ReactNode } from 'react'
import { BrainCircuit } from 'lucide-react'
import {
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSupabase,
  SiTypescript,
} from 'react-icons/si'

type TechLogo = {
  icon: ReactNode
  color: string
}

const logoMap: Record<string, TechLogo> = {
  HTML5: { icon: <SiHtml5 />, color: '#E34F26' },
  CSS3: { icon: <SiCss />, color: '#1572B6' },
  JavaScript: { icon: <SiJavascript />, color: '#F7DF1E' },
  TypeScript: { icon: <SiTypescript />, color: '#3178C6' },
  'React.js': { icon: <SiReact />, color: '#61DAFB' },
  'Next.js': { icon: <SiNextdotjs />, color: '#FFFFFF' },
  'Node.js': { icon: <SiNodedotjs />, color: '#5FA04E' },
  'Express.js': { icon: <SiExpress />, color: '#E6E6E9' },
  MongoDB: { icon: <SiMongodb />, color: '#47A248' },
  PostgreSQL: { icon: <SiPostgresql />, color: '#4169E1' },
  Supabase: { icon: <SiSupabase />, color: '#3FCF8E' },
  Prisma: { icon: <SiPrisma />, color: '#E4E4E7' },
  Git: { icon: <SiGit />, color: '#F05032' },
  GitHub: { icon: <SiGithub />, color: '#FFFFFF' },
  'AI API Integration': { icon: <BrainCircuit />, color: '#FF7A1A' },
}

type TechMarqueeProps = {
  items: string[]
  speed?: number
  className?: string
}

export function TechMarquee({ items, speed = 26, className = '' }: TechMarqueeProps) {
  const style = { '--marquee-duration': `${speed}s` } as CSSProperties

  const group = (duplicate: boolean) => (
    <div className="marquee__group" aria-hidden={duplicate ? 'true' : undefined}>
      {items.map((item) => {
        const tech = logoMap[item]
        const tileStyle = { '--tech-color': tech?.color ?? '#FF7A1A' } as CSSProperties

        return (
          <span className="tech-tile" key={item} title={item} style={tileStyle}>
            <span className="tech-tile__icon" aria-hidden="true">
              {tech?.icon ?? <BrainCircuit />}
            </span>
          </span>
        )
      })}
    </div>
  )

  return (
    <div className={`marquee tech-marquee ${className}`.trim()} style={style} aria-hidden="true">
      <div className="marquee__track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}
