"use client";

import { datei } from "@/lib/bildnamen";
import { useEffect, useRef, useState } from "react";
import { mehrverbrauch, mehrverbrauchReferenz } from "@/lib/rechnen";

/* Alle Längen in Zentimetern, Boden bei 0. Die Luft kommt von rechts. */
const X0 = -210, B = 1330, OBEN = 445, H = 530;
const AUTO_X = 589, DACH = 163, FLACH_X = 122, HOCH_X = 41;
const HEBEL = 44, ZELLE = 10, NX = Math.ceil(B / ZELLE) + 2;

function kontur(x: number, hoch: boolean): number {
  const w = hoch
    ? x > HOCH_X && x < HOCH_X + 420 ? (x > HOCH_X + 382 ? 259 - (x - HOCH_X - 382) * 2.4 : 259) : 0
    : x > FLACH_X && x < FLACH_X + 364 ? (x > FLACH_X + 316 ? 198 - (x - FLACH_X - 316) * 1.7 : 198) : 0;
  const a = x - AUTO_X;
  const auto = a < 0 || a > 470 ? 0 : a < 62 ? 100 + a : a < 235 ? DACH : a < 345 ? DACH - (a - 235) * 0.5 : 108 - (a - 345) * 0.28;
  return Math.max(w, auto);
}

/** Bahnen: Höhe je Startniveau und Stelle, zum Heck hin fällt die Strömung langsam ab */
function bahnen(hoch: boolean): Float32Array {
  const roh = Array.from({ length: NX }, (_, i) => {
    const x = X0 + i * ZELLE;
    let h = kontur(x, hoch);
    const heck = hoch ? HOCH_X : FLACH_X, top = hoch ? 259 : 198;
    // Zwischen Auto und Wohnwagen läuft die Luft über den Spalt hinweg
    if (x > heck + 300 && x < AUTO_X + 70) h = Math.max(h, 150);
    if (x <= heck) h = Math.max(h, top * Math.exp(-(((heck - x) / (hoch ? 420 : 260)) ** 1.5)));
    return h;
  });
  const weich = (s: number) => roh.map((_, i) => {
    let a = 0, g = 0;
    for (let d = -3 * s; d <= 3 * s; d++) { const w = Math.exp((-d * d) / (2 * s * s)); a += w * (roh[Math.min(NX - 1, Math.max(0, i + d))]); g += w; }
    return a / g;
  });
  const nah = weich(3), fern = weich(9);
  const f = new Float32Array(HEBEL * NX);
  for (let k = 0; k < HEBEL; k++) {
    const h = 6 + k * 9.4 + k * k * 0.03, t = Math.min(1, k / 16);
    for (let i = 0; i < NX; i++) {
      const form = Math.max(nah[i] * (1 - t) + fern[i] * t, fern[i] * 0.94);
      f[k * NX + i] = Math.max(form * Math.exp(-h / 520) + h, kontur(X0 + i * ZELLE, hoch) + 4 + k * 5);
    }
  }
  return f;
}

const n0 = (x: number) => Math.round(x).toLocaleString("de-DE");

