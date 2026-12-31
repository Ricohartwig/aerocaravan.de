"use client";

import { useEffect, useRef, useState } from "react";
import { Auto, Flach, Tanne } from "./Zeichnung";

/** Rechenbeispiel, gleiche Gerätewerte wie im Simulator */
const AKKU = 77;
const SCHRITTE = [
  { uhr: "18:00", titel: "Ankommen und einstecken", text: "Hubdach hoch, V2L-Adapter ins Auto, Schutzschalter dazwischen. Der Wohnwagen hat Strom.", kwh: 0 },
  { uhr: "18:30", titel: "Kochen mit Induktion", text: "Eine halbe Stunde auf mittlerer Stufe braucht 0,6 kWh. Der Kühlschrank läuft nebenbei mit.", kwh: 0.65 },
  { uhr: "22:00", titel: "Licht, Musik, Handys laden", text: "Ein ganzer Abend kommt auf 0,24 kWh. Das fällt am Akku kaum auf.", kwh: 1.05 },
  { uhr: "03:00", titel: "Leise heizen", text: "Die Truma Eezy läuft auf kleiner Stufe mit 450 Watt. In acht Stunden sind das 3,6 kWh.", kwh: 3.1 },
  { uhr: "07:00", titel: "Kaffee, Dach runter, weiter", text: "Die ganze Nacht hat rund 5 kWh gekostet, also etwa 7 % eines 77-kWh-Akkus.", kwh: 5.2 },
] as const;

const n = (x: number, s = 1) => x.toLocaleString("de-DE", { minimumFractionDigits: s, maximumFractionDigits: s });

export function NachtSzene() {
  const weg = useRef<HTMLDivElement>(null);
  const fest = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [ruhig, setRuhig] = useState(false);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const pruefe = () => setRuhig(mq.matches);
    pruefe();
    mq.addEventListener("change", pruefe);
    return () => mq.removeEventListener("change", pruefe);
  }, []);

  useEffect(() => {
    if (ruhig) return;
    let wartet = false;
    const lies = () => {
      wartet = false;
      const w = weg.current, f = fest.current;
      if (!w || !f) return;
      const r = w.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (64 - r.top) / Math.max(1, r.height - f.offsetHeight)));
      const d = p < 0.8 ? Math.min(1, p / 0.45) : Math.max(0, 1 - (p - 0.8) / 0.2);
      f.style.setProperty("--dunkelheit", d.toFixed(3));
      f.style.setProperty("--mitte", (1 - Math.abs(2 * d - 1)).toFixed(3));
      setI(Math.min(SCHRITTE.length - 1, Math.floor(p * SCHRITTE.length)));
    };
    const roll = () => { if (!wartet) { wartet = true; requestAnimationFrame(lies); } };
    roll();
    addEventListener("scroll", roll, { passive: true });
    addEventListener("resize", roll);
    return () => { removeEventListener("scroll", roll); removeEventListener("resize", roll); };
  }, [ruhig]);

  if (ruhig) {
    return (
      <div className="innen">
        <ol className="nacht-liste">
          {SCHRITTE.map((s) => (
            <li key={s.uhr} className="nacht-karte"><span className="uhr zahl">{s.uhr}</span><h3>{s.titel}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </div>
    );
  }

  const s = SCHRITTE[i];
  const rest = 100 - (s.kwh / AKKU) * 100;
  const licht = i > 0 && i < 4;
  return (
    <div ref={weg} className="nacht-weg">
      <div ref={fest} className="nacht-fest">
        <div className="himmel" aria-hidden="true" />
        <div className="innen nacht-text">
          <div className="nacht-karte">
            <span className="uhr zahl">{s.uhr}</span>
            <h3>{s.titel}</h3>
            <p>{s.text}</p>
            <div className="akku" aria-hidden="true"><i style={{ width: `${rest}%` }} /></div>
            <p className="klein zahl">Akku im Auto: {n(rest, 0)}&nbsp;%, verbraucht {n(s.kwh)}&nbsp;kWh</p>
          </div>
        </div>
        <div className="buehne" aria-hidden="true">
          <svg viewBox="0 -420 1200 470" preserveAspectRatio="xMidYMax meet">
            <g fill="#e8eff6" opacity={licht ? 0.9 : 0} style={{ transition: "opacity 1s" }}>
              {[[90, -390], [210, -330], [340, -400], [470, -350], [640, -395], [760, -340], [905, -385], [1020, -320], [1130, -400], [560, -300]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={x % 3 ? 2 : 3} />)}
            </g>
            <path d="M-1200-70 Q-900-150 -600-90 T0-60 Q200-150 420-90 T860-110 T1200-80 Q1500-140 1800-90 T2400-80 V60 H-1200Z" fill="#12294a" opacity=".9" />
            <Tanne x={70} h={330} ton="#0d2341" /><Tanne x={150} h={250} ton="#102a4d" /><Tanne x={1130} h={310} ton="#0d2341" /><Tanne x={1050} h={230} ton="#102a4d" />
            <rect x="-1200" y="0" width="3600" height="60" fill="#0a1a31" />
            {licht && <path d="M250-60 L170 6 H560 L470-60Z" fill="#ffd98a" opacity=".16" />}
            <Flach x={215} aufbau={3.64} laenge={4.59} hoehe={1.98} offen licht={licht} />
            <Auto x={715} farbe="#3d7aa8" />
            <path d="M733-92 C690-20 640 6 590 4 S520 4 480-40 L470-70" fill="none" stroke="#ffc947" strokeWidth="7" strokeLinecap="round" />
            <rect x="596" y="-14" width="42" height="20" rx="4" fill="#ffc947" />
          </svg>
        </div>
      </div>
    </div>
  );
}
