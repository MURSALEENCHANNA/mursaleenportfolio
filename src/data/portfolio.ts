import {
  BookOpen,
  Code2,
  Crown,
  Database,
  Mic,
  Server,
  WandSparkles,
  type LucideIcon,
} from 'lucide-react'

export const profile = {
  name: 'Muhammad Mursaleen',
  firstName: 'Muhammad',
  lastName: 'Mursaleen',
  role: 'Full Stack Developer',
  headline: 'Turning Ideas Into Powerful Digital Experiences.',
  description:
    "I'm a Full Stack Developer passionate about building modern web applications, solving real-world problems, and exploring emerging technologies.",
  email: 'mursaleenchanna1@gmail.com',
  phone: '+92 323 3625832',
  whatsapp: 'https://wa.me/923233625832',
  location: 'Layyah, Punjab, Pakistan',
  github: 'https://github.com/MURSALEENCHANNA',
  linkedin: 'https://www.linkedin.com/in/muhammad-mursaleen-a2bb89374/',
  tagline: 'Designed & Built with Passion.',
} as const

export type NavItem = {
  id: string
  label: string
}

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export type SkillGroup = {
  id: string
  title: string
  copy: string
  icon: LucideIcon
  skills: string[]
  span?: 'wide' | 'standard'
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    copy: 'Interfaces that feel fast, fluid and considered, from first pixel to final interaction.',
    icon: Code2,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js'],
    span: 'wide',
  },
  {
    id: 'backend',
    title: 'Backend & AI',
    copy: 'Application logic, APIs and intelligent integrations that make products work.',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'AI API Integration'],
  },
  {
    id: 'data',
    title: 'Data & ORM',
    copy: 'Structured data, dependable models and the tools that keep everything in sync.',
    icon: Database,
    skills: ['MongoDB', 'PostgreSQL', 'Supabase', 'Prisma'],
    span: 'wide',
  },
  {
    id: 'workflow',
    title: 'Workflow',
    copy: 'Version control and collaborative habits that keep the build clean.',
    icon: WandSparkles,
    skills: ['Git', 'GitHub'],
  },
]

export const skillMarquee = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'React.js',
  'Next.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'Supabase',
  'Prisma',
  'Git',
  'GitHub',
  'AI API Integration',
]

export type Project = {
  id: 'metro-mart' | 'campusbuzz' | 'hostelerp'
  index: string
  title: string
  category: string
  description: string
  features: string[]
  tech: string[]
  accent: string
  accentRgb: string
  githubUrl: string
}

export const projects: Project[] = [
  {
    id: 'metro-mart',
    index: '01',
    title: 'Metro Mart',
    category: 'Retail · Point of Sale',
    description:
      'A retail point-of-sale system built to make day-to-day store operations faster and more organized, from product selection through a clear, focused checkout flow.',
    features: ['Retail POS', 'Product catalogue', 'Checkout flow'],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    accent: '#FF7A1A',
    accentRgb: '255, 122, 26',
    githubUrl: profile.github,
  },
  {
    id: 'campusbuzz',
    index: '02',
    title: 'CampusBuzz',
    category: 'Community · Student Platform',
    description:
      'A student community platform that brings campus life into one place, so students can discover people, explore campus, keep up with events, message peers and get answers to questions.',
    features: ['Student profiles', 'Campus exploration', 'Events', 'Messaging', 'Notifications', 'Q&A'],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Prisma'],
    accent: '#67C8FF',
    accentRgb: '103, 200, 255',
    githubUrl: profile.github,
  },
  {
    id: 'hostelerp',
    index: '03',
    title: 'HostelERP',
    category: 'Management · ERP System',
    description:
      'A hostel management and ERP system that brings student records and administrative workflows together in one structured, easy-to-navigate dashboard.',
    features: ['Student management', 'Administrative tools', 'Hostel operations'],
    tech: ['React.js', 'Node.js', 'PostgreSQL', 'Prisma'],
    accent: '#B7E36B',
    accentRgb: '183, 227, 107',
    githubUrl: profile.github,
  },
]

export const experience = {
  role: 'Full Stack Developer Intern',
  company: 'Musketeers Tech',
  duration: '1 Year',
  durationValue: '1',
  durationUnit: 'Year',
  status: 'Completed',
  description:
    'Completed a one-year full stack development internship at Musketeers Tech, gaining hands-on experience across modern web application development.',
}

export type Certification = {
  id: string
  title: string
  issuer: string
  description: string
  topics: string[]
  url: string
}

export const certifications: Certification[] = [
  {
    id: 'responsive-web-design',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    description:
      'Hands-on training in semantic HTML, modern CSS, Flexbox, CSS Grid and accessible, mobile-first layouts.',
    topics: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Accessibility'],
    url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
  },
  {
    id: 'front-end-development-libraries',
    title: 'Front-End Development Libraries',
    issuer: 'freeCodeCamp',
    description:
      'Component-driven front-end development with React and Redux, plus the patterns that keep larger interfaces maintainable.',
    topics: ['React', 'Redux', 'Components', 'State management'],
    url: 'https://www.freecodecamp.org/learn/front-end-development-libraries/',
  },
]

export type Interest = {
  title: string
  copy: string
  icon: LucideIcon
}

export const interests: Interest[] = [
  {
    title: 'Reading Books',
    copy: 'A steady source of new ideas, perspective and focus.',
    icon: BookOpen,
  },
  {
    title: 'Watching Podcasts',
    copy: 'Learning from builders, thinkers and people who ask better questions.',
    icon: Mic,
  },
  {
    title: 'Playing Chess',
    copy: 'A love for strategy, patience and thinking a few moves ahead.',
    icon: Crown,
  },
]

export const socials = [
  { label: 'GitHub', href: profile.github, icon: 'github' as const },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' as const },
  { label: 'WhatsApp', href: profile.whatsapp, icon: 'whatsapp' as const },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' as const },
]
