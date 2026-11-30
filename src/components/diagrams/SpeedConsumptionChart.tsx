import { VEHICLES } from '@/config/vehicles';
import { STANDARD_CARAVAN, soloKwhAt, trailerDeltaKwh } from '@/lib/aero-curve';
import { fmt1 } from '@/lib/format';

const W = 680;
const H = 360;
const PAD = { l: 56, r: 150, t: 24, b: 48 };
const X0 = 60;
const X1 = 100;
const Y0 = 10;
const Y1 = 45;

const sx = (kmh: number) => PAD.l + ((kmh - X0) / (X1 - X0)) * (W - PAD.l - PAD.r);
const sy = (kwh: number) => H - PAD.b - ((kwh - Y0) / (Y1 - Y0)) * (H - PAD.t - PAD.b);

export function SpeedConsumptionChart({ soloKwhAt90 = 16 }: { soloKwhAt90?: number }) {
  const mini = VEHICLES['mini-freestyle-300'];
  const speeds = Array.from({ length: 41 }, (_, i) => X0 + i);
  const series = [
    { label: 'E-SUV solo', color: '#5ce1e6', f: (s: number) => soloKwhAt(s, soloKwhAt90) },
    {
      label: mini.shortName,
      color: '#9fcc00',
      f: (s: number) => soloKwhAt(s, soloKwhAt90) + trailerDeltaKwh(s, mini.dimensions.deltaCwA, mini.weights.maxWeightKg).total,
    },
    {
      label: 'Klassischer Caravan',
      color: '#ff6b35',
      f: (s: number) =>
        soloKwhAt(s, soloKwhAt90) + trailerDeltaKwh(s, STANDARD_CARAVAN.deltaCwA, STANDARD_CARAVAN.massKg).total,
    },
  ];

  return (
    <figure className="w-full">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="sc-title" className="h-auto w-full">
        <title id="sc-title">Verbrauch in kWh/100 km über der Geschwindigkeit</title>
        {[10, 15, 20, 25, 30, 35, 40, 45].map((y) => (
          <g key={y}>
            <line x1={PAD.l} x2={W - PAD.r} y1={sy(y)} y2={sy(y)} stroke="#c9d5d3" strokeWidth={1} />
            <text x={PAD.l - 10} y={sy(y)} textAnchor="end" dominantBaseline="middle" fontSize="11" fill="#5b6d75" fontFamily="var(--font-mono)">
              {y}
            </text>
          </g>
        ))}
        {[60, 70, 80, 90, 100].map((x) => (
          <text key={x} x={sx(x)} y={H - PAD.b + 20} textAnchor="middle" fontSize="11" fill="#5b6d75" fontFamily="var(--font-mono)">
            {x}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" fontSize="11.5" fill="#2a3a42">
          Geschwindigkeit in km/h
        </text>
        <text x={14} y={PAD.t + 4} fontSize="11.5" fill="#2a3a42">
          kWh/100 km
        </text>
        {series.map((s) => {
          const d = speeds.map((v, i) => `${i ? 'L' : 'M'} ${sx(v).toFixed(1)} ${sy(s.f(v)).toFixed(1)}`).join(' ');
          const end = s.f(X1);
          return (
            <g key={s.label}>
              <path d={d} fill="none" stroke={s.color} strokeWidth={3.5} strokeLinecap="round" />
              <circle cx={sx(X1)} cy={sy(end)} r={5} fill={s.color} />
              <text x={sx(X1) + 12} y={sy(end) - 7} fontSize="12" fontWeight={700} fill="#0b1215">
                {s.label}
              </text>
              <text x={sx(X1) + 12} y={sy(end) + 9} fontSize="11" fill="#5b6d75" fontFamily="var(--font-mono)">
                {fmt1(end)} kWh
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-sm text-slate">
        Modellrechnung für ein E-SUV mit {fmt1(soloKwhAt90)} kWh/100 km solo bei 90 km/h. Der Abstand der Kurven wächst
        mit dem Quadrat der Geschwindigkeit – genau hier entscheidet die Stirnfläche.
      </figcaption>
    </figure>
  );
}
