"use client";

import { useEffect, useRef, useState } from "react";
import { Kabel } from "./Kabel";
import { Szene } from "./Szene";

/** Rechenbeispiel, gleiche Gerätewerte wie im Simulator */
const AKKU = 77;
const SCHRITTE = [
  { uhr: "18:00", titel: "Ankommen und einstecken", text: "Hubdach hoch, V2L-Adapter ins Auto, Schutzschalter dazwischen. Der Wohnwagen hat Strom.", kwh: 0 },
  { uhr: "18:30", titel: "Kochen mit Induktion", text: "Eine halbe Stunde auf mittlerer Stufe braucht 0,6 kWh. Der Kühlschrank läuft nebenbei mit.", kwh: 0.65 },
  { uhr: "22:00", titel: "Licht, Musik, Handys laden", text: "Ein ganzer Abend kommt auf 0,24 kWh. Das fällt am Akku kaum auf.", kwh: 1.05 },
  { uhr: "03:00", titel: "Leise heizen", text: "Die Truma Eezy läuft auf kleiner Stufe mit 450 Watt. In acht Stunden sind das 3,6 kWh.", kwh: 3.1 },
  { uhr: "07:00", titel: "Kaffee, Dach runter, weiter", text: "Die ganze Nacht hat rund 5 kWh gekostet, also etwa 7 % eines 77-kWh-Akkus.", kwh: 5.2 },
] as const;
/** Ab wann das nächste Bild einblendet: Beginn und Ende auf dem Scrollweg */
const BLENDEN = [["b", 0.3, 0.44], ["c", 0.54, 0.66], ["d", 0.78, 0.92]] as const;
const n = (x: number, s = 1) => x.toLocaleString("de-DE", { minimumFractionDigits: s, maximumFractionDigits: s });

export function NachtSzene() {
  const weg = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    let wartet = 0;
    const lies = () => {
      wartet = 0;
      const w = weg.current;
      if (!w) return;
      const r = w.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      for (const [s, a, b] of BLENDEN) w.style.setProperty(`--${s}`, Math.min(1, Math.max(0, (p - a) / (b - a))).toFixed(3));
      w.style.setProperty("--p", p.toFixed(3));
      setI(Math.min(SCHRITTE.length - 1, Math.floor(p * SCHRITTE.length)));
    };
    const roll = () => { if (!wartet) wartet = requestAnimationFrame(lies); };
    roll();
    addEventListener("scroll", roll, { passive: true });
    addEventListener("resize", roll);
    return () => { cancelAnimationFrame(wartet); removeEventListener("scroll", roll); removeEventListener("resize", roll); };
  }, []);

  const kwh = SCHRITTE[i].kwh, rest = 100 - (kwh / AKKU) * 100;
  return (
    <div ref={weg} className="nacht-weg">
      <div className="nacht-fest" data-hell={i < 2 || i === 4 ? "" : undefined}>
        <div className="nacht-bilder">
          <Szene name="platz-a" hoch="platz-hoch-a" alt="Mini Freestyle mit offenem Hubdach am See. Ein gelbes Kabel führt über einen Schutzschalter zum E-Auto." />
          {BLENDEN.map(([s]) => <Szene key={s} name={`platz-${s}`} hoch={`platz-hoch-${s}`} alt="" className={`blende-${s}`} />)}
          <Kabel />
        </div>
        <div className="innen nacht-text">
          <ol>
            {SCHRITTE.map((s, j) => (
              <li key={s.uhr} className={i === j ? "an" : undefined}>
                <span className="uhr zahl">{s.uhr}</span>
                <h3>{s.titel}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="nacht-akku">
            <div className="akku" aria-hidden="true"><i style={{ width: `${rest}%` }} /></div>
            <p className="zahl"><strong>{n(rest, 0)}&nbsp;%</strong> Akku im Auto, {n(kwh)}&nbsp;kWh verbraucht</p>
          </div>
        </div>
      </div>
    </div>
  );
}
