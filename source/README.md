# Joanna Carrión Pérez — Portfolio

Personal portfolio built with Next.js (static export) and Tailwind CSS, in Spanish and English.

Live: https://joanna20carrion.github.io/Mi-Portafolio/

## Edit the content

All text lives in two files. Change them; the design updates by itself.

- `content/es.ts` — Spanish
- `content/en.ts` — English
- `content/links.ts` — email, LinkedIn, GitHub, CV, repository and publication links

Anything still missing is marked `[PENDIENTE]` / `[PENDING]`.

- Photo: put it in `public/` and replace the placeholder block in `components/sections/Hero.tsx`.
- CV: replace `public/cv/CV_Joanna_Carrion_Perez.pdf`.

## Run and build

```bash
npm install
npm run dev                                         # http://localhost:3000
NEXT_PUBLIC_BASE_PATH=/Mi-Portafolio npm run build  # static site in out/
```
