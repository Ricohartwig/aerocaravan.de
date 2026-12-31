import type { MetadataRoute } from "next";
import { AUTO_SEITEN } from "@/lib/autos";
import { KAUF } from "@/lib/kauf";
import { FLACH, MODELLE } from "@/lib/modelle";
import { PAKETE } from "@/lib/pakete";
import { ARTIKEL } from "@/lib/ratgeber";
import { SITE_URL, STAND } from "@/lib/site";
import { LEISTUNGEN } from "@/lib/werkstatt";
export const PFADE = [
  "", "/wohnwagen", "/umbau", "/v2l", "/e-auto-check", "/konfigurator", "/wohnwagen-fuer", "/ratgeber", "/kontakt", "/e-auto-anhaengelast", "/garagen-check", "/wohnwagen-vergleich", "/werkstatt-dresden", "/wohnwagen-motorradschiene",
  ...MODELLE.map((m) => `/wohnwagen/${m.slug}`), ...KAUF.map((k) => `/wohnwagen-kaufen/${k.slug}`), ...PAKETE.map((p) => `/umbau/${p.slug}`), ...LEISTUNGEN.map((l) => `/umbau/${l.slug}`),
  ...AUTO_SEITEN.map((a) => `/wohnwagen-fuer/${a.slug}`), ...ARTIKEL.map((a) => `/ratgeber/${a.slug}`),
];
export default function sitemap(): MetadataRoute.Sitemap {
  const bilder: Record<string, string[]> = {
    "": ["/og.jpg", "/szenen/held.webp", "/szenen/platz-b.webp"],
    "/umbau": ["/szenen/platz-b.webp", "/szenen/technik.webp"],
    "/wohnwagen-motorradschiene": ["/szenen/motorrad-schiene.webp"],
    "/v2l": ["/szenen/platz-c.webp"],
    "/wohnwagen/beauer-x4": ["/bilder/x4-ausgefahren.webp", "/bilder/x4-innen.webp", "/bilder/x4-unterwegs.webp"],
    ...Object.fromEntries(FLACH.map((m) => [`/wohnwagen/${m.slug}`, [`/szenen/og-${m.kurz}.jpg`]])),
  };
  return PFADE.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: STAND, ...(bilder[p] ? { images: bilder[p].map((b) => `${SITE_URL}${b}`) } : {}) }));
}
