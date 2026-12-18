import { GeistSans } from "geist/font/sans";
import type { Lang } from "@/content/types";
import { SITE_URL, links } from "@/content/links";
import "@/app/globals.css";

const themeScript = `try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Joanna Alexandra Carrión Pérez",
  jobTitle: "Electronic engineer, data and energy",
  url: SITE_URL,
  email: `mailto:${links.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Universidad Peruana de Ciencias Aplicadas" },
    { "@type": "CollegeOrUniversity", name: "Universidad Nacional de Ingeniería" },
    { "@type": "CollegeOrUniversity", name: "Universidad Nacional de San Agustín de Arequipa" },
  ],
  sameAs: [links.linkedin, links.github],
};

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} data-theme="dark" className={GeistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
