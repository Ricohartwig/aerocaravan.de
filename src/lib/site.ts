import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aerocaravan.de").replace(/\/$/, "");
export const INDEXIERBAR = process.env.NEXT_PUBLIC_INDEXIERBAR === "true";
export const SITE_NAME = "AeroCaravan";
export const STAND = "2026-12-31";
export const STAND_TEXT = "31. Dezember 2026";

export const FIRMA = {
  name: "CarWo Dresden",
  inhaber: "Frank Pfeiffer",
  zusatz: "Wohnmobil Verleih und Verkauf",
  strasse: "Am Galgenberg 46",
  plz: "01257",
  ort: "Dresden",
  tel: "0351 27090660",
  telLink: "+4935127090660",
  mail: "verkauf@carwo.de",
  ustId: "DE229628782",
} as const;

export const NAV = [
  { href: "/wohnwagen", label: "Wohnwagen" },
  { href: "/umbau", label: "V2L-Umbau" },
  { href: "/e-auto-check", label: "E-Auto-Check" },
  { href: "/konfigurator", label: "Konfigurator" },
  { href: "/ratgeber", label: "Ratgeber" },
] as const;

export function meta(o: { title: string; description: string; path: string; bild?: string; artikel?: boolean }): Metadata {
  const url = `${SITE_URL}${o.path}`;
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: url },
    openGraph: {
      title: o.title,
      description: o.description,
      url,
      siteName: SITE_NAME,
      locale: "de_DE",
      type: o.artikel ? "article" : "website",
      images: [o.bild ? { url: `${SITE_URL}${o.bild}` } : { url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: "E-SUV mit flachem Mini Freestyle" }],
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description },
  };
}

export const euro = (n: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
export const zahl = (n: number, stellen = 0) =>
  new Intl.NumberFormat("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen }).format(n);
export const kg = (n: number) => `${zahl(n)}\u00a0kg`;
export const meter = (n: number) => `${zahl(n, 2)}\u00a0m`;
