'use client';

import { useMemo, useState } from 'react';
import { ArrowDownUp } from 'lucide-react';
import { EV_PROFILES, evName, type BidiStatus, type EvProfile } from '@/config/ev-profiles';
import { VEHICLES } from '@/config/vehicles';
import { calculateEvCaravanRange } from '@/lib/physics';
import { fmt0, fmt1, fmtKg } from '@/lib/format';

type SortKey = 'tow' | 'battery' | 'stage';

const MIN_TOW = [1800, 2000, 2400, 3000] as const;

const STATUS_STYLE: Record<BidiStatus, string> = {
  ja: 'bg-volt text-ink',
  angekündigt: 'bg-air/30 text-ink',
  nein: 'bg-fog text-slate',
  'k.A.': 'bg-fog text-slate',
};

function Status({ s }: { s: BidiStatus }) {
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[0.7rem] font-semibold ${STATUS_STYLE[s]}`}>{s}</span>;
}

export function EvMarketTable() {
  const [minTow, setMinTow] = useState<number>(1800);
  const [onlyV2l, setOnlyV2l] = useState(false);
  const [onlyV2h, setOnlyV2h] = useState(false);
  const [sort, setSort] = useState<SortKey>('tow');
  const x4 = VEHICLES['beauer-x4'];

  const rows = useMemo(() => {
    const stage = (p: EvProfile) =>
      calculateEvCaravanRange({ batteryNetKwh: p.batteryNetKwh, soloKwhAt90: p.soloKwhAt90, speedKmh: 90, vehicle: x4 }).stage80to10Km;
    return EV_PROFILES.filter((p) => p.maxTowingCapacityKg >= minTow)
      .filter((p) => !onlyV2l || p.v2lSupported)
      .filter((p) => !onlyV2h || p.v2hStatusDe === 'ja')
      .map((p) => ({ p, stage: stage(p) }))
      .sort((a, b) =>
        sort === 'tow'
          ? b.p.maxTowingCapacityKg - a.p.maxTowingCapacityKg || b.p.batteryNetKwh - a.p.batteryNetKwh
          : sort === 'battery'
            ? b.p.batteryNetKwh - a.p.batteryNetKwh
            : b.stage - a.stage
      );
  }, [minTow, onlyV2l, onlyV2h, sort, x4]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition ${active ? 'border-ink bg-ink text-paper' : 'border-mist bg-paper hover:border-ink'}`;

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Mindest-Anhängelast" className="flex flex-wrap gap-2">
          {MIN_TOW.map((t) => (
            <button key={t} type="button" aria-pressed={minTow === t} onClick={() => setMinTow(t)} className={chip(minTow === t)}>
              ≥ {fmt0(t)} kg
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" aria-pressed={onlyV2l} onClick={() => setOnlyV2l((v) => !v)} className={chip(onlyV2l)}>
            nur V2L
          </button>
          <button type="button" aria-pressed={onlyV2h} onClick={() => setOnlyV2h((v) => !v)} className={chip(onlyV2h)}>
            V2H in DE verfügbar
          </button>
          <label className="ml-1 flex items-center gap-2 text-sm text-steel">
            <ArrowDownUp className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Sortieren nach</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="rounded-full border border-mist bg-paper px-3 py-2 text-sm text-ink">
              <option value="tow">Anhängelast</option>
              <option value="battery">Akkugröße</option>
              <option value="stage">Etappe mit Beauer X4</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-4 text-sm text-slate" aria-live="polite">
        {rows.length} Fahrzeuge · Etappe = 80 → 10 % mit {x4.shortName} ({fmtKg(x4.weights.maxWeightKg)}) bei 90 km/h, Modellrechnung
      </p>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-mist bg-paper">
        <table className="data-table min-w-[980px]">
          <thead>
            <tr>
              <th>Modell / Variante</th>
              <th>Anhängelast</th>
              <th>Stützlast</th>
              <th>Akku netto</th>
              <th>Solo @90</th>
              <th>DC max</th>
              <th>V2L</th>
              <th>V2H DE</th>
              <th>V2G DE</th>
              <th>Etappe X4</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ p, stage }) => (
              <tr key={p.id}>
                <td>
                  <span className="font-semibold text-ink">
                    {evName(p)}
                  </span>
                  <span className="block text-xs text-slate">
                    {p.variant} · {p.modelYear}
                  </span>
                </td>
                <td className="font-mono">
                  <span className="font-semibold text-ink">{fmtKg(p.maxTowingCapacityKg)}</span>
                  {p.towingNote && <span className="block max-w-[180px] font-sans text-xs text-slate">{p.towingNote}</span>}
                </td>
                <td className="font-mono">{p.maxNoseWeightKg ? fmtKg(p.maxNoseWeightKg) : 'k. A.'}</td>
                <td className="font-mono">{fmt1(p.batteryNetKwh)} kWh</td>
                <td className="font-mono">{fmt1(p.soloKwhAt90)}</td>
                <td className="font-mono">{fmt0(p.dcKw)} kW</td>
                <td className="font-mono">{p.v2lSupported ? (p.v2lMaxKw ? `${fmt1(p.v2lMaxKw)} kW` : 'ja') : '–'}</td>
                <td>
                  <Status s={p.v2hStatusDe} />
                </td>
                <td>
                  <Status s={p.v2gStatusDe} />
                </td>
                <td className="font-mono">{fmt0(stage)} km</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
