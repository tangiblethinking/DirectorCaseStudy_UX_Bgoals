# Plexus Worldwide — UX Strategy Case Study

Portfolio case study built with Vite + React. Designed by Christopher Kaye.

## Stack
- **Vite 5** — build tooling
- **React 18** — component framework
- **Vanilla CSS** — no CSS-in-JS, design tokens via CSS custom properties
- **Google Fonts** — DM Sans + DM Serif Display + Material Symbols Rounded (filled)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview   # preview production build locally
```

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2 — GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select the repo
4. Framework: **Vite** (auto-detected)
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click Deploy

Vercel will auto-deploy on every push to `main`.

## Project Structure

```
src/
├── assets/
│   └── plexus-logo.png
├── components/
│   ├── Nav.jsx          — sticky nav, progress bar, active section tracking
│   ├── Hero.jsx         — parallax hero, animated revenue curve canvas
│   ├── Impact.jsx       — animated metric counters
│   ├── Context.jsx      — revenue pillars with slide-out drawers
│   ├── Research.jsx     — data sources, funnel visualization
│   ├── Problems.jsx     — 5 systemic findings with UX law tooltips
│   ├── Strategy.jsx     — 3 strategic priorities
│   ├── Outcomes.jsx     — before/after chart, lifecycle counter
│   ├── Roadmap.jsx      — phase 2 initiatives, closing quote
│   ├── Footer.jsx       — navigation + attribution
│   ├── Tooltip.jsx      — fixed-position tooltip (never clipped)
│   └── Drawer.jsx       — slide-out side drawer
├── hooks.js             — useScrollReveal, useCounter, useScrollProgress, useActiveSection
├── App.jsx
├── main.jsx
└── index.css            — design tokens, global styles
```

## Customization

All design tokens are in `src/index.css` under `:root`. To update colors, spacing, or typography, edit those variables.

To update your name/title, search for "Christopher Kaye" across the components.
