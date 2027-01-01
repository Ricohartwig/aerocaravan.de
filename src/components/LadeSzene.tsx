"use client";

import { datei } from "@/lib/bildnamen";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { LadeModell } from "@/lib/laden";

/* 100 Einheiten = 1 m, Boden bei 0. Heck links, Deichsel rechts. */
const RAMPE = 225, BODEN = 50, START = -345, DAUER = 4200;
const LAST = {
  motorrad: { name: "Motorrad", bild: `/szenen/${datei("motorrad")}-873.avif`, h: 140, hinten: 37, vorn: 183, min: 90, max: 250, start: 200 },
  raeder: { name: "Zwei E-Bikes", bild: `/szenen/${datei("ebikes")}-873.avif`, h: 130, hinten: 39, vorn: 179, min: 30, max: 80, start: 50 },
} as const;
type Art = keyof typeof LAST;
const kg = (x: number) => `${x.toLocaleString("de-DE")} kg`;
const hoehe = (x: number) => (x <= -RAMPE ? 0 : x >= 0 ? BODEN : ((x + RAMPE) / RAMPE) * BODEN);

/** Motorrad oder Räder über die Rampe in den Mini Freestyle rollen, dazu die Gewichtsrechnung */
export function LadeSzene({ modelle, start }: { modelle: LadeModell[]; start?: string }) {
  const [i, setI] = useState(Math.max(0, modelle.findIndex((m) => m.slug === start)));
  const [art, setArt] = useState<Art>("motorrad");
  const [gewicht, setGewicht] = useState<number>(LAST.motorrad.start);
  const [zu, setZu] = useState(false);
  const [fest, setFest] = useState(true);
  const wurzel = useRef<HTMLDivElement>(null);
  const gruppe = useRef<SVGGElement>(null);
  const lauf = useRef(0);
  const m = modelle[i], l = LAST[art];
  const ziel = m.aufbau * 100 - 38 - 33 - l.vorn;

  /** Beide Räder bleiben auf Boden, Rampe oder Schiene */
  const stelle = useCallback((x: number, a: Art) => {
    const q = LAST[a], h = x + q.hinten, stand = q.vorn - q.hinten;
    let v = h + stand;
    for (let n = 0; n < 3; n++) v = h + Math.sqrt(Math.max(1, stand ** 2 - (hoehe(v) - hoehe(h)) ** 2));
    const w = (Math.atan2(hoehe(v) - hoehe(h), v - h) * 180) / Math.PI;
    gruppe.current?.setAttribute("transform", `translate(${h} ${-hoehe(h)}) rotate(${-w}) translate(${-q.hinten} 0)`);
  }, []);

  const verlade = useCallback((a: Art, bis: number) => {
    cancelAnimationFrame(lauf.current);
    setZu(false);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { stelle(bis, a); setFest(true); return; }
    setFest(false);
    let t0 = 0;
    const bild = (t: number) => {
      t0 ||= t;
      const p = Math.min(1, (t - t0) / DAUER), e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      stelle(START + (bis - START) * e, a);
      if (p < 1) lauf.current = requestAnimationFrame(bild); else setFest(true);
    };
    lauf.current = requestAnimationFrame(bild);
  }, [stelle]);

  const erst = useRef({ art, ziel });
  useEffect(() => {
    const el = wurzel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); verlade(erst.current.art, erst.current.ziel); } }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(lauf.current); };
  }, [verlade]);

  const waehle = (j: number, a: Art) => {
    const n = modelle[j], q = LAST[a];
    setI(j); setArt(a);
    if (a !== art) setGewicht(q.start);
    verlade(a, n.aufbau * 100 - 38 - 33 - q.vorn);
  };
  const breite = (m.laenge + 0.3) * 100, ende = m.laenge * 100 + 45, W = ende + 365;
  // Unter 80 kg Rest fürs Gepäck rechnen wir mit der Auflastung
  const ohne = m.zgg - m.fahrbereit - gewicht, auflasten = ohne < 80;
  const grenze = auflasten ? m.zggMax : m.zgg, frei = grenze - m.fahrbereit - gewicht;

  return (
    <div className="lade dunkel" ref={wurzel}>
      <svg className="lade-bild" viewBox={`-365 -262 ${W} 308`} role="img" aria-label={`${l.name} rollt über eine Rampe durch die Hecktür in den ${m.name} und steht dort gesichert auf der Schiene`}>
        <defs>
          <linearGradient id="l-himmel" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#142a55" /><stop offset=".62" stopColor="#5d5480" /><stop offset="1" stopColor="#b07b80" /></linearGradient>
          <linearGradient id="l-rampe" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#dfe6ec" /><stop offset="1" stopColor="#8d99a5" /></linearGradient>
        </defs>
        <rect x="-365" y="-262" width={W} height="262" fill="url(#l-himmel)" />
        <path d="M-365 0V-62C-280 -118 -190 -112 -90 -70S110 -26 220 -84 430 -142 560 -88V0Z" fill="#3c3f69" opacity=".75" />
        <path d="M-365 0V-26C-240 -52 -120 -40 10 -24S300 -48 560 -22V0Z" fill="#252c4e" />
        <text x={(ende - 365) / 2} y="-48" textAnchor="middle" className="lade-zahl lade-weg" data-zu={zu ? "ja" : undefined}>{gewicht} kg</text>
        <rect x="-365" y="0" width={W} height="46" fill="#1b2136" />
        <ellipse cx={m.laenge * 44} cy="5" rx={m.laenge * 46} ry="7" fill="#070b14" opacity=".55" />
        <path d={`M${-RAMPE - 8} 0L2 ${-BODEN}V${-BODEN + 7}L${-RAMPE + 24} 1Z`} fill="url(#l-rampe)" className="lade-weg" data-zu={zu ? "ja" : undefined} />
        <g ref={gruppe} transform={`translate(${ziel} ${-BODEN})`}>
          <image href={l.bild} x="-5" y={2 - l.h} width="230" height={l.h} />
          <g className={fest ? "gurte fest" : "gurte"} fill="none" stroke="#ff7a3c" strokeWidth="3.4" strokeLinecap="round">
            {art === "motorrad" ? <><path d="M156 -80L206 -2" /><path d="M58 -82L6 -2" /></> : <><path d="M128 -78L196 -2" /><path d="M70 -74L10 -2" /></>}
          </g>
        </g>
        <image href={`/szenen/${datei(`glas-${m.kurz}`)}-${m.glas}.avif`} x="-15" y="-218" width={breite} height="220" />
        <image className="lade-wand" data-zu={zu ? "ja" : undefined} href={`/szenen/${datei(`seite-${m.kurz}`)}-${Math.round((m.laenge + 0.3) * 240)}.avif`} x="-15" y="-218" width={breite} height="220" />
      </svg>
      <div className="garage-fuss">
        <div className="garage-ein">
          <div className="wahl" role="group" aria-label="Ladung wählen">{(Object.keys(LAST) as Art[]).map((a) => <button key={a} type="button" aria-pressed={art === a} onClick={() => waehle(i, a)}>{LAST[a].name}</button>)}</div>
          <div className="wahl" role="group" aria-label="Modell wählen">{modelle.map((x, j) => <button key={x.slug} type="button" aria-pressed={i === j} onClick={() => waehle(j, art)}>{x.name}</button>)}</div>
          <div className="regler">
            <div className="regler-zeile"><label htmlFor="lade-kg">{art === "motorrad" ? "Gewicht deines Motorrads" : "Gewicht beider Räder"}</label><output htmlFor="lade-kg">{kg(gewicht)}</output></div>
            <input id="lade-kg" type="range" min={l.min} max={l.max} step={5} value={gewicht} onChange={(e) => setGewicht(Number(e.target.value))} />
          </div>
          <div className="knoepfe"><button type="button" className="knopf knopf-2" onClick={() => verlade(art, ziel)}>Noch einmal verladen</button><button type="button" className="knopf knopf-2" aria-pressed={zu} onClick={() => setZu(!zu)}>{zu ? "Hineinschauen" : "Von außen ansehen"}</button></div>
        </div>
        <div className="garage-aus" aria-live="polite">
          <p className="garage-urteil passt">{kg(frei)} bleiben für dein Gepäck</p>
          <div className="lade-balken" aria-hidden="true"><i style={{ width: `${(m.fahrbereit / grenze) * 100}%` }} /><b style={{ width: `${(gewicht / grenze) * 100}%` }} /></div>
          <dl className="zahl"><div><dt>Wohnwagen fahrbereit</dt><dd>{kg(m.fahrbereit)}</dd></div><div><dt>{l.name}</dt><dd>{kg(gewicht)}</dd></div><div><dt>Gesamtgewicht</dt><dd>{kg(grenze)}</dd></div></dl>
          <p>{ohne < 0 ? `Dafür brauchst du die Auflastung auf ${kg(m.zggMax)}.` : auflasten ? `Gerechnet mit Auflastung auf ${kg(m.zggMax)}. Ohne sie blieben nur ${kg(ohne)} für dein Gepäck.` : `Das geht ohne Auflastung, also mit ${kg(m.zgg)} Gesamtgewicht.`} Dein Auto muss mindestens {kg(m.fahrbereit + gewicht)} gebremst ziehen dürfen, dazu kommt dein Gepäck.</p>
          <p className="hinweis">Das Gewicht der Schiene geht noch von der Zuladung ab. Du bekommst es mit dem Angebot. 3D-Ansicht, Einbau kann abweichen.</p>
          <div className="knoepfe"><Link className="knopf" href={`/kontakt?thema=kauf&modell=${m.slug}&notiz=${encodeURIComponent(`Ich möchte ${art === "motorrad" ? `ein Motorrad mit ${gewicht} kg` : `Fahrräder mit zusammen ${gewicht} kg`} im ${m.name} transportieren. Mein Motorrad oder meine Räder (Modell, Länge, Höhe, Breite): `)}`}>Schiene anfragen</Link></div>
        </div>
      </div>
    </div>
  );
}
