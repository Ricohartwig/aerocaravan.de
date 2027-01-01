"use client";

import { datei } from "@/lib/bildnamen";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
export type Ort = keyof typeof ORTE;
/** Ausschnitt jedes Bauteils im Bild „technik“. Darunter liegt „technik-leer“ mit derselben Kamera. */
const TEILE: Partial<Record<Ort, string>> = {
  solar: "polygon(18.33% 20.44%, 61.11% 20.44%, 61.11% 34.67%, 23.89% 34.67%, 22.89% 39.29%, 28.11% 51.73%, 26.67% 53.16%, 18.33% 42.67%)",
  wechselrichter: "polygon(25.00% 51.56%, 30.56% 51.56%, 30.56% 57.78%, 31.22% 62.40%, 27.22% 61.51%, 25.00% 61.51%)",
  akku: "polygon(30.78% 54.04%, 39.89% 54.04%, 39.89% 60.44%, 35.00% 62.40%, 31.33% 62.04%)",
  induktion: "polygon(44.00% 36.62%, 52.89% 36.62%, 52.89% 41.42%, 49.56% 41.96%, 47.89% 55.29%, 40.22% 59.73%, 38.89% 58.13%, 46.67% 50.67%, 47.67% 41.07%, 44.00% 40.53%)",
  heizung: "polygon(61.78% 53.16%, 71.56% 53.16%, 71.56% 63.29%, 61.78% 63.29%, 61.78% 61.51%, 50.00% 61.69%, 39.89% 59.91%, 39.89% 57.96%, 50.00% 59.02%, 61.78% 59.20%)",
  anschluss: "polygon(40.89% 62.04%, 57.44% 63.47%, 57.44% 62.04%, 60.33% 62.04%, 60.33% 67.02%, 59.67% 72.89%, 100.00% 72.89%, 100.00% 100.00%, 54.44% 100.00%, 54.44% 78.22%, 57.50% 72.89%, 57.56% 66.31%, 40.89% 65.07%)",
};
const INHALT: Record<string, Partial<Record<Ort, string>>> = {
  "e-ready": { anschluss: "V2L-Safe mit PRCD-K: Personenschutz am ungeerdeten Autostrom", akku: "100-Ah-LiFePO4: Licht und Kühlschrank laufen auch ohne Kabel", induktion: "Induktionskochfeld mit Leistungsbegrenzung statt Gaskocher", heizung: "Truma Eezy, 1.800 W: elektrisch heizen in drei Stufen" },
  "e-autark": { anschluss: "V2L-Safe mit PRCD-K, wie in E-Ready", akku: "180 bis 200 Ah LiFePO4: rund 2,3 bis 2,6 kWh Speicher", wechselrichter: "Victron MultiPlus 12/1600: kocht ohne Kabel und fängt Lastspitzen ab", solar: "200 Wp, flach geklebt: ohne Bohrloch im Dach", induktion: "Induktionskochfeld, jetzt auch ohne Kabel nutzbar", heizung: "Truma Eezy, wie in E-Ready" },
  "e-pro": { anschluss: "V2L-Safe mit PRCD-K, wie in E-Ready", akku: "200 Ah LiFePO4 für Kälte: auch bei Frost einsatzbereit", wechselrichter: "Victron MultiPlus-II 12/3000: 2.400 W Dauerleistung", solar: "200 Wp, wie in E-Autark", induktion: "Induktion und Kaffeemaschine laufen gleichzeitig", heizung: "Autoterm Air 2D oder Wärmepumpe, mit CO-Melder", rad: "Reich easydriver pro 2.0: per Fernbedienung einparken" },
};

export function Roentgen({ start = "e-autark", startOrt = "akku", fest }: { start?: string; startOrt?: Ort; fest?: boolean }) {
  const [slug, setSlug] = useState(start);
  const [ort, setOrt] = useState<Ort>(startOrt);
  const [gebaut, setGebaut] = useState(true);
  const bild = useRef<HTMLDivElement>(null);
  // Liegt das Bild beim Laden noch weiter unten, werden die Teile erst beim Hinscrollen eingesetzt
  useEffect(() => {
    const el = bild.current;
    if (!el || el.getBoundingClientRect().top < innerHeight * 0.75 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.45) { setGebaut(true); io.disconnect(); } else setGebaut(false);
    }, { threshold: [0, 0.45] });
    io.observe(el);
    return () => io.disconnect();
  }, []);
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
      <div ref={bild} className="roentgen-bild">
        <Szene name="technik-leer" alt="Durchsichtiger Wohnwagen: Akku und Wechselrichter unter dem Bett, Kochfeld, Kühlschrank, Heizung, Solarmodule auf dem Dach und ein gelbes V2L-Kabel" sizes="(min-width: 75rem) 60rem, 100vw" eilig={fest} />
        {orte.map((o, i) => TEILE[o] && (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={`t-${o}`} className={`teil teil-${o}${drin[o] && gebaut ? " drin" : ""}`} src={`/szenen/${datei("technik")}-1800.avif`} srcSet={`/szenen/${datei("technik")}-900.avif 900w, /szenen/${datei("technik")}-1800.avif 1800w`} sizes="(min-width: 75rem) 60rem, 100vw" width={1800} height={1125} alt="" loading="lazy" decoding="async" style={{ clipPath: TEILE[o], transitionDelay: `${i * 110}ms` }} />
        ))}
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
