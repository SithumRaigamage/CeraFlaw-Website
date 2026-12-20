# CeraFlaw Website

Marketing site for [CeraFlaw](https://github.com/SithumRaigamage/CeraFlaw), AI visual
inspection for ceramic tiles, aimed at Sri Lankan tile manufacturers.

Live: <https://sithumraigamage.github.io/CeraFlaw-Website/>

## Related project

The product itself (Python backend and Flutter app) lives in the sibling repository:

- Local: `../CeraFlaw`
- GitHub: <https://github.com/SithumRaigamage/CeraFlaw>

The site reuses the product's brand: colour tokens from
`CeraFlaw/frontend/lib/src/theme/app_theme.dart` (mirrored in `src/theme/tokens.ts`),
the app mark from `CeraFlaw/frontend/tool/brand/`, the marble texture from
`CeraFlaw/frontend/assets/`, and screenshots from `CeraFlaw/docs/design/previews/`.
When those change in the product, copy them into `public/` here.

## Stack

- Vite, React 19 and TypeScript
- Tailwind CSS 4
- three.js through @react-three/fiber and @react-three/drei for the 3D scenes
- GSAP ScrollTrigger and Lenis for scroll-driven animation
- Archivo variable font (self-hosted with Fontsource)

## Develop

Needs Node.js 20.19 or later.

```bash
npm install
npm run dev       # http://localhost:5173/CeraFlaw-Website/
npm run build     # type-check and build to dist/
npm run preview   # serve dist/ at http://localhost:4173/CeraFlaw-Website/
```

## Layout

```text
src/
  App.tsx              page order
  sections/            one file per page section (Hero, HowItWorks, Pricing, ...)
  three/               3D scenes: TileConveyor (hero), Pipeline (how it works),
                       DefectTile (defect classes), TileParts (shared geometry)
  components/          hooks, icons, viewfinder frame, smooth scrolling
  theme/tokens.ts      brand colours and links
public/
  assets/              team photos and partner logo
  brand/ screens/ textures/   copied from the CeraFlaw repo
  og-image.png         social preview (a 1200x630 capture of the hero)
legacy/                the 2024 static site, kept for reference
```

## Accessibility and performance

- `prefers-reduced-motion` stops the 3D animation, smooth scrolling and the pinned scroll section.
- Without WebGL, the 3D scenes fall back to product screenshots.
- three.js loads lazily with the 3D scenes; the first load is about 140 KB of gzipped JS.
- Defect classes and verdicts always pair colour with a shape and a word.

## Deploy

`.github/workflows/deploy.yml` builds the site and deploys `dist/` to GitHub Pages on
every push to `main`. The repository's **Settings > Pages > Source** must be set to
**GitHub Actions**.

## Partner

CeraFlaw was developed in partnership with Macksons Tiles Lanka (Pvt) Ltd (Macktiles).
The Macktiles logo belongs to them and is used to credit the partnership.
