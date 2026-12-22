# AKIB HASAN — Personal Portfolio

Personal portfolio for **Md. Akib Hasan** — Founder, Creative Director & Marketing Professional based in Dhaka, Bangladesh.

Designed in a **Tactile Broadsheet × Spatial Darkroom** hybrid direction using strictly three core pigments (**Obsidian `#141416`**, **Limestone `#E8E1D6`**, **Black Cherry `#70263D`**) and a disciplined three-font system (**Playfair Display**, **Manrope**, **IBM Plex Mono**).

---

## Sections

| Index | Section | Surface Polarity |
| --- | --- | --- |
| 00 | Broadsheet Hero & Masthead | Limestone |
| 00.B | Spatial Darkroom Helix (8 personal frames, GPU CSS 3D + reduced-motion contact sheet) | Obsidian |
| 01 | About / Personal Identity | Limestone |
| 02 | Bugichugi Studio (Creative Agency) | Black Cherry |
| 03 | Venture Ecosystem (Bugichugi Studio & Bugichugi POS product) | Limestone |
| 04 | Selected Projects & Case Study Monograph Viewer (6 projects) | Limestone / Obsidian Modal |
| 05 | Fieldwork Archive (12 photographs, 3 categories, Plates/Ledger toggle, `<dialog>` lightbox) | Obsidian |
| 06 | Career Timeline (3 roles) | Limestone |
| 07 | Methodology (Research → Strategy → Execution → Growth) | Black Cherry |
| 08 | Capabilities (5 capability clusters) | Limestone |
| 09 | Field Notes (In Development) | Limestone |
| 10 | Education & Credentials (BBA IUB, 3 certifications, 2 languages) | Limestone |
| 11 | Contact Room (Direct WhatsApp inquiry form + Colophon) | Obsidian |

---

## Local Development

Requirements: **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Scripts

- `npm run dev` — Starts the Express + Vite middleware dev server on port 3000.
- `npm run lint` — Runs TypeScript type checking (`tsc --noEmit`).
- `npm run build` — Produces the optimized production bundle in `dist/`.
- `npm run start` — Serves the built SPA in production via Express (`server.ts`).

---

## Contact Form (Direct WhatsApp)

The Contact Room form uses zero third-party backend services, zero API keys, and zero external form trackers:

1. Validates **Name** (required), **Email** (required), **WhatsApp** (optional), **Inquiry Type** (required), and **Message** (required).
2. Builds a URL-encoded plain-text message containing all five field values.
3. Opens `https://wa.me/8801973566276?text=...` addressed to the verified WhatsApp Business number (`+8801973566276`).
4. Displays a review-before-send panel with fallback **Open WhatsApp**, **Copy message**, and **Clear form** actions—never claiming delivery before the visitor manually sends the message.

---

## Project Structure

```text
├── public/
│   ├── assets/             # 23 original verified portfolio images (unmodified)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/         # 13 exhibition chapters, Header, Index, Monograph, ui/SafeMedia
│   ├── data/
│   │   ├── portfolio.config.ts   # Active typed content configuration
│   │   └── portfolio.ts          # Migrated original reference backup
│   ├── lib/motion.ts       # GSAP + ScrollTrigger helpers & reduced-motion hook
│   ├── types/portfolio.ts  # Strict TypeScript schema
│   ├── App.tsx
│   ├── index.css           # Tailwind v4 theme tokens & surface polarity system
│   └── main.tsx
├── index.html              # SEO, OG/Twitter cards, fonts, preload, JSON-LD
├── server.ts               # Lightweight Express server for dev/production SPA serving
├── vercel.json             # SPA rewrites, security headers, immutable asset cache
└── vite.config.ts
```

---

## Deployment (Vercel)

1. Push this project to your chosen repository or import it directly into Vercel.
2. Vercel automatically detects `vercel.json`:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. No environment variables or secrets are required.
4. Confirm `https://akibhasan.vercel.app/` serves the SPA, `/robots.txt`, `/sitemap.xml`, and `/assets/*` with HTTP `200`.

---

## Notes & Asset Integrity

- All 23 original images in `public/assets/` are preserved unmodified.
- No Google Forms, Google Apps Script, Three.js, or external telemetry libraries are included.
- Reduced motion (`prefers-reduced-motion: reduce`) automatically replaces the 3D Helix scroll stage with a calm static 8-frame contact sheet and disables animated transitions.
