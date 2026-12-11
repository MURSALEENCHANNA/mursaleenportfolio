# Project Inspection - Muhammad Mursaleen Portfolio

## 1. What this project is

A single-page, fully animated **personal portfolio website** for **Muhammad Mursaleen**, a Full Stack Developer. It is a static front-end React application (no backend, no database, no CMS) built to present his profile, skills, internship, projects, certifications, interests and contact details. The design direction is a premium dark theme with an orange accent, editorial typography, subtle 3D depth, and motion used to guide attention rather than decorate randomly.

The site is one continuous scroll with seven content sections plus a hero and footer, a fixed glass navigation bar, a page-loading animation, smooth scrolling, scroll-triggered reveals, and interactive cards.

---

## 2. Visual walkthrough (what the portfolio actually looks like)

### Page load - Preloader
On first load, a full-screen dark preloader appears with a subtle grid, a warm orange glow, the wordmark “m Mursaleen”, the label “Portfolio 2026”, the name “Muhammad Mursaleen.” in large serif/sans mix, and a progress bar with a live 00–100% counter. It runs about 1.35 seconds, then slides upward off-screen to reveal the hero.

### Hero (section `#home`)
- Dark `#09090B` background with a faint 74×74px grid that fades out radially, two warm orange blurred orbs, and a huge outlined “MM” watermark (GSAP parallax).
- Left column: eyebrow line “MUHAMMAD MURSALEEN - FULL STACK DEVELOPER” in tiny uppercase mono type; the big headline **“Turning Ideas Into Powerful Digital Experiences.”** with “Powerful” in italic orange serif; the exact description “I’m a Full Stack Developer passionate about building modern web applications, solving real-world problems, and exploring emerging technologies.”; two buttons - an orange pill **“Explore My Work”** and a ghost/outline **“Let’s Connect”**; then GitHub, LinkedIn, WhatsApp and email icons plus “Layyah, Punjab, PK”.
- Right column: the supplied portrait photo in a clean, static rounded frame with a soft orange edge, four corner brackets and a caption bar (“Muhammad Mursaleen / Full Stack Developer”). The portrait is deliberately motionless and uncluttered: no floating chips, no rotating badge and no hover zoom, so the photo stays professional and the focus stays on the person.
- Bottom strip: “Scroll to explore” with an animated line and down arrow, “Portfolio 2026”, and “Full Stack Developer”.

### Ticker strip
Immediately below the hero, a full-width infinite marquee shows “Full Stack Development ✳ Modern Web Applications ✳ Thoughtful Interfaces ✳ Real-World Problem Solving ✳ Emerging Technologies”, with soft fade masks at both edges.

### About (section `#about`, index 01)
- Heading: **“A developer shaped by curiosity and the details.”**
- Two-column layout. Left: “✳ BASED IN LAYYAH, PUNJAB”, the motto “Build with intent. Stay *curious*.”, a large italic serif signature “Mursaleen.”, a thin rule, and “Full Stack Developer · Portfolio 2026”.
- Right: the statement “I’m a Full Stack Developer focused on building modern web applications that solve real problems. I care about clean interfaces, reliable backends and the details that make a product feel effortless.” Each word animates up through a mask. Below it: “I have completed a one-year Full Stack Developer internship at Musketeers Tech.” Then three fact rows with icons - Certifications (freeCodeCamp · Responsive Web Design · Front-End Libraries), Experience (Full Stack Developer Intern, Musketeers Tech · 1 Year · Completed), and Focus (Modern web applications · Full stack development · Real-world products), each numbered 01–03.

### Skills (section `#skills`, index 02)
- Heading: **“The stack behind the *work*.”**
- A 3-column card grid (with wide cards spanning) of four spotlight cards: **Frontend** (HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js), **Backend & AI** (Node.js, Express.js, AI API Integration), **Data & ORM** (MongoDB, PostgreSQL, Supabase, Prisma), **Workflow** (Git, GitHub). Each card has a line icon, index number, short copy, and skill pills with orange dots.
- Below the heading, an infinite strip of dark rounded tiles scrolls continuously from right to left, each holding an official colored brand mark for the 15 technologies (with the name on hover). The strip has softly faded edges, pauses on hover, and sits above the skill cards like a "technologies" band.

