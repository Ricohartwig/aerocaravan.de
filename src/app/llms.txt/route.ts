import { AUTO_SEITEN } from "@/lib/autos";
import { KAUF } from "@/lib/kauf";
import { MODELLE } from "@/lib/modelle";
import { ARTIKEL } from "@/lib/ratgeber";
import { LEISTUNGEN } from "@/lib/werkstatt";
import { FIRMA, SITE_URL, STAND_TEXT, meter, kg, euro } from "@/lib/site";
export const dynamic = "force-static";
export function GET() {
  const t = [
    "# AeroCaravan", "", `> Flache Wohnwagen für Elektroautos und V2L-Umbau, ein Angebot von ${FIRMA.name}, ${FIRMA.strasse}, ${FIRMA.plz} ${FIRMA.ort}, ${FIRMA.tel}. Stand ${STAND_TEXT}.`, "",
    "## Wohnwagen", ...MODELLE.map((m) => `- [${m.name}](${SITE_URL}/wohnwagen/${m.slug}): ${meter(m.hoehe)} hoch, ${kg(m.fahrbereit)} fahrbereit, ${m.schlaf} Schlafplätze, ab ${euro(m.preis)}`), "",
    "## Wohnwagen nach Wunsch", `- [Wohnwagen mit Motorradschiene](${SITE_URL}/wohnwagen-motorradschiene): Mini Freestyle 270 oder 320 mit Schiene für Motorräder bis 250 kg oder Fahrräder, Einbau in Dresden`, ...KAUF.map((k) => `- [${k.h1}](${SITE_URL}/wohnwagen-kaufen/${k.slug}): ${k.beschreibung}`), "",
    "## Werkzeuge", `- [E-Auto-Check](${SITE_URL}/e-auto-check): Anhängelast, Führerschein, Reichweite`, `- [Akku-Simulator](${SITE_URL}/v2l): Lithium-Akku per V2L laden`, `- [Konfigurator](${SITE_URL}/konfigurator): Zuladung und Preis`, "",
    "## Ratgeber", ...ARTIKEL.map((a) => `- [${a.titel}](${SITE_URL}/ratgeber/${a.slug}): ${a.kurzantwort}`), "",
    "## Umbau und Werkstatt in Dresden", ...LEISTUNGEN.map((l) => `- [${l.name}](${SITE_URL}/umbau/${l.slug}): ${l.beschreibung}`), `- [Werkstatt Dresden](${SITE_URL}/werkstatt-dresden)`, "",
    "## Tabellen und Prüfungen", `- [Anhängelast von E-Autos als Tabelle](${SITE_URL}/e-auto-anhaengelast)`, `- [Garagen-Check](${SITE_URL}/garagen-check): prüft Höhe, Breite und Länge`, `- [E-Auto-Check](${SITE_URL}/e-auto-check): Anhängelast, Reichweite, Führerschein`, "",
    "## Wohnwagen für bestimmte E-Autos", ...AUTO_SEITEN.filter((a) => a.index).map((a) => `- [${a.marke} ${a.modell}](${SITE_URL}/wohnwagen-fuer/${a.slug})`), "",
  ].join("\n").replace(/\u00a0/g, " ");
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
