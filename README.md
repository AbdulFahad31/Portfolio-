# Abdul Fahad M — Software Developer Portfolio

Editorial dark portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, styled in the **Blackridge Editorial Dark ("Jet Black / Smoke Grey / Cherry Red")** aesthetic.

---

## Design System & Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS (`tailwind.config.ts`) + CSS variables (`app/globals.css`)
- **Palette**:
  - Jet Black `#0B0B0C` (primary canvas)
  - Raised Surface `#121214` / Card `#17171A`
  - Hairline Borders `rgba(255, 255, 255, 0.08)`
  - Primary Text `#F5F5F6`
  - Smoke Grey `#8A8D93` (secondary text, muted UI, headline contrast)
  - Cherry Red `#C8102E` (hover `#E0203F`, pressed `#A50D25` — sharp accent)
- **Typography**: `Inter` via `next/font/google` (light `300` display headlines with tight `-0.03em` tracking; system monospace reserved for compact metadata labels)
- **Motion**: Framer Motion scroll reveals (`FadeUp`, `StaggerGroup`), slow-drifting CSS atmospheric fog, and `prefers-reduced-motion` support
- **UI Primitives (`components/ui/`)**: `Button`, `Pill`, `SectionHeading`, `Card`, `Container`, `Motion`

---

## Sections Included

1. **Navbar (`Navbar`)**: Sticky blurred-glass navigation bar with red chevron brand mark, muted links, solid light pill CTA, and full-screen mobile drawer.
2. **Hero (`Hero`)**: Atmospheric radial/fog backdrop with film grain, angular SVG silhouette traced by a thin Cherry Red rim-light, high-contrast B&W portrait blended into the fog, light editorial headline, pill CTAs, outlined social icon buttons, and bottom stats strip.
3. **About (`About`)**: Two-column editorial layout with narrative on the left and hairline-separated academic spec list on the right.
4. **Skills (`Skills`)**: Categorized grid with outlined Smoke Grey pill chips that highlight in Cherry Red on hover.
5. **Experience (`Experience`)**: Vertical timeline with thin hairline rail, Cherry Red node dots, and impact metrics highlighted in red.
6. **Featured Projects (`Projects`)**: Large cinematic cards for **AmpTrail**, **ForensiAI**, and **RoadCare**, each paired with its custom animated visual recolored to Jet Black / Smoke Grey / Cherry Red, plus a clean archive table for **Medovate** and a GitHub link.
7. **Problem Solving (`ProblemSolving`)**: Four consistent cards for **LeetCode**, **CodeChef**, **GeeksforGeeks**, and **SkillRack (Verified)** featuring Smoke Grey / Cherry Red distribution bars.
8. **Contact (`Contact`)**: Direct communication channels with one-click email copy alongside a clean contact form with red focus rings and a Cherry Red pill submit button.
9. **Footer (`Footer`)**: Minimal top-bordered footer with quick links, palette token swatch detail, and an outlined `Back to top` pill button.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production Build & Verification

```bash
# Create an optimized production build
npm run build

# Start the production server
npm start
```

---

## Deploy to Vercel

Deploy directly with Vercel CLI or by pushing to GitHub:

```bash
npx vercel
```
