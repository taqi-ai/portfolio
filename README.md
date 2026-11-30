# Portfolio: taqi-ai.vercel.app

Personal portfolio of **Mohd Taqi Abbas Haideri**, AI/ML and full-stack developer (B.Tech CSE, AI and ML, Chandigarh University). National 3rd at HacXLerate 2026.

**Live: [taqi-ai.vercel.app](https://taqi-ai.vercel.app)**

## Highlights

- **Five tabbed pages** (Home, Journey, Work, Stack, About) driven by a single typed content file, so updating the site means editing data, not components.
- **3D ID badge** on a physics lanyard in the hero (Three.js), with five colour themes.
- **Real data in the visuals:** the hero map is Lucknow's real road network, exported from the Overture Maps data of [Lucknow Lens](https://github.com/taqi-ai/Lucknow-LENS).
- **Fast:** Vite build in about a second, WebP images, Vercel preview URLs for every branch.

## Edit the content

The site has five tabbed pages (Home, Journey, Work, Stack, About) and almost everything you see lives in one file: [`src/content.ts`](src/content.ts).

- **Milestones** (the tabbed timeline): the `milestones` array. Add a new object at the end and it becomes the newest tab.
- **Projects**: `projects` (one tab each on the Work page, with a gallery).
- **Skills**: `skillGroups` (tabs on the Stack page, each skill lists where it was used).
- **ID badge** (3D lanyard in the hero): `public/img/badge-front.jpg`, `badge-back.jpg`, `badge-strap.png`.
- **Résumé**: replace `public/Mohd_Taqi_Abbas_Haideri_Resume.pdf` (the public copy has no phone number).
- **Images**: put `.webp` files in `public/img/` and reference them as `/img/name.webp`.

## Deploy

Every push to `main` deploys automatically on Vercel (build takes about a second, the whole deploy usually 20 to 40 seconds). Pull requests and other branches get their own preview URLs.

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
```

## Stack

React 19, TypeScript, Vite, React Router, Tailwind CSS v4, Motion, Three.js, Lenis smooth scroll, Phosphor icons, Simple Icons, and React Bits components (Lanyard, Topography, TextPressure, RotatingText, ShinyText, SpotlightCard, TiltedCard, GlareHover, Magnet, ClickSpark). The hero map is Lucknow's real road network, exported from [Terralyt Lucknow](https://terralyt.onrender.com)'s Overture Maps data.
