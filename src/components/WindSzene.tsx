"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Auto, Flach, Hoch, Mass } from "./Zeichnung";
import { mehrverbrauch, mehrverbrauchReferenz } from "@/lib/rechnen";

const AUTO_X = 575;
const DACH = 163;

/** Oberkante aller Hindernisse an der Stelle x (0 = flach, 1 = hoch) */
function kontur(x: number, t: number): number {
  const flach = x > 122 && x < 486 ? (x > 456 ? 110 + (486 - x) * 2.9 : 198) : 0;
  const hoch = x > 58 && x < 455 ? (x > 440 ? 230 : 260) : 0;
  const wohn = flach * (1 - t) + hoch * t;
  const a = x - AUTO_X;
  const auto = a < 0 || a > 470 ? 0 : a < 65 ? 100 + a : a < 235 ? DACH : a < 345 ? DACH - (a - 235) * 0.5 : 108 - (a - 345) * 0.2;
  return Math.max(wohn, auto);
}

function linien(t: number): string[] {
  const xs = Array.from({ length: 80 }, (_, i) => i * 16);
  const weich = (sigma: number) =>
    xs.map((x) => {
      let s = 0, g = 0;
      for (let d = -3 * sigma; d <= 3 * sigma; d += sigma / 4) {
        const w = Math.exp(-(d * d) / (2 * sigma * sigma));
        s += kontur(x + d, t) * w;
        g += w;
      }
      return s / g;
    });
  const nah = weich(34), fern = weich(85);
  return [16, 40, 68, 100, 138, 182, 232].map((h, k) => {
    const fernAnteil = Math.min(1, k / 4);
    const p = xs.map((x, i) => {
      const form = Math.max(nah[i] * (1 - fernAnteil) + fern[i] * fernAnteil, fern[i] * 0.96);
      return [x, -Math.max(form * Math.exp(-h / 620) + h, kontur(x, t) + 9 + k * 9)] as const;
    });
    const y = p.map((_, i) => {
      const f = p.slice(Math.max(0, i - 3), i + 4);
      return f.reduce((a, b) => a + b[1], 0) / f.length;
    });
    // Weiche Kurve durch die Mittelpunkte, von vorn nach hinten
    let d = "";
    for (let i = p.length - 1; i > 0; i--) {
      const mx = (p[i][0] + p[i - 1][0]) / 2, my = (y[i] + y[i - 1]) / 2;
      d += d ? `Q${p[i][0]} ${y[i].toFixed(1)} ${mx} ${my.toFixed(1)}` : `M${mx} ${my.toFixed(1)}`;
    }
    return d;
  });
}

const n0 = (x: number) => Math.round(x).toLocaleString("de-DE");

export function WindSzene() {
  const [hoch, setHoch] = useState(false);
  const [t, setT] = useState(0);
  const [halt, setHalt] = useState(false);
  const lauf = useRef(0);
  const stand = useRef(0);

  useEffect(() => {
    const ziel = hoch ? 1 : 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stand.current = ziel;
      lauf.current = requestAnimationFrame(() => setT(ziel));
      return () => cancelAnimationFrame(lauf.current);
    }
    const start = performance.now(), von = stand.current;
    const schritt = (z: number) => {
      const p = Math.min(1, (z - start) / 550);
      stand.current = von + (ziel - von) * (1 - (1 - p) ** 3);
      setT(stand.current);
      if (p < 1) lauf.current = requestAnimationFrame(schritt);
    };
    lauf.current = requestAnimationFrame(schritt);
    return () => cancelAnimationFrame(lauf.current);
  }, [hoch]);

  const pfade = useMemo(() => linien(t), [t]);
  const [von, bis] = mehrverbrauch({ breite: 2.03, hoehe: 1.98 }, 90);
  const ref = mehrverbrauchReferenz(90);
  const oben = 198 + (260 - 198) * t;
  const front = 474 - 28 * t;

  return (
    <div className="stapel-3">
      <div className="wahl" role="group" aria-label="Wohnwagen wählen">
        <button type="button" aria-pressed={!hoch} onClick={() => setHoch(false)}>Mini Freestyle, 1,98&nbsp;m</button>
        <button type="button" aria-pressed={hoch} onClick={() => setHoch(true)}>Üblich, 2,60&nbsp;m</button>
      </div>
      <div className="wind-buehne">
        <svg viewBox="40 -400 1050 452" role="img" aria-label={hoch ? "E-SUV mit 2,60 Meter hohem Wohnwagen: 97 Zentimeter ragen über das Autodach in den Wind" : "E-SUV mit 1,98 Meter hohem Mini Freestyle: nur 35 Zentimeter ragen über das Autodach in den Wind"}>
          <rect x="0" y="0" width="1300" height="60" fill="#8fa2b5" />
          <path d="M0 26 H1300" stroke="#fff" strokeWidth="4" strokeDasharray="60 44" />
          <g className={`stroemung${halt ? " halt" : ""}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {pfade.map((d, i) => (
              <path key={i} d={d} stroke="#3f6f9c" strokeWidth={4.5 - i * 0.4} opacity={0.85 - i * 0.09} style={{ animationDuration: `${1 + i * 0.12}s` }} />
            ))}
          </g>
          <g opacity={1 - Math.min(1, t * 2)}>{t < 0.5 && <Flach x={122} aufbau={3.64} laenge={4.59} hoehe={1.98} />}</g>
          <g opacity={Math.max(0, t * 2 - 1)}>{t >= 0.5 && <Hoch x={58} />}</g>
          <Auto x={AUTO_X} />
          <rect x={front} y={-oben} width="10" height={oben - DACH} fill="#c2410c" />
          <path d={`M${front - 6}-${DACH} H${AUTO_X + 230}`} stroke="#c2410c" strokeWidth="2.5" strokeDasharray="9 7" />
          <text x={front + 26} y={-DACH - 14} fill="#9a3109" style={{ fontFamily: "var(--schrift-schild)", fontWeight: 800, fontSize: 46, paintOrder: "stroke", stroke: "#e6edf3", strokeWidth: 12, strokeLinejoin: "round" }}>
            {n0(oben - DACH)} cm im Wind
          </text>
          <Mass x1={72 - 14 * t} y1={0} x2={72 - 14 * t} y2={-oben} text="" />
        </svg>
      </div>
      <button type="button" className="still" onClick={() => setHalt(!halt)}>{halt ? "Wind starten" : "Wind anhalten"}</button>
      <dl className="ablesen">
        <div>
          <dt>Ragt über das Autodach</dt>
          <dd className="zahl">{hoch ? "97" : "35"} cm</dd>
        </div>
        <div>
          <dt>Mehrverbrauch bei Tempo 90, berechnet</dt>
          <dd className="zahl">{hoch ? n0(ref) : `${n0(von)} bis ${n0(bis)}`} kWh<span className="einheit">je 100&nbsp;km</span></dd>
        </div>
      </dl>
    </div>
  );
}
