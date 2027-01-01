"use client";

import { datei } from "@/lib/bildnamen";
import { useCallback, useEffect, useRef, useState } from "react";
import { etappe, mehrverbrauch, mehrverbrauchReferenz, verbrauchSolo } from "@/lib/rechnen";

/* Gleiche Einheiten wie im Windkanal: 100 = 1 m, Boden bei 0. Die Landschaft fährt, das Gespann bleibt im Bild. */
const AKKU = 77, X0 = -560, B = 1860, OBEN = 325, H = 400, AUTO_X = 589;
const JE_KM = 210, DAUER = 11000;
const n0 = (x: number) => Math.round(x).toLocaleString("de-DE");
const n5 = (x: number) => Math.round(x / 5) * 5;
const reichweiten = (v: number) => {
  const [a, b] = mehrverbrauch({ breite: 2.03, hoehe: 1.98 }, v);
  const km = (m: number) => etappe(AKKU, verbrauchSolo(v), m, 0.9);
  return { hoch: km(mehrverbrauchReferenz(v)), von: km(b), bis: km(a) };
};
const HUEGEL = "M0 0 V-70 C120 -150 240 -140 360 -95 S600 -40 720 -105 S980 -170 1120 -110 S1300 -50 1400 -70 V0Z";
const BAEUME = [[60, 120], [150, 90], [420, 140], [480, 100], [800, 110], [1010, 150], [1080, 105], [1290, 95]] as const;

type Spur = { fern: SVGGElement | null; nah: SVGGElement | null; strich: SVGPathElement | null; saeule: SVGGElement | null; km: HTMLElement | null; akku: HTMLElement | null };
const leer = (): Spur => ({ fern: null, nah: null, strich: null, saeule: null, km: null, akku: null });

