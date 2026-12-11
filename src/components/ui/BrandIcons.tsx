import type { ComponentProps } from 'react'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'

type BrandIconProps = ComponentProps<typeof FaGithub>

export function GithubIcon(props: BrandIconProps) {
  return <FaGithub aria-hidden="true" {...props} />
}

export function LinkedinIcon(props: BrandIconProps) {
  return <FaLinkedinIn aria-hidden="true" {...props} />
}

export function WhatsappIcon(props: BrandIconProps) {
  return <FaWhatsapp aria-hidden="true" {...props} />
}
