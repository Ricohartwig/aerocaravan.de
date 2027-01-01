import type { MetadataRoute } from "next";
import { AUTO_SEITEN } from "@/lib/autos";
import { BEISPIELE } from "@/lib/beispiele";
import { BESTAND } from "@/lib/bestand";
import { KAUF } from "@/lib/kauf";
import { FLACH, MODELLE, modell } from "@/lib/modelle";
import { PAKETE } from "@/lib/pakete";
import { ARTIKEL } from "@/lib/ratgeber";
import { SITE_URL, STAND } from "@/lib/site";
import { artikelbilder } from "@/lib/vorschau";
import { LEISTUNGEN } from "@/lib/werkstatt";

export const PFADE = [
  "", "/wohnwagen", ...(BESTAND.length ? ["/wohnwagen-sofort-verfuegbar"] : []), "/umbau", ...(BEISPIELE.length ? ["/umbau-beispiele"] : []), "/v2l", "/e-auto-check", "/konfigurator", "/wohnwagen-fuer", "/ratgeber", "/lexikon", "/kontakt", "/ueber-uns",
  "/e-auto-anhaengelast", "/garagen-check", "/wohnwagen-vergleich", "/werkstatt-dresden", "/wohnwagen-motorradschiene",
  ...MODELLE.map((m) => `/wohnwagen/${m.slug}`), ...KAUF.map((k) => `/wohnwagen-kaufen/${k.slug}`), ...PAKETE.map((p) => `/umbau/${p.slug}`), ...LEISTUNGEN.map((l) => `/umbau/${l.slug}`),
  ...AUTO_SEITEN.filter((a) => a.index).map((a) => `/wohnwagen-fuer/${a.slug}`), ...ARTIKEL.map((a) => `/ratgeber/${a.slug}`),
];

const x4 = ["ausgefahren", "innen", "kueche", "unterwegs", "gespann-abend", "heck", "suv-berge"].map((n) => `/bilder/x4-${n}.webp`);
const BILDER: Record<string, string[]> = {
  "": [...artikelbilder("held").slice(0, 1), ...artikelbilder("platz-b").slice(0, 1), ...artikelbilder("motorrad-schiene").slice(0, 1)],
  "/wohnwagen": ["270", "290", "320", "380", "442"].map((n) => artikelbilder(`studio-${n}-0`)[0]),
  "/umbau": artikelbilder("technik").slice(0, 1), "/v2l": ["platz-a", "platz-b", "platz-c"].map((n) => artikelbilder(n)[0]),
  "/wohnwagen-motorradschiene": artikelbilder("motorrad-schiene").slice(0, 1), "/wohnwagen/beauer-x4": x4,
  ...Object.fromEntries(FLACH.map((m) => [`/wohnwagen/${m.slug}`, artikelbilder(`studio-${m.kurz}-0`).slice(0, 1)])),
  ...Object.fromEntries(KAUF.map((k) => [`/wohnwagen-kaufen/${k.slug}`, k.modelle.map((s) => artikelbilder(`studio-${modell(s)?.kurz}-0`)[0])])),
};
const DATUM = new Map(ARTIKEL.map((a) => [`/ratgeber/${a.slug}`, a.stand]));

export default function sitemap(): MetadataRoute.Sitemap {
  return PFADE.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: DATUM.get(p) ?? STAND, ...(BILDER[p] ? { images: BILDER[p].map((b) => `${SITE_URL}${b}`) } : {}) }));
}