### Experience (section `#experience`, index 03)
- Heading: **“Where the learning became *real*.”**
- One large horizontal panel with a warm glow, an “INTERNSHIP · COMPLETED” label, a “Completed” badge with a check, the Musketeers Tech orange “M” mark, the role **“Full Stack Developer Intern”**, the description “Completed a one-year full stack development internship at Musketeers Tech, gaining hands-on experience across modern web application development.”, three checked chips (Full Stack, Web Development, Modern Applications), and a right-side “Duration / 1 Year / Completed” block with a giant outlined “01” in the background.

### Featured Projects (section `#work`, index 04)
- Heading: **“Projects built to solve *real problems*.”** and the description “Three full stack builds, each focused on a different corner of the web - commerce, community and management.”
- Three large alternating cards. Each card has a custom-built browser-window mockup on one side and project content on the other, with colors per project:
  1. **Metro Mart** - Retail · Point of Sale, orange accent. Mockup: a POS screen with sidebar, search with ⌘K, category tabs, product cards (Espresso, Croissant, Orange Juice, Cold Brew, Sandwich, Cheesecake), current order #1042, subtotal/tax/total $16.96, and a “Charge” button. Features: Retail POS, Product catalogue, Checkout flow. Tech: React.js, Node.js, Express.js, MongoDB.
  2. **CampusBuzz** - Community · Student Platform, sky-blue accent. Mockup: a student social feed with sidebar navigation (Feed, Explore, Events, Messages, Notifications, Q&A), composer, tabs, a post with an upcoming event, a Q&A card, notifications, and an explore-campus map panel. Features: Student profiles, Campus exploration, Events, Messaging, Notifications, Q&A. Tech: Next.js, TypeScript, Supabase, Prisma.
  3. **HostelERP** - Management · ERP System, lime-green accent. Mockup: an admin dashboard with sidebar, occupancy 86%, 24 rooms, 312 students, a donut chart, a weekly check-ins bar chart, and a room/assignment/status table. Features: Student management, Administrative tools, Hostel operations. Tech: React.js, Node.js, PostgreSQL, Prisma.
- Each card shows features with checkmarks, tech pills, a “View on GitHub” link, a “0X / 03” counter, and follows the cursor with a soft spotlight. Below the list: “More code, experiments and repositories live on my GitHub.” and an “Explore GitHub” button.

### Certifications (section `#certifications`, index 05)
- Heading: **“Training that sharpens the *craft*.”**
- Two spotlight cards, each with the freeCodeCamp logo, issuer label, course title, short description, topic pills and a “View course” link:
  1. **Responsive Web Design** - HTML5, CSS3, Flexbox, CSS Grid and accessible, mobile-first layouts.
  2. **Front-End Development Libraries** - React, Redux, component architecture and state management.
- A closing note card: “Always learning. Currently deepening my TypeScript, Next.js and AI API skills through real product work.”

### Personal Interests (section `#interests`, index 06)
- Heading: **“What keeps me *curious*.”**
- Three full-width rows, each with an index, icon, title and description:
  1. **Reading Books** - “A steady source of new ideas, perspective and focus.”
  2. **Watching Podcasts** - “Learning from builders, thinkers and people who ask better questions.”
  3. **Playing Chess** - “A love for strategy, patience and thinking a few moves ahead.”

### Contact (section `#contact`, index 07)
- A large panel with a grid background, orange glow, and a star/asterisk line motif.
- Heading: **“Have an idea? Let’s *build it*.”** with the copy “Whether it’s a product, a collaboration or a conversation about building something meaningful on the web - my inbox is open.”
- Large email link `mursaleenchanna1@gmail.com` plus a **“Copy email”** button that switches to “Copied” with a check animation (clipboard API with fallback).
- Three info cells: WhatsApp `+92 323 3625832` (opens `wa.me`), Location “Layyah, Punjab, Pakistan”, and Email.
- Bottom: “Find me online” with GitHub, LinkedIn and WhatsApp links, plus a “Based in Layyah, Pakistan” availability dot.

