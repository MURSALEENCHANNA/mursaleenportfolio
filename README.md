# Muhammad Mursaleen - Portfolio

A dark, animated portfolio for **Muhammad Mursaleen**, Full Stack Developer and Computer Science student at Superior University Lahore.

Built with React 19, TypeScript, Vite, Framer Motion, GSAP (ScrollTrigger) and Lenis.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run preview  # preview the production build
```

## What's inside

- Animated hero with the supplied portrait in a clean, static frame (no floating chips or hover motion)
- About, technical skills, experience, featured projects, education, interests and contact sections
- Custom CSS/SVG project previews (no stock screenshots)
- Scroll-driven reveals, text reveals, magnetic buttons, spotlight cards and a moving colored tech-logo strip
- Smooth scrolling with Lenis, respecting `prefers-reduced-motion`
- Responsive layouts down to small phones, with a full-screen mobile menu
- SEO metadata, Open Graph tags, a Person JSON-LD block and `robots.txt`

## Editing content

All copy, links, skills, projects, education and interests live in:

```
src/data/portfolio.ts
```

Project technology stacks and descriptions live in the same file. Update them there to keep the site accurate.

Contact details, social URLs and the footer tagline are also defined in `portfolio.ts`.

## Structure

```
src/
  components/
    layout/    navbar, footer, preloader, ticker, cursor, chrome
    sections/  hero, about, skills, experience, projects, education, interests, contact
    projects/  the CSS/SVG project mockups
    ui/        reusable reveal, marquee, spotlight, magnetic, icons
  data/        portfolio content
  hooks/       active section, smooth scroll, local time
  lib/         Lenis helpers
  styles/      base, layout, sections, projects
public/        profile photo, favicon, robots.txt
```

## Deployment

`npm run build` outputs a static site to `dist/`. Deploy it to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

For best social previews, set absolute URLs for `og:image` in `index.html` once the production domain is known.
