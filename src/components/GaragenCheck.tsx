"use client";

import { datei } from "@/lib/bildnamen";
import Link from "next/link";
import { useState } from "react";
import { garagenLuft } from "@/lib/rechnen";

export type GaragenModell = { slug: string; name: string; kurz: string; hoehe: number; breite: number; laenge: number };
const m2 = (x: number) => x.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const URTEIL = { passt: "Passt hinein", knapp: "Knapp, bitte genau messen", nein: "Passt nicht" } as const;

/** Wohnwagen fährt rückwärts in eine Garage mit deinen Maßen. 100 Einheiten = 1 m. */
export function GaragenCheck({ modelle, start, einzeln }: { modelle: GaragenModell[]; start?: string; einzeln?: boolean }) {
  const [i, setI] = useState(Math.max(0, modelle.findIndex((m) => m.slug === start)));
  const [hoehe, setHoehe] = useState(2.1);
  const [breite, setBreite] = useState(2.4);
  const [laenge, setLaenge] = useState(5.5);
  const [drin, setDrin] = useState(true);
  const m = modelle[i];
  const l = garagenLuft({ hoehe, breite, laenge }, m);
  const anstoss = l.oben <= 0 || l.seite <= 0;
  const G = laenge * 100, HO = hoehe * 100, W = Math.max(860, G + 330), bb = (m.laenge + 0.3) * 100;
  // Rückwärts hinein: Heck zeigt nach links zur Rückwand, 5 cm Abstand. Zu hoch oder zu breit: Halt vor dem Tor.
  const x = !drin ? G + 60 : anstoss ? G + 6 : 5;
  const front = m.laenge > 5 ? "442" : "320";
  const s = breite * 100, rand = 60;
  const regler = [
    { id: "gh", name: "Höhe an der engsten Stelle", w: hoehe, set: setHoehe, min: 1.8, max: 3, schritt: 0.01 },
    { id: "gb", name: "Breite der Einfahrt", w: breite, set: setBreite, min: 1.9, max: 3.5, schritt: 0.01 },
    { id: "gl", name: "Länge innen", w: laenge, set: setLaenge, min: 3.8, max: 8, schritt: 0.05 },
  ];
  const luft = [
    { t: "Luft über dem Dach", cm: l.oben, knapp: 5 },
    { t: "Luft je Seite", cm: l.seite, knapp: 10 },
    { t: "Luft in der Länge", cm: l.hinten, knapp: 10 },
  ];

  return (
    <div className="garage dunkel">
      <div className="garage-bild">
        <svg className="garage-seite" viewBox={`-40 -330 ${W} 392`} role="img" aria-label={`${m.name} von der Seite in einer ${m2(laenge)} Meter langen und ${m2(hoehe)} Meter hohen Garage: ${URTEIL[l.urteil]}`}>
          <defs>
            <linearGradient id="g-raum" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#5b4a3a" /><stop offset="1" stopColor="#2f2a2c" /></linearGradient>
            <linearGradient id="g-boden" x1="0" x2="1" y1="0" y2="0"><stop stopColor="#ffb566" stopOpacity=".5" /><stop offset="1" stopColor="#ffb566" stopOpacity="0" /></linearGradient>
            <radialGradient id="g-licht" cx=".5" cy="0" r=".9"><stop stopColor="#ffd9a0" stopOpacity=".85" /><stop offset="1" stopColor="#ffb566" stopOpacity="0" /></radialGradient>
          </defs>
          <rect x="-40" y="0" width={W} height="62" fill="#1b2740" />
          <path d={`M${G} 0 H${G + 300} V34 H${G - 60}Z`} fill="url(#g-boden)" /><rect x="0" y="0" width={G} height="20" fill="#6b5237" opacity=".55" />
          <rect x="0" y={-HO} width={G} height={HO} fill="url(#g-raum)" />
          <rect x="0" y={-HO} width={G} height={HO} fill="url(#g-licht)" />
          <g fill="#7b6650"><rect x="4" y={-HO + 34} width="70" height="5" /><rect x="10" y={-HO + 12} width="16" height="22" /><rect x="32" y={-HO + 18} width="24" height="16" /></g>
          <rect x={G / 2 - 45} y={-HO} width="90" height="7" rx="3" fill="#fff0d2" />
          <g className="einfahrt" style={{ transform: `translateX(${x}px)` }}>
            <ellipse cx={m.laenge * 44} cy="4" rx={m.laenge * 46} ry="7" fill="#070b14" opacity=".6" />
            <image href={`/szenen/${datei(`seite-${m.kurz}`)}-${Math.round((m.laenge + 0.3) * 240)}.avif`} x="-15" y="-218" width={bb} height="220" />
          </g>
          <path d={`M-22 0 V${-HO - 26} H${G + 16} V${-HO} H0 V0Z`} fill="#c9d2dc" />
          <path d={`M${G - 4} ${-HO - 1} H${G - Math.min(G - 40, HO)}`} stroke="#e9eef4" strokeWidth="7" strokeDasharray="38 5" />
          {l.oben <= 0 && <rect x={G - 6} y={-m.hoehe * 100} width="22" height={Math.max(4, -l.oben)} fill="#ff6a3c" />}
          {l.hinten <= 0 && !anstoss && drin && <rect x={G} y="8" width={-l.hinten + 5} height="12" fill="#ff6a3c" />}
        </svg>
        <svg className="garage-front" viewBox={`${-s / 2 - rand} -330 ${s + 2 * rand} 392`} role="img" aria-label={`Blick von vorn auf das ${m2(breite)} Meter breite Tor`}>
          <rect x={-s / 2 - rand} y="0" width={s + 2 * rand} height="62" fill="#1b2740" />
          <rect x={-s / 2} y={-HO} width={s} height={HO} fill="url(#g-raum)" /><rect x={-s / 2} y={-HO} width={s} height={HO} fill="url(#g-licht)" />
          <image href={`/szenen/${datei(`front-${front}`)}-624.avif`} x="-120" y="-218" width="240" height="220" />
          <path fillRule="evenodd" d={`M${-s / 2 - 40} 0 V${-HO - 44} H${s / 2 + 40} V0 H${s / 2} V${-HO} H${-s / 2} V0Z`} fill="#c9d2dc" />
        </svg>
      </div>
      <div className="garage-fuss">
        <div className="garage-ein">
          {!einzeln && <div className="wahl" role="group" aria-label="Modell wählen">{modelle.map((x_, j) => <button key={x_.slug} type="button" aria-pressed={i === j} onClick={() => { setI(j); setDrin(true); }}>{x_.kurz}</button>)}</div>}
          {regler.map((r) => (
            <div key={r.id} className="regler">
              <div className="regler-zeile"><label htmlFor={r.id}>{r.name}</label><output htmlFor={r.id}>{m2(r.w)}&nbsp;m</output></div>
              <input id={r.id} type="range" min={r.min} max={r.max} step={r.schritt} value={r.w} onChange={(e) => r.set(Number(e.target.value))} />
            </div>
          ))}
          <button type="button" className="knopf knopf-2" onClick={() => setDrin(!drin)}>{drin ? "Ausparken" : "Einparken"}</button>
        </div>
        <div className="garage-aus" aria-live="polite">
          <p className={`garage-urteil ${l.urteil}`}>{m.name}: {URTEIL[l.urteil]}</p>
          <dl className="zahl">{luft.map((x_) => <div key={x_.t} className={x_.cm <= 0 ? "nein" : x_.cm < x_.knapp ? "knapp" : undefined}><dt>{x_.t}</dt><dd>{x_.cm <= 0 ? `${Math.abs(x_.cm)} cm zu wenig` : `${x_.cm} cm`}</dd></div>)}</dl>
          <p className="hinweis">Miss die lichte Höhe unter Torantrieb, Griff und Sturz. Bei einer schrägen Einfahrt steht der Wohnwagen kurz schief und braucht mehr Höhe. Platz zum Vorbeigehen ist nicht eingerechnet.</p>
          <div className="knoepfe"><Link className="knopf" href={`/kontakt?thema=kauf&modell=${m.slug}&notiz=${encodeURIComponent(`Meine Garage: ${m2(hoehe)} m hoch, ${m2(breite)} m breit, ${m2(laenge)} m lang. Ich interessiere mich für den ${m.name}.`)}`}>Mit diesen Maßen anfragen</Link></div>
        </div>
      </div>
    </div>
  );
}
