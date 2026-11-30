import { AUTARKIE_PACKAGES } from '@/config/autarkie-packages';
import { fmt0, fmt1 } from '@/lib/format';

const LOADS = [
  { label: 'Kompressor-Kühlbox', wh: 420, color: '#5ce1e6' },
  { label: 'LED-Licht & Wasserpumpe', wh: 90, color: '#9fcc00' },
  { label: 'Laptop, Handys, Router', wh: 260, color: '#2a3a42' },
  { label: 'Heizungsgebläse / Truma', wh: 180, color: '#5b6d75' },
];

export function EnergyBudgetDiagram() {
  const daily = LOADS.reduce((s, l) => s + l.wh, 0);
  const maxWh = AUTARKIE_PACKAGES[AUTARKIE_PACKAGES.length - 1].usableWh;
  const W = 680;
  const barX = 210;
  const barW = W - barX - 20;
  const scale = barW / maxWh;
  const offsets = LOADS.map((_, i) => LOADS.slice(0, i).reduce((s, l) => s + l.wh, 0));

  return (
    <figure className="w-full">
      <svg viewBox={`0 0 ${W} 250`} role="img" aria-labelledby="eb-title" className="h-auto w-full">
        <title id="eb-title">Tagesbedarf im Vergleich zur nutzbaren Kapazität der CarWo-Autarkie-Pakete</title>
        <text x={0} y={30} fontSize="12.5" fontWeight={700} fill="#0b1215">
          Tagesbedarf
        </text>
        <text x={0} y={46} fontSize="11" fill="#5b6d75" fontFamily="var(--font-mono)">
          {fmt0(daily)} Wh
        </text>
        {LOADS.map((l, i) => (
          <rect key={l.label} x={barX + offsets[i] * scale} y={18} width={l.wh * scale} height={30} fill={l.color} />
        ))}
        {AUTARKIE_PACKAGES.map((p, i) => {
          const y = 88 + i * 52;
          return (
            <g key={p.id}>
              <text x={0} y={y + 12} fontSize="12.5" fontWeight={700} fill="#0b1215">
                {p.batteryCapacityAh} Ah LiFePO4
              </text>
              <text x={0} y={y + 28} fontSize="11" fill="#5b6d75" fontFamily="var(--font-mono)">
                {fmt0(p.usableWh)} Wh · {fmt1(p.usableWh / daily)} Tage
              </text>
              <rect x={barX} y={y} width={barW} height={30} fill="#e7edeb" />
              <rect x={barX} y={y} width={p.usableWh * scale} height={30} fill="#d4ff3a" />
              {Array.from({ length: Math.floor(p.usableWh / daily) }, (_, d) => (
                <line
                  key={d}
                  x1={barX + (d + 1) * daily * scale}
                  x2={barX + (d + 1) * daily * scale}
                  y1={y}
                  y2={y + 30}
                  stroke="#0b1215"
                  strokeWidth={1.5}
                />
              ))}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-sm text-slate">
        Beispiel-Tagesbedarf von {fmt0(daily)} Wh (Kühlbox, Licht, Pumpe, Elektronik, Heizungsgebläse). Jeder Strich
        markiert einen vollen Tag ohne Nachladen – ohne Solar und ohne V2L.
      </figcaption>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-steel">
        {LOADS.map((l) => (
          <li key={l.label} className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5" style={{ background: l.color }} />
            {l.label} ({fmt0(l.wh)} Wh)
          </li>
        ))}
      </ul>
    </figure>
  );
}
