import type { Metadata, Viewport } from "next";
import type { Content } from "@/content/types";
import { SITE_URL } from "@/content/links";

export function buildMetadata(c: Content): Metadata {
  const path = c.lang === "es" ? "/" : "/en/";
  return {
    metadataBase: new URL(SITE_URL + "/"),
    title: c.meta.title,
    description: c.meta.description,
    authors: [{ name: "Joanna Alexandra Carrión Pérez" }],
    alternates: {
      canonical: SITE_URL + path,
      languages: { es: SITE_URL + "/", en: SITE_URL + "/en/" },
    },
    openGraph: {
      type: "profile",
      url: SITE_URL + path,
      title: c.meta.title,
      description: c.meta.description,
      siteName: "Joanna Carrión Pérez",
      locale: c.lang === "es" ? "es_PE" : "en_US",
      images: [{ url: SITE_URL + "/og.png", width: 1200, height: 630, alt: c.meta.title }],
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description, images: [SITE_URL + "/og.png"] },
    icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/icon.svg" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a1214" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7f5" },
  ],
  width: "device-width",
  initialScale: 1,
};
