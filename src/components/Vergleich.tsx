"use client";

import { datei } from "@/lib/bildnamen";
import Link from "next/link";
import { useState } from "react";
import type { Modell } from "@/lib/modelle";

const z = (x: number, s = 0) => x.toLocaleString("de-DE", { minimumFractionDigits: s, maximumFractionDigits: s });
type Reihe = { name: string; wert: (m: Modell) => string; /** kleiner oder größer ist besser */ zahl?: (m: Modell) => number; besser?: "klein" | "gross" };
const REIHEN: Reihe[] = [
  { name: "Preis ab", wert: (m) => `${z(m.preis)} €`, zahl: (m) => m.preis, besser: "klein" },
  { name: "Länge mit Deichsel", wert: (m) => `${z(m.laenge, 2)} m`, zahl: (m) => m.laenge, besser: "klein" },
  { name: "Höhe beim Fahren", wert: (m) => `${z(m.hoehe, 2)} m`, zahl: (m) => m.hoehe, besser: "klein" },
  { name: "Stehhöhe innen", wert: (m) => `${z(m.innenhoehe ?? 0, 2)} m`, zahl: (m) => m.innenhoehe ?? 0, besser: "gross" },
  { name: "Fahrbereit", wert: (m) => `${z(m.fahrbereit)} kg`, zahl: (m) => m.fahrbereit, besser: "klein" },
  { name: "Zuladung ab Werk", wert: (m) => `${z(m.zgg - m.fahrbereit)} kg`, zahl: (m) => m.zgg - m.fahrbereit, besser: "gross" },
  { name: "Zuladung mit Auflastung", wert: (m) => `${z(m.zggMax - m.fahrbereit)} kg`, zahl: (m) => m.zggMax - m.fahrbereit, besser: "gross" },
  { name: "Schlafplätze", wert: (m) => String(m.schlaf), zahl: (m) => m.schlaf, besser: "gross" },
  { name: "Betten", wert: (m) => m.bett },
  { name: "Küche", wert: (m) => m.kueche },
  { name: "Bad", wert: (m) => m.bad },
  { name: "Für wen", wert: (m) => m.fuerWen },
];

export function Vergleich({ modelle }: { modelle: Modell[] }) {
  const [a, setA] = useState("mini-freestyle-290");
  const [b, setB] = useState("mini-freestyle-320");
  const paar = [a, b].map((s) => modelle.find((m) => m.slug === s) ?? modelle[0]);
  const setze = [setA, setB];
  const max = 6.3;
  const tausch = (i: number, s: string) => { if (s === paar[1 - i].slug) setze[1 - i](paar[i].slug); setze[i](s); };
  return (
    <div className="vergleich">
      <div className="vergleich-buehne dunkel">
        {paar.map((m, i) => (
          <div key={i} className="vergleich-spur">
            <div className="wahl" role="group" aria-label={i ? "Zweites Modell" : "Erstes Modell"}>{modelle.map((x) => <button key={x.slug} type="button" aria-pressed={x.slug === m.slug} onClick={() => tausch(i, x.slug)}>{x.kurz}</button>)}</div>
            <svg viewBox={`-20 -222 ${max * 100} 262`} role="img" aria-label={`${m.name} von der Seite, ${z(m.laenge, 2)} Meter lang und ${z(m.hoehe, 2)} Meter hoch`}>
              <rect x="-400" y="0" width="1600" height="60" fill="#1b2740" />
              <path d="M-400 -200 H1200" stroke="var(--gelb)" strokeWidth="2" strokeDasharray="10 8" />
              <ellipse cx={m.laenge * 44} cy="4" rx={m.laenge * 46} ry="6" fill="#050a14" opacity=".7" />
              <image key={m.slug} className="hereinrollen" href={`/szenen/${datei(`seite-${m.kurz}`)}-${Math.round((m.laenge + 0.3) * 240)}.avif`} x="-15" y="-218" width={(m.laenge + 0.3) * 100} height="220" />
              <g stroke="#fff" strokeWidth="2.5"><path d={`M0 24 H${m.laenge * 100} M0 16 v16 M${m.laenge * 100} 16 v16`} /></g>
              <text x={m.laenge * 50} y="18" textAnchor="middle" fill="#fff" className="mass">{z(m.laenge, 2)} m</text>
            </svg>
          </div>
        ))}
      </div>
      <div className="tabelle"><table className="vergleich-tabelle">
        <caption className="unsichtbar">{paar[0].name} und {paar[1].name} im Vergleich</caption>
        <thead><tr><th scope="col"><span className="unsichtbar">Merkmal</span></th>{paar.map((m) => <th scope="col" key={m.slug}><Link href={`/wohnwagen/${m.slug}`}>{m.name}</Link></th>)}</tr></thead>
        <tbody>
          {REIHEN.map((r) => {
            const w = r.zahl ? paar.map(r.zahl) : null;
            const vorn = !w || w[0] === w[1] ? -1 : (w[0] < w[1]) === (r.besser === "klein") ? 0 : 1;
            return <tr key={r.name}><th scope="row">{r.name}</th>{paar.map((m, i) => <td key={m.slug} className={`zahl${vorn === i ? " vorn" : ""}`}>{r.wert(m)}{vorn === i && <span className="unsichtbar"> (Vorteil)</span>}</td>)}</tr>;
          })}
        </tbody>
      </table></div>
      <div className="knoepfe">{paar.map((m, i) => <Link key={m.slug} className={`knopf${i ? " knopf-2" : ""}`} href={`/kontakt?thema=kauf&modell=${m.slug}&notiz=${encodeURIComponent(`Ich schwanke zwischen ${paar[0].name} und ${paar[1].name}. Mein E-Auto: `)}`}>Angebot für {m.name}</Link>)}</div>
    </div>
  );
}