### Footer
- Three columns: brand “m. Muhammad Mursaleen / Full Stack Developer” with the tagline **“Designed & Built with Passion.”**; a “Navigate” link grid (About, Skills, Experience, Work, Certifications, Contact); and “Connect” with the email and GitHub, LinkedIn, WhatsApp and email icons.
- Bottom line: “© 2026 Muhammad Mursaleen. All rights reserved.”, role, and a “Back to top” button.
- A giant outlined word **“MURSALEEN”** fills the bottom, fading downward.

### Persistent chrome
- Fixed top bar: circular portrait avatar, name, nav links with an animated active pill, and a “Let’s talk ↗” CTA. It is transparent at the top and becomes dark glass with blur/saturation after scrolling.
- Thin orange scroll-progress bar across the very top.
- Fixed left side rail with “Follow”, GitHub/LinkedIn/WhatsApp icons and a vertical line (desktop).
- A soft orange cursor glow follows the pointer (fine-pointer devices only).
- A subtle film-grain overlay across the page.
- Back-to-top button appears after 700px.

---

## 3. Languages used

| Language | Role in the project |
|---|---|
| **TypeScript (TS/TSX)** | Primary language - all React components, data, hooks and helpers are typed. `strict` mode with `noUnusedLocals` / `noUnusedParameters`. |
| **JavaScript (JSX runtime)** | JSX compiles to JavaScript for the browser; no hand-written plain `.js` source files. |
| **CSS3** | All styling is hand-written CSS (4 files, ~4,656 lines): custom properties, Grid, Flexbox, `clamp()`, gradients, masks, backdrop-filter, container queries, keyframes. |
| **HTML5** | `index.html` shell, SEO meta tags, JSON-LD, noscript fallback. |
| **JSON** | `package.json`, tsconfig, JSON-LD structured data. |
| **SVG** | Favicon, GitHub/LinkedIn/WhatsApp brand marks via `react-icons`, technology brand marks, motif graphics, grain texture. |

There is **no Tailwind CSS, no Bootstrap, no component library and no CSS-in-JS**. The UI is custom CSS. Interface icons are Lucide (SVG); technology logos and the GitHub, LinkedIn and WhatsApp brand marks come from `react-icons` (Simple Icons and Font Awesome sets).

---

## 4. Frameworks, libraries and tools

| Package | Version | Purpose |
|---|---|---|
| **React** | 19.3.1 | Component UI |
| **React DOM** | 19.3.1 | Rendering |
| **TypeScript** | 7.0.2 | Type-safe development |
| **Vite** | 8.4.2 | Dev server, bundler (Rolldown), production build |
| **@vitejs/plugin-react** | 6.3.1 | React fast-refresh/JSX transform |
| **Framer Motion** | 15.0.2 | Declarative animation: reveals, staggered text, page transitions, layout pill, springs, AnimatePresence |
| **GSAP** | 3.15.1 | ScrollTrigger-based parallax (hero watermark) and section rule drawing |
| **Lenis** | 1.3.30 | Smooth scrolling, synced to GSAP’s ticker and ScrollTrigger |
| **Lucide React** | 1.89.0 | Line icon set |
| **react-icons** | 5.7.0 | Official technology brand marks (Simple Icons) for the skills marquee, plus GitHub, LinkedIn and WhatsApp social marks |
| **@fontsource-variable/inter** | 5.3.1 | Self-hosted Inter variable font |
| **@fontsource/instrument-serif** | 5.3.1 | Self-hosted Instrument Serif (regular + italic) |
| **@types/react / @types/react-dom / @types/node** | latest | TypeScript types |

Utilities: npm scripts (`dev`, `build`, `preview`), PostCSS/Lightning CSS (via Vite) for minification, Vite’s Rolldown `codeSplitting` groups for vendor chunks.

---

## 5. Architecture and file structure

