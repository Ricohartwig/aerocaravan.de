import type { MetadataRoute } from "next";
import { AUTO_SEITEN } from "@/lib/autos";
import { MODELLE } from "@/lib/modelle";
import { PAKETE } from "@/lib/pakete";
import { ARTIKEL } from "@/lib/ratgeber";
import { SITE_URL, STAND } from "@/lib/site";
export const PFADE = [
  "", "/wohnwagen", "/umbau", "/v2l", "/e-auto-check", "/konfigurator", "/wohnwagen-fuer", "/ratgeber", "/kontakt",
  ...MODELLE.map((m) => `/wohnwagen/${m.slug}`), ...PAKETE.map((p) => `/umbau/${p.slug}`),
  ...AUTO_SEITEN.map((a) => `/wohnwagen-fuer/${a.slug}`), ...ARTIKEL.map((a) => `/ratgeber/${a.slug}`),
];
export default function sitemap(): MetadataRoute.Sitemap {
  return PFADE.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: STAND }));
}
