<p align="center">
  <a href="https://joanna20carrion.github.io/Mi-Portafolio/">
    <img src="og.png" alt="Joanna Carrión Pérez: data, energy and AI" width="820">
  </a>
</p>

<h1 align="center">Joanna Carrión Pérez</h1>

<p align="center">
  Electronic engineer working on data, business intelligence and applied AI for the power sector.<br>
  Supervisor at Osinergmin. Master’s student in Renewable Energy (UNI) and Data Science (UNSA).
</p>

<p align="center">
  <a href="https://joanna20carrion.github.io/Mi-Portafolio/"><img alt="Portfolio in Spanish" src="https://img.shields.io/badge/Portafolio-Español-f0b43c?style=for-the-badge&labelColor=0a1214"></a>
  <a href="https://joanna20carrion.github.io/Mi-Portafolio/en/"><img alt="Portfolio in English" src="https://img.shields.io/badge/Portfolio-English-f0b43c?style=for-the-badge&labelColor=0a1214"></a>
  <a href="https://www.linkedin.com/in/joanna-carrion-perez/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-joanna--carrion--perez-74c7cc?style=for-the-badge&labelColor=0a1214"></a>
  <a href="mailto:joannacarrion14@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-joannacarrion14%40gmail.com-74c7cc?style=for-the-badge&labelColor=0a1214"></a>
</p>

---

## About this site

My personal portfolio, in Spanish and English. It brings together:

| Section | What you’ll find |
|---|---|
| About | Who I am, what I work on and where I’m heading |
| Experience | Osinergmin, Xplora Technology, LACNIC, University of Alberta and CTIC-UNI |
| Education | Master’s programs at UNI and UNSA, BSc in Electronic Engineering at UPC (top 10%) |
| Skills | Power BI, SQL, Python, machine learning, SCADA and power-sector data |
| Projects | Energy data from COES, dashboards, machine learning and computer vision |
| Publications | Five co-authored articles and book chapters, including IEEE and Scopus-indexed work |
| Certifications | Scholarships and programs such as ELAP, Yale PATHS, GCI World and AWS Nanodegrees |
| Contact | Email, LinkedIn, GitHub and a downloadable CV |

The hero shows an illustrative daily electricity demand curve, with a marker at the current time in Lima.

## Built with

<p>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61dafb">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS_4-0f172a?style=flat-square&logo=tailwindcss&logoColor=38bdf8">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white">
</p>

- Static site, exported with Next.js and served by GitHub Pages.
- Spanish (`/`) and English (`/en/`) versions, light and dark mode.
- Responsive, accessible (keyboard navigation, reduced motion) and SEO-ready (metadata, sitemap, social preview image).

## Repository structure

```
Mi-Portafolio/
├── source/                 Site source code (Next.js + Tailwind CSS)
│   ├── content/
│   │   ├── es.ts           All the Spanish text
│   │   ├── en.ts           All the English text
│   │   └── links.ts        Email, LinkedIn, GitHub, CV and project links
│   ├── components/         Page sections and interface pieces
│   └── public/             Photos, CV and images
└── (root)                  Built site served by GitHub Pages; do not edit by hand
```

## Update the content

1. Edit the text in `source/content/es.ts` and `source/content/en.ts`.
2. Build the site and copy it to the repository root:

```bash
cd source
npm install
NEXT_PUBLIC_BASE_PATH=/Mi-Portafolio npm run build
cp -r out/. ..
```

3. Commit and push to `main`. GitHub Pages publishes the change in a minute or two.

---

<p align="center">© 2026 Joanna Carrión Pérez</p>