```
mursaleen-portfolio/
├─ index.html                  → SEO meta, Open Graph, Twitter, Person JSON-LD, preload
├─ package.json                → scripts + dependencies
├─ vite.config.ts              → React plugin, ES2020 build, Lightning CSS, chunk splitting
├─ tsconfig.json / tsconfig.app.json / tsconfig.node.json
├─ public/
│  ├─ profile.jpg              → portrait (1000×1268)
│  ├─ avatar.jpg               → circular navbar avatar crop (200×200)
│  ├─ favicon.svg              → “M” monogram with orange dot
│  └─ robots.txt
└─ src/
   ├─ main.tsx                 → React root + font/style imports
   ├─ App.tsx                  → preloader state, Lenis/GSAP init, section composition
   ├─ data/portfolio.ts        → single source of truth for all content
   ├─ assets/profile.jpg
   ├─ hooks/
   │  ├─ useSmoothScroll.ts    → Lenis + GSAP ticker integration
   │  └─ useActiveSection.ts   → IntersectionObserver for nav highlighting
   ├─ lib/scroll.ts            → Lenis singleton, scrollToSection, scrollToTop
   ├─ components/
   │  ├─ layout/               → Preloader, Navbar, Footer, Ticker, SideRail,
   │  │                          ScrollProgress, CursorGlow, BackToTop, GsapEffects
   │  ├─ sections/             → Hero, About, Skills, Experience, Projects,
   │  │                          Certifications, Interests, Contact
   │  ├─ projects/             → ProjectMockups (POS / community / ERP UI)
   │  └─ ui/                   → Reveal, TextReveal, SectionHeading, SpotlightCard,
   │                              Magnetic, Marquee, SocialLinks, BrandIcons
   └─ styles/
      ├─ base.css              → design tokens, reset, typography, buttons, primitives
      ├─ layout.css            → preloader, nav, chrome, ticker, footer
      ├─ sections.css          → hero, about, skills, experience, certifications, interests, contact
      └─ projects.css          → project cards + all three mockups
```

**Scale:** 28 `.tsx` files (~2,081 lines), 5 `.ts` files (~300 lines), 4 `.css` files (~4,656 lines) - roughly **7,000 lines total**.

---

## 6. Design system

### Color tokens
| Token | Value | Usage |
|---|---|---|
| `--bg` | `#09090B` | Page background |
| `--bg-soft` | `#0B0B0D` | Slight elevation |
| `--card` | `#18181B` | Cards/surfaces |
| `--card-deep` | `#101012` | Deeper panels |
| `--text` | `#F4F4F5` | Primary text |
| `--text-soft` | `#D4D4D8` | Softer body text |
| `--muted` | `#A1A1AA` | Secondary text |
| `--dim` | `#85858F` | Labels, meta (checked for contrast) |
| `--accent` | `#FF7A1A` | Orange brand accent |
| `--accent-bright` | `#FF9142` | Hover/highlight |
| `--line` | `rgba(244,244,245,0.08)` | Hairline borders |
| `--line-strong` | `rgba(244,244,245,0.14)` | Stronger borders |

Per-project accents: Metro Mart `#FF7A1A`, CampusBuzz `#67C8FF`, HostelERP `#B7E36B`.

### Typography
- **Inter Variable** - body, headings, UI. Headings use tight negative letter-spacing (`-0.04em` to `-0.05em`), weights 450–600.
- **Instrument Serif 400 + Italic** - editorial accents (the italic orange words “Powerful”, “curious”, “real problems”, “build it”), the signature, and the “m.” monogram.
- **System monospace** - tiny uppercase labels, indexes, metadata (`9–10px`, `0.17–0.2em` letter-spacing).
- Fluid type via `clamp()` throughout (e.g. hero `2.55rem → 5rem`, section titles scale with viewport).

### Layout tokens
- Container `1240px`, horizontal padding `32px`.
- Section padding `clamp(88px, 11vw, 150px)`.
- Radii: `10px / 18px / 26px / 34px`.
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (out) and `cubic-bezier(0.76, 0, 0.24, 1)` (in-out).
- Focus ring: 2px orange with 4px offset; orange text selection.

