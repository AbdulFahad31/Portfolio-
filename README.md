# Abdul Fahad M — Software Developer Portfolio

Production-ready, bespoke developer portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed with the **Option A: "Engineer's Terminal"** aesthetic.

---

## Technical Stack & Architecture

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS (Dark Terminal theme `#0A0A0B`, Signal Green `#39FF88`, Electric Cyan `#2DE2E6`)
- **Typography**: Monospace-first (`JetBrains Mono` via `next/font/google`)
- **Visual Effects**: Custom SVG/Canvas animations, CRT scanline overlay, 1px technical grid, duotone matrix photo treatment with HUD reticle container
- **Deployment**: Zero-config deployment to Vercel

---

## Sections Included

1. **Top Terminal Bar (`Navbar`)**: Live IST clock, system status, responsive navigation drawer, quick message dispatch button.
2. **Hero (`Hero`)**: Identity, literal first-person technical overview, status indicator, verified social profile matrix, and a duotone matrix scanline engineer ID frame.
3. **About (`About`)**: Concrete technical background (B.E. CSE @ SREC, CGPA 8.15), system specification manifest, and core architectural pillars.
4. **Skills Matrix (`Skills`)**: High-density engineering stack organized across Languages, Frameworks, Cloud & Backend, Databases, AI/Multi-Agent Systems, Tools, and Computer Science Foundations.
5. **Experience Timeline (`Experience`)**: Git-log styled deployment history with commit hashes, production metrics, and concrete contributions from internships.
6. **Featured Projects (`Projects`)**: Exactly 3 featured projects, each featuring a bespoke, interactive inline SVG/Canvas animation:
   - **AmpTrail**: Animated battery charging fill (0→100%), power wattage telemetry, Mapbox mini-map route with animated vehicle blip, and RBAC slot lock toggle.
   - **ForensiAI**: Vertical laser scanner, drifting anomaly bounding box, CrewAI 4-agent node mesh with pulsing data packets, and live CLI typing log.
   - **RoadCare**: Asphalt surface defect wireframe with animated object-detection bounding box, Gemini 2.5 Flash inference readout, bouncing GPS pin, and severity gauge.
   - **More Projects**: Manifest table with Medovate and link to GitHub.
7. **Competitive Programming & Problem Solving (`ProblemSolving`)**: 4 completely distinct interactive modules for LeetCode, GeeksforGeeks, CodeChef, and SkillRack (with verified 375+ solved transcript metrics and language distribution bar).
8. **Contact Console (`Contact`)**: Terminal message dispatch console, one-click email copy, direct communication links (Email, Phone, LinkedIn, GitHub, LeetCode), and location metadata.
9. **Footer (`Footer`)**: Directory structure links, system uptime/status, and back-to-top terminal button.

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
