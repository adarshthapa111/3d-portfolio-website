# Adarsh Thapa — Portfolio (v2: "Tamghas to Kathmandu")

A fast, hand-built portfolio in **React + TypeScript + Vite**. The page follows one journey,
from home in Tamghas, Gulmi, through school and college to work in Kathmandu: every section
is a stop, and a journey rail tracks where you are as you scroll.

The design is light and editorial, and draws on Nepal: an ink drawing of the view from home
(Tamghas, Resunga and Dhaulagiri), lungta prayer flags in their five element colours,
generated mandalas, a stupa for education, crossed khukuris and the double pennant for the
work "campaigns", and Nepali words in Devanagari on every section.

No WebGL, no 3D models: all the art is SVG and CSS, generated in code.

> The first version (one Three.js scene) is kept on `main` and under the tag `v1-3d`.

## Requirements

- **Node 18+** (this machine uses nvm — run `nvm use 20` first).

## Commands

```bash
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # type-check, build, and prerender every page into dist/
npm run preview   # preview the production build locally
npm run cv        # print scripts/cv/cv.html to public/Adarsh_Thapa_CV.pdf (needs Google Chrome)
```

## Editing the content

Everything the site says lives in **`src/data/profile.ts`**: bio, work, education,
projects, skills and contact. Edit that file, not the components.

The journey's stops (section ids, nav labels, Nepali words, places) live in
**`src/data/journey.ts`**. Section order in `App.tsx` must match the order there.

CareerKyt's traffic figures (`careerkyt.traffic` in `profile.ts`) are a snapshot of the
numbers CareerKyt publishes at careerkyt.com/advertise. Refresh them from that page when
you update the site, and update `period` to match.

The **CV** behind "Download CV" is `scripts/cv/cv.html`. Edit it, run `npm run cv`, and
commit the new `public/Adarsh_Thapa_CV.pdf`. Keep its figures in step with `profile.ts`.

## Pages

Pages are listed in **`src/routes.ts`**: `/` (the journey) and `/careerkyt` (the full
CareerKyt case study; the home page shows a summary that links to it). `npm run build`
renders each one to HTML (`scripts/prerender.mjs`), which is also where a new page gets its
own title, description, canonical URL, share image and structured data. Add it to
`public/sitemap.xml` too, and to the rewrites in `vercel.json`.

Share images (1200×630) are `public/og.png` (home) and `public/og-careerkyt.png`. When
CareerKyt's numbers change, remake the second one so it doesn't show old figures.

## How it's organised

```
src/
  data/
    profile.ts          all the content
    journey.ts          the journey: one stop per section, with its Nepali word and place
  styles/global.css     design tokens (colours, type, spacing) + base styles
  styles/fonts.css      the three fonts, served from public/fonts (no Google Fonts request)
  lib/                  small helpers: seeded random, formatting, in-view hooks
  components/
    ui/                 reusable building blocks
      Mandala           generated mandala (presets: lotus, sun, mark); can spin
      MountainRange     layered, seeded Himalayan ridges with snow lines (or hand-placed summits)
      Skyline           a ridge drawn as an ink line, with labelled points (the hero's view from home)
      PrayerFlags       a string of lungta that sways in the wind
      Khukuri           one khukuri, or two crossed
      FlagCard/FlagLine cards that hang from a rope like prayer flags
      Section           section wrapper + journey-marker heading + Devanagari watermark
      BrowserFrame      a browser window around a screenshot
      TrendChart        one series over time, with hover/keyboard readout and a table view
      BarList           ranked horizontal bars
      Tag, Button, Icon, StatGrid, Reveal, FlagMark, CopyButton, LocalTime, DevaText
    layout/             Navbar (two floating cards), JourneyRail, Footer
    sections/           Hero, About, Education, Experience (with the Breadcrumb case study),
                        Projects (+ CareerKyt summary, early builds folded away), Skills, Contact
  pages/CareerKytPage   /careerkyt
  routes.ts             which component renders which path
scripts/
  prerender.mjs         renders every page to HTML after the build
  cv/                   the CV, as HTML, and the script that prints it to PDF
```

Every component reads colours from the tokens in `global.css`, so retheming happens there.
Decorative animation (flags, mandalas) pauses while off screen and switches off entirely
for people who ask their system for reduced motion.

## Deploy

`npm run build` produces a static `dist/` folder. Vercel auto-detects Vite; `vercel.json`
only makes sure `/careerkyt` serves its prerendered page.