---

## 7. UI/UX patterns

- **Fixed glass navigation** with three-part grid (brand / centered links / CTA), scroll-state blur, active-section highlight that slides between links with Framer Motion `layoutId`, and a full-screen mobile menu that reveals via `clip-path` with staggered links.
- **Clear section rhythm:** numbered eyebrow (01–07), hairline rule, label, large two-part title with italic orange emphasis, supporting description, then content.
- **Spotlight cards:** every card tracks the pointer and paints a soft radial highlight via CSS custom properties (`--mx`, `--my`).
- **Magnetic buttons:** primary CTAs translate slightly toward the cursor using spring physics.
- **Text reveals:** About statements and headings animate word-by-word through overflow masks.
- **Progressive disclosure / feedback:** copy-email button swaps to “Copied” with animated check + screen-reader announcement; back-to-top appears only after scrolling; nav CTA is always visible.
- **Project cards:** alternating media/content sides, hover zoom on the mockup, per-project accent color, feature checklists, technology pills, GitHub link, index counters.
- **Micro-details:** corner brackets on the portrait, star separators, oversized outlined numerals (“01”, “MURSALEEN”), subtle grain, warm radial glows, and hairline borders instead of heavy shadows.
- **No fake content:** no invented statistics, testimonials, or company history; project links point to the real GitHub profile.

---

## 8. Motion and interaction inventory

1. **Preloader:** rAF-driven 0–100% counter (1.35s), brand reveal, upward exit.
2. **Hero intro:** staggered fade/slide for eyebrow, description, buttons and meta; headline lines rise through masks. The portrait stays static for a calm, professional first impression.
3. **Magnetic buttons:** pointer-following spring translation.
4. **Scroll reveals:** reusable fade + translate-Y on view, once only, with configurable delay/distance.
5. **Word text reveals:** per-word masks, 28ms stagger, 0.7s ease-out.
6. **GSAP parallax:** hero “MM” watermark moves 16% with scroll (scrubbed).
7. **Section rule draw:** GSAP scales each heading rule from 0 to 1 on enter.
8. **Nav:** hide/reveal on load, glass on scroll, sliding active pill, mobile clip-path menu.
9. **Scroll progress:** spring-smoothed scaleX bar.
10. **Cursor glow:** spring-following radial light, desktop only.
11. **Spotlight hover:** pointer-based radial highlight on cards.
12. **Marquees:** duplicated track, CSS translate loop; hero ticker and skills strip.
13. **Skills strip:** continuous colored-logo marquee that pauses on hover and calms down for reduced motion.
14. **Copy email:** icon/text swap with AnimatePresence.
15. **Back to top:** fade/scale in after 700px, Lenis-powered scroll.

**Reduced motion:** `prefers-reduced-motion` is respected across Lenis (disabled), Framer Motion (`useReducedMotion`), GSAP effects, cursor glow and reveals; animations collapse to near-instant rather than being removed.

---

## 9. Responsive behavior

- **Desktop (>1024px):** two-column hero, 3-column skills grid, alternating project rows, 3-column footer, side rail visible.
- **≤1120px:** tighter hero/about columns; contact info becomes 2×2.
- **≤1024px:** hero stacks to one column; project cards stack (mockup above content); certifications/contact adjustments.
- **≤920px:** desktop nav hidden, hamburger + full-screen mobile menu; side rail hidden.
- **≤768px:** skills and contact grids collapse further; project feature lists wrap; footer stacks.
- **≤560/520px:** single-column skills, contact info and certification cards; mockups simplify via **container queries** (`@container (max-width: 430px)` and `330px`).
- **≤400px:** final micro-adjustments.
- Touch devices: cursor glow and pointer-only effects disabled; tap targets remain full-size.

---

