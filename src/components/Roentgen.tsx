"use client";

import Link from "next/link";
import { useState } from "react";
import { PAKETE } from "@/lib/pakete";
import { Szene } from "./Szene";

/** Punkte aus der Kamera der 3D-Szene, Bildgröße 1800 × 1125 */
export const ORTE = {
  akku: { x: 632, y: 640, name: "Lithium-Akku" },
  wechselrichter: { x: 490, y: 642, name: "Wechselrichter" },
  heizung: { x: 1190, y: 657, name: "Heizung" },
  induktion: { x: 873, y: 434, name: "Induktion" },
  solar: { x: 711, y: 286, name: "Solar" },
  anschluss: { x: 1055, y: 725, name: "V2L-Anschluss" },
  rad: { x: 660, y: 774, name: "Rangierhilfe" },
} as const;
type Ort = keyof typeof ORTE;
const INHALT: Record<string, Partial<Record<Ort, string>>> = {
  "e-ready": { anschluss: "V2L-Safe mit PRCD-K: Personenschutz am ungeerdeten Autostrom", akku: "100-Ah-LiFePO4: Licht und Kühlschrank laufen auch ohne Kabel", induktion: "Induktionskochfeld mit Leistungsbegrenzung statt Gaskocher", heizung: "Truma Eezy, 1.800 W: elektrisch heizen in drei Stufen" },
  "e-autark": { anschluss: "V2L-Safe mit PRCD-K, wie in E-Ready", akku: "180 bis 200 Ah LiFePO4: rund 2,3 bis 2,6 kWh Speicher", wechselrichter: "Victron MultiPlus 12/1600: kocht ohne Kabel und fängt Lastspitzen ab", solar: "200 Wp, flach geklebt: ohne Bohrloch im Dach", induktion: "Induktionskochfeld, jetzt auch ohne Kabel nutzbar", heizung: "Truma Eezy, wie in E-Ready" },
  "e-pro": { anschluss: "V2L-Safe mit PRCD-K, wie in E-Ready", akku: "200 Ah LiFePO4 für Kälte: auch bei Frost einsatzbereit", wechselrichter: "Victron MultiPlus-II 12/3000: 2.400 W Dauerleistung", solar: "200 Wp, wie in E-Autark", induktion: "Induktion und Kaffeemaschine laufen gleichzeitig", heizung: "Autoterm Air 2D oder Wärmepumpe, mit CO-Melder", rad: "Reich easydriver pro 2.0: per Fernbedienung einparken" },
};

export function Roentgen({ start = "e-autark", fest }: { start?: string; fest?: boolean }) {
  const [slug, setSlug] = useState(start);
  const [ort, setOrt] = useState<Ort>("akku");
  const p = PAKETE.find((x) => x.slug === slug) ?? PAKETE[0];
  const drin = INHALT[p.slug] ?? {};
  const orte = Object.keys(ORTE) as Ort[];
  const aktiv = drin[ort] ? ort : "akku";
  return (
    <div className="roentgen">
      {!fest && (
        <div className="wahl" role="group" aria-label="Umbaupaket wählen">
          {PAKETE.filter((x) => INHALT[x.slug]).map((x) => <button key={x.slug} type="button" aria-pressed={x.slug === slug} onClick={() => setSlug(x.slug)}>{x.name}</button>)}
        </div>
      )}
      <div className="roentgen-bild">
        <Szene name="technik" alt="Durchsichtiger Wohnwagen: Akku und Wechselrichter unter dem Bett, Kochfeld, Kühlschrank, Heizung, Solarmodule auf dem Dach und ein gelbes V2L-Kabel" sizes="(min-width: 75rem) 60rem, 100vw" eilig={fest} />
        {orte.map((o) => drin[o] && (
          <button key={o} type="button" className="punkt" aria-pressed={o === aktiv} aria-label={ORTE[o].name} onClick={() => setOrt(o)} style={{ left: `${ORTE[o].x / 18}%`, top: `${ORTE[o].y / 11.25}%` }}><span>{ORTE[o].name}</span></button>
        ))}
      </div>
      <div className="roentgen-text">
        {!fest && <><h3>{p.name}: {p.kurz}</h3><p>{p.ziel}</p></>}
        <ul>
          {orte.map((o) => drin[o] && (
            <li key={o}><button type="button" aria-pressed={o === aktiv} onClick={() => setOrt(o)}><strong>{ORTE[o].name}</strong><span>{drin[o]}</span></button></li>
          ))}
        </ul>
        {!fest && <>
          <p className="leise zahl">Dein Wohnwagen wird {p.kg > 0 ? `${p.kg} kg schwerer` : `${-p.kg} kg leichter`}{p.kgHinweis ? `, ${p.kgHinweis}` : ""}. Preis auf Anfrage.</p>
          <div className="knoepfe"><Link className="knopf" href={`/kontakt?thema=umbau&notiz=${encodeURIComponent(`Ich interessiere mich für den Umbau „${p.name}“. Mein Wohnwagen (Marke, Modell, Baujahr): `)}`}>{p.name} anfragen</Link><Link className="knopf knopf-2" href={`/umbau/${p.slug}`}>Alle Teile von {p.name}</Link></div>
        </>}
      </div>
    </div>
  );
}
