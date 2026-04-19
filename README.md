# Lider Pro

A professional real estate services platform for Azerbaijan, built with Angular 21. The site presents Lider Pro's property sales, valuation, and strategic consulting offerings to investors and corporate clients.

## Overview

Lider Pro has operated in Azerbaijan's real estate market since 2009. This web application serves as the company's digital presence, showcasing services, partners, and client testimonials — with content in Azerbaijani.

**Key stats displayed:** 15+ years of experience, 500+ properties sold, 320+ clients served, 50+ partners.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, stats, service cards, partners carousel |
| `/about` | Company history and values |
| `/missions` | Six core mission statements |
| `/partners` | Partner organization showcase |
| `/customers` | Client testimonials and case studies |
| `/contact` | Contact form with validation |

## Tech Stack

- **Angular 21** — standalone components, no NgModules
- **TypeScript 5.9** — strict mode enabled
- **SCSS** — component and global styles
- **Tailwind CSS** — utility classes via CDN
- **AOS** — scroll-triggered animations
- **Vitest** — unit testing

## Getting Started

**Prerequisites:** Node.js 20+, npm 11+

```bash
# Install dependencies
npm install

# Start development server
npm start
# → http://localhost:4200
```

## Scripts

```bash
npm start         # Dev server with hot reload
npm run build     # Production build → dist/
npm run watch     # Build in watch mode (development config)
npm test          # Run unit tests with Vitest
```

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── header/          # Fixed nav with scroll detection + mobile menu
│   ├── pages/
│   │   ├── home/
│   │   ├── about/
│   │   ├── missions/
│   │   ├── partners/
│   │   ├── customers/
│   │   └── contact/
│   ├── app.ts               # Root component
│   ├── app.routes.ts        # Route definitions
│   └── app.config.ts        # Bootstrap config
├── styles.scss              # Global styles
└── index.html
```

## Design Tokens

| Token | Value | Usage |
|---|---|---|
| Navy | `#0D1F3C` | Primary background, headings |
| Gold | `#C8A855` | Accent, highlights, CTA |
| Off-white | `#F8F9FA` | Section backgrounds |

Fonts: **Playfair Display** (headings) + **Inter** (body) via Google Fonts.

## Build Output

```bash
npm run build
# Artifacts written to dist/lider-pro/browser/
```

Production build enables Angular's default optimization (tree-shaking, minification, differential loading).
