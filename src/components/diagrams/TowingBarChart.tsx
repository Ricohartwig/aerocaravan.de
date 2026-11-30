import { EV_TOWING_1800_PLUS, evName } from '@/config/ev-profiles';
import { VEHICLE_LIST } from '@/config/vehicles';
import { fmt0 } from '@/lib/format';

export function TowingBarChart() {
  const rows = EV_TOWING_1800_PLUS;
  const W = 700;
  const labelW = 220;
  const rowH = 22;
  const top = 64;
  const max = 3500;
  const plotW = W - labelW - 60;
  const sx = (kg: number) => labelW + (kg / max) * plotW;
  const H = top + rows.length * rowH + 30;
  const markers = Object.values(
    VEHICLE_LIST.reduce<Record<number, { kg: number; names: string[] }>>((acc, v) => {
      const kg = v.weights.maxWeightKg;
      (acc[kg] ??= { kg, names: [] }).names.push(v.shortName.replace('Freestyle ', 'FS ').replace('Exclusive Line ', 'FS '));
      return acc;
    }, {})
  );

  return (
    <figure className="w-full">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="tow-title" className="h-auto w-full">
        <title id="tow-title">Anhängelast von Elektroautos ab 1.800 kg im Vergleich zu den zulässigen Gesamtgewichten der CarWo-Caravans</title>
        {[0, 1000, 2000, 3000].map((kg) => (
          <g key={kg}>
            <line x1={sx(kg)} x2={sx(kg)} y1={top - 8} y2={H - 24} stroke="#c9d5d3" />
            <text x={sx(kg)} y={H - 8} textAnchor="middle" fontSize="10.5" fill="#5b6d75" fontFamily="var(--font-mono)">
              {fmt0(kg)} kg
            </text>
          </g>
        ))}
        {markers.map((m, i) => (
          <g key={m.kg}>
            <line x1={sx(m.kg)} x2={sx(m.kg)} y1={top - 30} y2={H - 24} stroke="#9fcc00" strokeWidth={1.5} strokeDasharray="4 3" />
            <text x={sx(m.kg)} y={14 + i * 13} textAnchor="middle" fontSize="9.5" fontWeight={600} fill="#2a3a42">
              {m.names.join(' / ')} · {fmt0(m.kg)} kg
            </text>
            <line x1={sx(m.kg)} x2={sx(m.kg)} y1={18 + i * 13} y2={top - 30} stroke="#9fcc00" strokeWidth={1} />
          </g>
        ))}
        {rows.map((p, i) => {
          const y = top + i * rowH;
          return (
            <g key={p.id}>
              <text x={labelW - 10} y={y + 11} textAnchor="end" dominantBaseline="middle" fontSize="11" fill="#0b1215">
                {evName(p)}
              </text>
              <rect x={labelW} y={y + 3} width={sx(p.maxTowingCapacityKg) - labelW} height={rowH - 7} rx={3} fill={p.maxTowingCapacityKg >= 3000 ? '#0b1215' : '#2a3a42'} />
              <text x={sx(p.maxTowingCapacityKg) + 6} y={y + 11} dominantBaseline="middle" fontSize="10.5" fill="#2a3a42" fontFamily="var(--font-mono)">
                {fmt0(p.maxTowingCapacityKg)}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-sm text-slate">
        Gebremste Anhängelast (Herstellerangabe, stärkste Allrad-/Akkuvariante). Gestrichelte Linien: zulässiges
        Gesamtgewicht der CarWo-Caravans – alle passen mit großer Reserve hinter jedes Fahrzeug dieser Liste.
      </figcaption>
    </figure>
  );
}