export function AkkuRennen() {
  const [tempo, setTempo] = useState(90);
  const [fertig, setFertig] = useState(false);
  const wurzel = useRef<HTMLDivElement>(null);
  const balken = useRef<HTMLDivElement>(null);
  const spuren = useRef({ hoch: leer(), flach: leer() });
  const lauf = useRef(0);
  const r = reichweiten(tempo);

  const zeige = useCallback((spur: Spur, km: number, ziel: number) => {
    const weg = km * JE_KM, rest = Math.max(10, 100 - (km / ziel) * 90);
    spur.fern?.setAttribute("transform", `translate(${-((weg * 0.05) % 1400)} 0)`);
    spur.nah?.setAttribute("transform", `translate(${-((weg * 0.22) % 1400)} 0)`);
    spur.strich?.setAttribute("stroke-dashoffset", String(weg % 200));
    spur.saeule?.setAttribute("transform", `translate(${AUTO_X + 48 + (ziel - km) * JE_KM} 0)`);
    if (spur.km) spur.km.textContent = n0(km);
    if (spur.akku) { spur.akku.style.width = `${rest}%`; spur.akku.dataset.leer = rest <= 11 ? "ja" : ""; }
  }, []);

  const starte = useCallback((v: number) => {
    cancelAnimationFrame(lauf.current);
    const z = reichweiten(v), mitte = (z.von + z.bis) / 2;
    const setze = (km: number) => {
      zeige(spuren.current.hoch, Math.min(km, z.hoch), z.hoch);
      zeige(spuren.current.flach, Math.min(km, mitte), mitte);
      balken.current?.style.setProperty("--km", String(km));
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setze(z.bis); setFertig(true); return; }
    setFertig(false);
    let t0 = 0;
    const bild = (t: number) => {
      t0 ||= t;
      const p = Math.min(1, (t - t0) / DAUER);
      setze((p * p * (3 - 2 * p) * 0.35 + p * 0.65) * mitte);
      if (p < 1) lauf.current = requestAnimationFrame(bild);
      else { setze(mitte); balken.current?.style.setProperty("--km", String(z.bis)); setFertig(true); }
    };
    lauf.current = requestAnimationFrame(bild);
  }, [zeige]);

  useEffect(() => {
    const el = wurzel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); starte(90); } }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(lauf.current); };
  }, [starte]);

  const bahn = (art: "hoch" | "flach") => {
    const s = (k: keyof Spur) => (el: unknown) => { (spuren.current[art] as Record<string, unknown>)[k] = el; };
    const hoch = art === "hoch";
    return (
      <div className={`spur ${art}`}>
        <div className="spur-kopf">
          <h3>{hoch ? "Üblicher Wohnwagen, 2,59\u00a0m" : "Mini Freestyle, 1,98\u00a0m"}</h3>
          <p className="spur-km"><b ref={s("km")} className="zahl">0</b> km</p>
          <div className="akku" aria-hidden="true"><i ref={s("akku")} style={{ width: "100%" }} /></div>
        </div>
        <div className="spur-bild">
          <svg viewBox={`${X0} ${-OBEN} ${B} ${H}`} aria-hidden="true">
            <defs>
              <linearGradient id={`h-${art}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#16305c" /><stop offset=".62" stopColor="#7d6a8d" /><stop offset="1" stopColor="#f0a981" /></linearGradient>
              <linearGradient id={`l-${art}`}><stop stopColor="#fff3cf" stopOpacity=".55" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></linearGradient>
            </defs>
            <rect x={X0} y={-OBEN} width={B} height={OBEN} fill={`url(#h-${art})`} />
            <g ref={s("fern")}>{[-700, 700, 2100, 3500].map((x) => <path key={x} d={HUEGEL} transform={`translate(${x} 0) scale(1 1.25)`} fill="#7a6384" />)}</g>
            <g ref={s("nah")} fill="#2b3350">{[-700, 700, 2100, 3500].map((x) => <g key={x} transform={`translate(${x} 0)`}>{BAEUME.map(([bx, h]) => <path key={bx} d={`M${bx} ${-h - 20} l${h * 0.17} ${h * 0.42} h${-h * 0.07} l${h * 0.13} ${h * 0.36} h${-h * 0.08} l${h * 0.12} ${h * 0.34 + 20} h${-h * 0.54} l${h * 0.12} ${-h * 0.34 - 20} h${-h * 0.08} l${h * 0.13} ${-h * 0.36} h${-h * 0.07}Z`} />)}<rect width="1400" y="-9" height="9" /></g>)}</g>
            <rect x={X0} y="0" width={B} height="80" fill="#262b3d" />
            <path ref={s("strich")} d={`M${X0} 48 H${X0 + B + 400}`} stroke="#e9e4da" strokeWidth="6" strokeDasharray="90 110" />
            <g ref={s("saeule")} transform={`translate(${AUTO_X + 3000} 0)`}>
              <rect x="-26" y="-236" width="52" height="236" rx="8" fill="#f2f5f8" /><rect x="-18" y="-224" width="36" height="56" rx="4" fill="#0a1730" /><path d="M3-219 l-13 27 h9 l-4 21 15-29 h-9Z" fill="#ffc02e" />
            </g>
            <ellipse cx={hoch ? 260 : 320} cy="5" rx={hoch ? 230 : 195} ry="8" fill="#0b1020" opacity=".55" /><ellipse cx={AUTO_X + 235} cy="5" rx="245" ry="8" fill="#0b1020" opacity=".55" />
            <path d="M1052 -72 L1300 -40 V26 L1052 -54Z" fill={`url(#l-${art})`} />
            <image href={`/szenen/${hoch ? `${datei("wind-hoch")}-1680` : `${datei("wind-flach")}-1440`}.avif`} x={(hoch ? 41 : 122) - 14} y={hoch ? -273 : -208} width={hoch ? 560 : 480} height={hoch ? 275 : 210} />
            <image href={`/szenen/${datei("wind-auto")}-1470.avif`} x={AUTO_X - 14} y="-178" width="490" height="180" />
          </svg>
        </div>
      </div>
    );
  };

  const skala = Math.ceil(r.bis / 50) * 50;
  return (
    <div ref={wurzel} className="rennen">
      <div className="spuren">{bahn("hoch")}{bahn("flach")}</div>
      <div className="innen">
        <div className="wahl" role="group" aria-label="Tempo wählen">
          {[80, 90, 100].map((v) => <button key={v} type="button" aria-pressed={v === tempo} onClick={() => { setTempo(v); starte(v); }}>Tempo {v}</button>)}
          <button type="button" className="still" onClick={() => starte(tempo)}>Noch einmal fahren</button>
        </div>
        <div ref={balken} className="strecke" style={{ "--skala": skala, "--km": 0 } as React.CSSProperties} aria-hidden="true">
          <div className="fremd" style={{ "--ziel": r.hoch } as React.CSSProperties}><i /></div>
          <div className="eigen" style={{ "--ziel": r.von, "--bis": r.bis } as React.CSSProperties}><i /><u /></div>
        </div>
        <p className="rennen-ergebnis" aria-live="polite">{fertig ? <>Mit derselben Akkuladung kommst du flach <strong>{n5(r.von) - n5(r.hoch)} bis {n5(r.bis) - n5(r.hoch)}&nbsp;km</strong> weiter: rund {n5(r.von)} bis {n5(r.bis)}&nbsp;km statt {n5(r.hoch)}&nbsp;km.</> : "Beide Gespanne starten mit vollem Akku und fahren bis 10 %."}</p>
      </div>
    </div>
  );
}