export function WindSzene() {
  const [hoch, setHoch] = useState(false);
  const [halt, setHalt] = useState(false);
  const flaeche = useRef<HTMLCanvasElement>(null);
  const zustand = useRef({ ziel: 0, halt: false });

  useEffect(() => { zustand.current.ziel = hoch ? 1 : 0; zustand.current.halt = halt; }, [hoch, halt]);

  useEffect(() => {
    const c = flaeche.current, k = c?.getContext("2d");
    if (!c || !k) return;
    // Erst rechnen, wenn der Windkanal in die Nähe kommt
    let F: Float32Array = new Float32Array(0), G: Float32Array = F;
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = zustand.current.ziel, sicht = false, id = 0, vorher = 0, s = 1;
    const N = innerWidth < 768 ? 300 : 620;
    const T = Array.from({ length: N }, () => ({ x: X0 + Math.random() * B, k: Math.random() ** 1.25 * (HEBEL - 1.01), v: 0.75 + Math.random() * 0.5, p: Math.random() * 6.28 }));
    const y = (x: number, h: number) => {
      const u = Math.min(NX - 1.001, Math.max(0, (x - X0) / ZELLE)), i = u | 0, fu = u - i, a = h | 0, fa = h - a;
      const w = (q: Float32Array) => (q[a * NX + i] * (1 - fu) + q[a * NX + i + 1] * fu) * (1 - fa) + (q[(a + 1) * NX + i] * (1 - fu) + q[(a + 1) * NX + i + 1] * fu) * fa;
      return w(F) * (1 - t) + w(G) * t;
    };
    const groesse = () => {
      const r = c.getBoundingClientRect(), d = Math.min(1.75, devicePixelRatio || 1);
      c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); s = c.width / B;
      if (ruhig) male(0);
    };
    const punkt = (x: number, h: number, p: number, z: number) => {
      const heck = FLACH_X + (HOCH_X - FLACH_X) * t, top = 198 + 61 * t;
      let yy = y(x, h);
      if (x < heck && yy < top + 40) {
        const e = Math.min(1, (heck - x) / 130) * (16 + 34 * t) * Math.max(0, 1 - Math.max(0, yy - top) / 40);
        yy += (Math.sin(x * 0.045 + p + z * 0.006) + 0.6 * Math.sin(x * 0.11 - p * 2 + z * 0.011)) * e;
      }
      return Math.max(3, yy);
    };
    const male = (z: number) => {
      if (!F.length) return;
      k.setTransform(s, 0, 0, s, -X0 * s, OBEN * s); k.clearRect(X0, -OBEN, B, H);
      k.lineCap = "round"; k.globalCompositeOperation = "lighter";
      for (const q of T) {
        const L = 34 * q.v, y0 = punkt(q.x, q.k, q.p, z), y1 = punkt(q.x + L * 0.5, q.k, q.p, z), y2 = punkt(q.x + L, q.k, q.p, z);
        const druck = q.x < FLACH_X + (HOCH_X - FLACH_X) * t + 60 ? 0 : Math.min(1, Math.abs(y2 - y0) / L * 1.3);
        const rand = Math.min(1, (q.x - X0) / 90, (X0 + B - q.x) / 120);
        k.strokeStyle = `rgba(${150 + 105 * druck | 0},${200 - 48 * druck | 0},${255 - 175 * druck | 0},${(0.62 - q.k * 0.0085 + druck * 0.3) * Math.max(0, rand)})`;
        k.lineWidth = 2.1 - q.k * 0.022 + druck * 0.7;
        k.beginPath(); k.moveTo(q.x, -y0); k.quadraticCurveTo(q.x + L * 0.5, -y1, q.x + L, -y2); k.stroke();
      }
    };
    const lauf = (z: number) => {
      id = 0;
      const dt = Math.min(50, z - vorher || 16); vorher = z;
      t += (zustand.current.ziel - t) * Math.min(1, dt / 170);
      if (!zustand.current.halt) for (const q of T) { q.x -= dt * 0.52 * q.v; if (q.x < X0 - 20) { q.x = X0 + B; q.k = Math.random() ** 1.25 * (HEBEL - 1.01); } }
      male(zustand.current.halt ? 0 : z);
      if (sicht) id = requestAnimationFrame(lauf);
    };
    const io = new IntersectionObserver(([e]) => { sicht = e.isIntersecting; if (sicht && !F.length) { F = bahnen(false); G = bahnen(true); if (ruhig) male(0); } if (sicht && !ruhig && !id) { vorher = 0; id = requestAnimationFrame(lauf); } }, { rootMargin: "200px" });
    const ro = new ResizeObserver(groesse);
    ro.observe(c); io.observe(c); groesse();
    const uhr = ruhig ? setInterval(() => { if (t !== zustand.current.ziel) { t = zustand.current.ziel; male(0); } }, 200) : 0;
    return () => { cancelAnimationFrame(id); clearInterval(uhr); io.disconnect(); ro.disconnect(); };
  }, []);

  const [von, bis] = mehrverbrauch({ breite: 2.03, hoehe: 1.98 }, 90);
  const ref = mehrverbrauchReferenz(90);
  const oben = hoch ? 259 : 198, front = hoch ? HOCH_X + 424 : FLACH_X + 352;
  const bild = (n: string, w: number, x: number, b: number, h: number, an = true) => (
    <image href={`/szenen/${datei(n)}-${w}.avif`} x={x - 14} y={-(h - 2)} width={b} height={h} style={{ opacity: an ? 1 : 0, transition: "opacity .45s" }} />
  );

  return (
    <div className="wind">
      <div className="wind-buehne">
        <div className="wind-roll">
          <svg viewBox={`${X0} ${-OBEN} ${B} ${H}`} role="img" aria-label={hoch ? "E-SUV mit 2,59 Meter hohem Wohnwagen: 96 Zentimeter ragen über das Autodach in den Wind" : "E-SUV mit 1,98 Meter hohem Mini Freestyle: nur 35 Zentimeter ragen über das Autodach in den Wind"}>
            <defs>
              <linearGradient id="w-boden" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#1c3a69" /><stop offset="1" stopColor="#0a1730" /></linearGradient>
              <filter id="w-weich"><feGaussianBlur stdDeviation="7" /></filter>
            </defs>
            <rect x={X0} y="0" width={B} height="90" fill="url(#w-boden)" />
            <g filter="url(#w-weich)" fill="#040a17" opacity=".85"><ellipse cx={hoch ? 260 : 320} cy="4" rx={hoch ? 220 : 185} ry="8" /><ellipse cx={AUTO_X + 235} cy="4" rx="240" ry="8" /></g>
            {bild("wind-hoch", 1680, HOCH_X, 560, 275, hoch)}
            {bild("wind-flach", 1440, FLACH_X, 480, 210, !hoch)}
            {bild("wind-auto", 1470, AUTO_X, 490, 180)}
          </svg>
          <canvas ref={flaeche} aria-hidden="true" />
          <svg className="wind-marken" viewBox={`${X0} ${-OBEN} ${B} ${H}`} aria-hidden="true">
            <rect x={front} width="9" fill="#ff8a4a" style={{ y: -oben, height: oben - DACH, transition: "all .45s" }} />
            <path d={`M${front - 8}-${DACH} H${AUTO_X + 235}`} stroke="#ff8a4a" strokeWidth="2.5" strokeDasharray="9 8" />
            <text x={front + 24} y={-DACH - 14} fill="#ffb48a" style={{ fontFamily: "var(--schrift-schild)", fontWeight: 800, fontSize: 54, paintOrder: "stroke", stroke: "#0b1a35", strokeWidth: 12, strokeLinejoin: "round" }}>{oben - DACH} cm im Wind</text>
          </svg>
        </div>
      </div>
      <div className="innen wind-fuss">
        <div className="stapel">
          <div className="wahl" role="group" aria-label="Wohnwagen wählen">
            <button type="button" aria-pressed={!hoch} onClick={() => setHoch(false)}>Mini Freestyle, 1,98&nbsp;m</button>
            <button type="button" aria-pressed={hoch} onClick={() => setHoch(true)}>Üblich, 2,59&nbsp;m</button>
          </div>
          <button type="button" className="still" onClick={() => setHalt(!halt)}>{halt ? "Wind starten" : "Wind anhalten"}</button>
        </div>
        <dl className="ablesen" aria-live="polite">
          <div><dt>Ragt über das Autodach</dt><dd className="zahl">{oben - DACH} cm</dd></div>
          <div><dt>Mehrverbrauch bei Tempo 90, berechnet</dt><dd className="zahl">{hoch ? n0(ref) : `${n0(von)} bis ${n0(bis)}`} kWh<span className="einheit">je 100&nbsp;km</span></dd></div>
        </dl>
      </div>
    </div>
  );
}
