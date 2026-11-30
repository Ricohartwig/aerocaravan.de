import { VEHICLES, type VehicleSlug } from '@/config/vehicles';
import { STANDARD_CARAVAN } from '@/lib/aero-curve';
import { fmt2 } from '@/lib/format';

const S = 78;
const GROUND = 262;
const EV = { widthM: 1.9, heightM: 1.65 };

function evPath(cx: number) {
  const w = EV.widthM * S;
  const h = EV.heightM * S;
  const l = cx - w / 2;
  const r = cx + w / 2;
  const top = GROUND - h;
  const roofInset = w * 0.17;
  const beltY = top + h * 0.42;
  return `M ${l + 6} ${GROUND - 18}
    L ${l} ${beltY + 18} Q ${l} ${beltY} ${l + 10} ${beltY - 4}
    L ${l + roofInset} ${top + 10} Q ${l + roofInset + 4} ${top} ${l + roofInset + 16} ${top}
    L ${r - roofInset - 16} ${top} Q ${r - roofInset - 4} ${top} ${r - roofInset} ${top + 10}
    L ${r - 10} ${beltY - 4} Q ${r} ${beltY} ${r} ${beltY + 18}
    L ${r - 6} ${GROUND - 18} Z`;
}

function Panel({
  cx,
  widthM,
  heightM,
  title,
  sub,
  tone,
}: {
  cx: number;
  widthM: number;
  heightM: number;
  title: string;
  sub: string;
  tone: 'signal' | 'volt';
}) {
  const w = widthM * S;
  const h = heightM * S;
  const x = cx - w / 2;
  const y = GROUND - h;
  const fill = tone === 'signal' ? '#ff6b35' : '#d4ff3a';
  const evW = EV.widthM * S;
  const evTop = GROUND - EV.heightM * S;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h - 14} rx={tone === 'volt' ? 14 : 6} fill={fill} opacity={0.88} />
      <rect x={x} y={y} width={w} height={h - 14} rx={tone === 'volt' ? 14 : 6} fill="url(#hatch)" opacity={0.35} />
      <path d={evPath(cx)} fill="#0b1215" stroke="#5ce1e6" strokeWidth={1.5} />
      <rect x={cx - evW / 2 + 22} y={evTop + 18} width={evW - 44} height={EV.heightM * S * 0.26} rx={6} fill="#2a3a42" />
      <rect x={cx - evW / 2 + 4} y={GROUND - 22} width={20} height={22} rx={4} fill="#0b1215" />
      <rect x={cx + evW / 2 - 24} y={GROUND - 22} width={20} height={22} rx={4} fill="#0b1215" />
      <line x1={x} x2={x + w} y1={y - 14} y2={y - 14} stroke="#5b6d75" strokeWidth={1} />
      <text x={cx} y={y - 20} textAnchor="middle" fontSize="11" fill="#5b6d75" fontFamily="var(--font-mono)">
        {fmt2(widthM)} m
      </text>
      <line x1={x + w + 12} x2={x + w + 12} y1={y} y2={GROUND} stroke="#5b6d75" strokeWidth={1} />
      <text
        x={x + w + 18}
        y={(y + GROUND) / 2}
        fontSize="11"
        fill="#5b6d75"
        fontFamily="var(--font-mono)"
        dominantBaseline="middle"
      >
        {fmt2(heightM)} m
      </text>
      <text x={cx} y={GROUND + 26} textAnchor="middle" fontSize="14" fontWeight={700} fill="#0b1215" fontFamily="var(--font-display)">
        {title}
      </text>
      <text x={cx} y={GROUND + 44} textAnchor="middle" fontSize="11.5" fill="#5b6d75">
        {sub}
      </text>
    </g>
  );
}

export function AeroComparisonDiagram({ vehicleSlug = 'mini-freestyle-300' }: { vehicleSlug?: VehicleSlug }) {
  const v = VEHICLES[vehicleSlug];
  return (
    <figure className="w-full">
      <svg viewBox="0 0 680 330" role="img" aria-labelledby="aero-title aero-desc" className="h-auto w-full">
        <title id="aero-title">Stirnflächenvergleich hinter einem E-SUV</title>
        <desc id="aero-desc">
          Frontansicht: Ein klassischer Wohnwagen mit 2,30 m Breite und 2,60 m Höhe ragt weit über ein 1,65 m hohes
          Elektro-SUV hinaus. Der {v.name} mit {fmt2(v.dimensions.widthDrivingM)} m Breite und{' '}
          {fmt2(v.dimensions.heightDrivingM)} m Höhe bleibt nahezu im Windschatten.
        </desc>
        <defs>
          <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#0b1215" strokeWidth="1.2" />
          </pattern>
        </defs>
        <line x1="10" x2="670" y1={GROUND} y2={GROUND} stroke="#0b1215" strokeWidth={2} />
        <Panel
          cx={180}
          widthM={2.3}
          heightM={2.6}
          title="Klassischer Wohnwagen"
          sub={`Δ(cw·A) ≈ ${fmt2(STANDARD_CARAVAN.deltaCwA)} m²`}
          tone="signal"
        />
        <Panel
          cx={500}
          widthM={v.dimensions.widthDrivingM}
          heightM={v.dimensions.heightDrivingM}
          title={v.shortName}
          sub={`Δ(cw·A) ≈ ${fmt2(v.dimensions.deltaCwA)} m²`}
          tone="volt"
        />
      </svg>
      <figcaption className="mt-3 text-sm text-slate">
        Farbige Fläche = Teil des Caravans, der über die Silhouette des Zugfahrzeugs (1,90 × 1,65 m) hinausragt und
        frontal angeströmt wird. Maßstabsgetreu, Werte aus unserem Gespann-Modell.
      </figcaption>
    </figure>
  );
}
