import { MODELLE } from "@/lib/modelle";
import { Flach, X4Fahrt } from "./Zeichnung";

export function ModellReihe() {
  let x = 30;
  const pos = MODELLE.map((m) => { const p = x; x += m.laenge * 100 + 55; return p; });
  return (
    <div className="reihe" tabIndex={0} role="region" aria-label="Alle Modelle im gleichen Maßstab, seitlich verschiebbar">
      <svg viewBox={`0 -330 ${x} 420`} role="img" aria-label="Sechs Wohnwagen nebeneinander. Fünf bleiben unter oder an der 2-Meter-Linie, der Beauer X4 ist 2,65 Meter hoch.">
        <path d={`M0-200 H${x}`} stroke="#10233d" strokeWidth="4" strokeDasharray="18 12" />
        <text x="8" y="-216" fill="#10233d" style={{ fontFamily: "var(--schrift-schild)", fontWeight: 800, fontSize: 44 }}>2 m</text>
        <path d={`M0 0 H${x}`} stroke="#8fa2b5" strokeWidth="6" />
        {MODELLE.map((m, i) => (
          <g key={m.slug}>
            {m.reihe === "Beauer" ? <X4Fahrt x={pos[i]} /> : <Flach x={pos[i]} aufbau={m.aufbau} laenge={m.laenge} hoehe={m.hoehe} tuer={m.slug !== "mini-freestyle-270"} />}
            <text x={pos[i]} y="56" fill="#10233d" style={{ fontFamily: "var(--schrift-schild)", fontWeight: 780, fontSize: 48 }}>{m.reihe === "Mini Freestyle" ? `Freestyle ${m.kurz}` : m.name}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
