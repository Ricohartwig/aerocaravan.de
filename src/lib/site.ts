import type { Metadata } from "next";
import { teilbild, VORSCHAU } from "./vorschau";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aerocaravan.de").replace(/\/$/, "");
/** Bestätigungscodes und Messung: erst aktiv, wenn die Werte bei Vercel eingetragen sind */
export const PRUEFCODE = { google: process.env.NEXT_PUBLIC_GOOGLE_PRUEFCODE, bing: process.env.NEXT_PUBLIC_BING_PRUEFCODE };
export const MESSUNG = process.env.NEXT_PUBLIC_MESSUNG === "true";
export const INDEXIERBAR = process.env.NEXT_PUBLIC_INDEXIERBAR === "true";
export const SITE_NAME = "AeroCaravan";
export const STAND = "2027-01-01";
export const STAND_TEXT = "1. Januar 2027";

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

export function meta(o: { title: string; description: string; path: string; bild?: string; artikel?: boolean; stand?: string }): Metadata {
  const b = VORSCHAU[o.bild ?? "held"] ? { ...teilbild(o.bild ?? "held"), width: 1200, height: 630 } : { url: o.bild ?? "", alt: o.title };
  const bild = { ...b, url: `${SITE_URL}${b.url}` };
  const url = `${SITE_URL}${o.path}`;
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: url, types: { "application/rss+xml": [{ url: `${SITE_URL}/ratgeber/feed.xml`, title: "AeroCaravan Ratgeber" }] } },
    openGraph: {
      title: o.title,
      description: o.description,
      url,
      siteName: SITE_NAME,
      locale: "de_DE",
      ...(o.artikel ? { type: "article" as const, publishedTime: o.stand ?? STAND, modifiedTime: o.stand ?? STAND, authors: [`${SITE_URL}/ueber-uns`] } : { type: "website" as const }),
      images: [bild],
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [bild] },
  };
}

export const euro = (n: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
export const datum = (iso: string) => new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
export const zahl = (n: number, stellen = 0) =>
  new Intl.NumberFormat("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen }).format(n);
export const kg = (n: number) => `${zahl(n)}\u00a0kg`;
export const meter = (n: number) => `${zahl(n, 2)}\u00a0m`;
