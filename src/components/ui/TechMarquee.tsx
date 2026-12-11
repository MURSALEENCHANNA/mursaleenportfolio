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

const logoMap: Record<string, ReactNode> = {
  HTML5: <SiHtml5 />,
  CSS3: <SiCss />,
  JavaScript: <SiJavascript />,
  TypeScript: <SiTypescript />,
  'React.js': <SiReact />,
  'Next.js': <SiNextdotjs />,
  'Node.js': <SiNodedotjs />,
  'Express.js': <SiExpress />,
  MongoDB: <SiMongodb />,
  PostgreSQL: <SiPostgresql />,
  Supabase: <SiSupabase />,
  Prisma: <SiPrisma />,
  Git: <SiGit />,
  GitHub: <SiGithub />,
  'AI API Integration': <BrainCircuit />,
}

type TechMarqueeProps = {
  items: string[]
  speed?: number
  className?: string
}

export function TechMarquee({ items, speed = 48, className = '' }: TechMarqueeProps) {
  const style = { '--marquee-duration': `${speed}s` } as CSSProperties

  const group = (duplicate: boolean) => (
    <div className="marquee__group" aria-hidden={duplicate ? 'true' : undefined}>
      {items.map((item) => (
        <span className="tech-logo" key={item}>
          <span className="tech-logo__icon" aria-hidden="true">
            {logoMap[item] ?? <BrainCircuit />}
          </span>
          <span className="tech-logo__name">{item}</span>
        </span>
      ))}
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
