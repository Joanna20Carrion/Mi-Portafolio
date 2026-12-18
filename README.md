# Joanna Carrión Pérez — Portfolio

Live: https://joanna20carrion.github.io/Mi-Portafolio/ (Spanish) and https://joanna20carrion.github.io/Mi-Portafolio/en/ (English)

## How this repository is organized

- `source/` — the site's source code (Next.js + Tailwind CSS). Edit the content in `source/content/es.ts` and `source/content/en.ts`.
- Everything else at the root is the built site that GitHub Pages serves. Do not edit it by hand.

## Update the site

```bash
cd source
npm install
NEXT_PUBLIC_BASE_PATH=/Mi-Portafolio npm run build
cp -r out/. ..        # copy the built site to the repository root
```

Then commit and push to `main`.