## 10. Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and `aria-labelledby` on every section.
- Skip-to-content link.
- Visible orange `:focus-visible` outlines.
- `aria-current="page"` on the active nav link; `aria-expanded` / `aria-controls` on the mobile menu; Escape closes it.
- Screen-reader-only text for icon-only links and the decorative text reveal (no clipped-text duplication).
- Live region for the copy-email confirmation.
- Decorative visuals marked `aria-hidden`.
- Contrast corrected to pass WCAG AA.
- **Lighthouse (production build): Accessibility 100, Best Practices 100, SEO 100.**

---

## 11. SEO and metadata

- Title: “Muhammad Mursaleen - Full Stack Developer”.
- Meta description, keywords, author, `robots: index, follow`, theme color `#09090B`, dark color scheme.
- Open Graph (`profile` type, title, description, image `profile.jpg` 1000×1268, alt, locale, first/last name).
- Twitter card (`summary`) with title, description and image.
- **Person JSON-LD** with name, job title, email, phone, location, GitHub/LinkedIn `sameAs`, and all 15 known skills.
- SVG favicon, Apple touch icon, profile image `preload` with high fetch priority.
- `robots.txt` allows all crawling; sitemap intentionally omitted until a production domain exists.
- `noscript` fallback with name, role and email.
- Note for deployment: set an absolute `og:image` URL once the domain is known.

---

## 12. Build and performance

Production build (Vite 8 / Rolldown) with vendor code-splitting:

| Bundle | Size | Gzip |
|---|---|---|
| `react` (React + React DOM) | 218.34 kB | 68.15 kB |
| `motion` (Framer Motion) | 161.17 kB | 56.32 kB |
| `gsap` (GSAP core + ScrollTrigger) | 113.39 kB | 44.53 kB |
| `index` (app code) | 95.14 kB | 26.07 kB |
| CSS | 78.18 kB | 15.27 kB |
| runtime | 0.59 kB | 0.35 kB |

- TypeScript build is strict and passes with `tsc -b`.
- Fonts are self-hosted `.woff2` via Fontsource (Inter + Instrument Serif) - no Google Fonts request.
- The portrait is preloaded and served with explicit width/height to avoid layout shift.
- Output is a static `dist/` folder, deployable to Vercel, Netlify, GitHub Pages or Cloudflare Pages with no server.
- No analytics, cookies, third-party scripts or tracking.

---

## 13. Content facts shown on the site

- **Name:** Muhammad Mursaleen - Full Stack Developer.
- **Location:** Layyah, Punjab, Pakistan.
- **Email:** mursaleenchanna1@gmail.com · **WhatsApp:** +92 323 3625832.
- **GitHub:** github.com/MURSALEENCHANNA · **LinkedIn:** linkedin.com/in/muhammad-mursaleen-a2bb89374.
- **Certifications:** freeCodeCamp - Responsive Web Design and Front-End Development Libraries.
- **Experience:** Full Stack Developer Intern at Musketeers Tech, 1 year, completed.
- **Skills:** HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, MongoDB, PostgreSQL, Supabase, Prisma, Git, GitHub, AI API Integration.
- **Projects:** Metro Mart (retail POS), CampusBuzz (student community platform), HostelERP (hostel management/ERP).
- **Interests:** Reading Books, Watching Podcasts, Playing Chess.
- **Footer tagline:** “Designed & Built with Passion.”

---

## 14. How it runs

```bash
npm install
npm run dev      # Vite dev server with HMR
npm run build    # tsc -b && vite build → static dist/
npm run preview  # serve the production build
```

All editable content (copy, links, projects, skills, certifications, interests, tagline) is centralized in `src/data/portfolio.ts`.

---

## 15. Honest notes

- The **project technology stacks were inferred** (they were not supplied): Metro Mart → React/Node/Express/MongoDB; CampusBuzz → Next.js/TypeScript/Supabase/Prisma; HostelERP → React/Node/PostgreSQL/Prisma. They can be edited in one place.
- Project “View on GitHub” links point to the GitHub profile because individual repository URLs were not provided.
- Project previews are **original CSS/SVG mockups**, not screenshots or stock images.
- There is no contact form/backend; contact is handled with `mailto:`, WhatsApp (`wa.me`) and copy-to-clipboard.
- The site has no fabricated testimonials, statistics or employers.
