import Link from "next/link";
import type { ReactNode } from "react";

/** Begriffe, die im Fließtext auf die passende Seite führen. Reihenfolge = Vorrang, das Genauere zuerst. */
const BEGRIFFE: [RegExp, string][] = [
  [/Mini Freestyle 270/, "/wohnwagen/mini-freestyle-270"], [/Mini Freestyle 290/, "/wohnwagen/mini-freestyle-290"], [/Mini Freestyle 320/, "/wohnwagen/mini-freestyle-320"],
  [/Silver 380/, "/wohnwagen/silver-380"], [/Silver 442/, "/wohnwagen/silver-442"], [/Beauer X4/, "/wohnwagen/beauer-x4"],
  [/Gasanlage ausbauen|Ausbau der Gasanlage/, "/umbau/gasanlage-ausbauen"], [/Gasprüfung/, "/ratgeber/gasfrei-campen"],
  [/Kompressorkühlschrank/, "/ratgeber/wohnwagen-kuehlschrank-ohne-gas"], [/Klimaanlage/, "/ratgeber/wohnwagen-klimaanlage-elektroauto"],
  [/Standheizung|Elektroheizung|Elektrisch heizen/, "/ratgeber/wohnwagen-heizen-ohne-gas"], [/Wintercamp(?:ing|er)/, "/ratgeber/wintercamping-elektroauto-wohnwagen"],
  [/Lithium-Akkus?|LiFePO4-Akkus?|Lithium-Batterie/, "/ratgeber/lithium-batterie-wohnwagen-nachruesten"], [/Solaranlage|Solar auf dem Dach|Watt Solar/, "/ratgeber/solaranlage-wohnwagen-nachruesten"],
  [/Rangierhilfe/, "/umbau/rangierhilfe"], [/Schutzschalter|PRCD-K|FI-Schalter/, "/ratgeber/v2l-wohnwagen-sicher-anschliessen"], [/V2L/, "/ratgeber/was-ist-v2l"],
  [/Stützlast/, "/ratgeber/stuetzlast-elektroauto-wohnwagen"], [/Tempo 100/, "/ratgeber/tempo-100-wohnwagen-elektroauto"], [/Auflastung/, "/ratgeber/auflastung-mini-wohnwagen"],
  [/B96/, "/ratgeber/fuehrerschein-b96-elektroauto"], [/Ladeparks?|Durchfahrtsladern?/, "/ratgeber/ladestopp-mit-wohnwagen"], [/6 (?:oder 10 )?Ampere/, "/ratgeber/6-ampere-campingplatz"],
  [/Anhängelast/, "/e-auto-anhaengelast"], [/Garagentors?|Garage/, "/ratgeber/wohnwagen-garage-masse"], [/Hubdach/, "/ratgeber/hubdach-wohnwagen-vorteile"], [/E-Bikes/, "/wohnwagen-kaufen/wohnwagen-fuer-e-bikes"], [/Reichweite/, "/ratgeber/reichweite-mit-wohnwagen"],
];
const GRENZE = { vor: /[\wäöüÄÖÜß-]$/, nach: /^[\wäöüÄÖÜß-]/ };

/** Merkt sich je Seite, welche Ziele schon verlinkt sind */
export type Merker = { ziele: Set<string>; rest: number };
export const merker = (selbst: string, rest = 9): Merker => ({ ziele: new Set([selbst]), rest });

/** Setzt höchstens einen Link je Absatz, jedes Ziel nur einmal je Seite */
export function verlinke(text: string, m: Merker): ReactNode {
  if (m.rest <= 0) return text;
  for (const [r, ziel] of BEGRIFFE) {
    if (m.ziele.has(ziel)) continue;
    const t = r.exec(text);
    if (!t) continue;
    const vor = text.slice(0, t.index), nach = text.slice(t.index + t[0].length);
    if (GRENZE.vor.test(vor) || GRENZE.nach.test(nach)) continue;
    m.ziele.add(ziel); m.rest--;
    return <>{vor}<Link href={ziel}>{t[0]}</Link>{nach}</>;
  }
  return text;
}
