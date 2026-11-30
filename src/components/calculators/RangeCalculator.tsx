'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { VEHICLES, VEHICLE_LIST, type VehicleSlug } from '@/config/vehicles';
import { EV_PROFILES, EV_PROFILES_BY_ID, evLabel } from '@/config/ev-profiles';
import { calculateEvCaravanRange } from '@/lib/physics';
import { fmt0, fmt1, fmtKg } from '@/lib/format';

const SPEEDS = [80, 90, 100] as const;
const TRIP_KM = 600;
const CUSTOM = 'custom';

export function RangeCalculator({
  initialEvId = 'kia-ev6-84',
  initialVehicle = 'mini-freestyle-300',
}: {
  initialEvId?: string;
  initialVehicle?: VehicleSlug;
}) {
  const [evId, setEvId] = useState(initialEvId);
  const [vehicleSlug, setVehicleSlug] = useState<VehicleSlug>(initialVehicle);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(90);
  const [customBattery, setCustomBattery] = useState(77);
  const [customSolo, setCustomSolo] = useState(17);

  const ev = evId === CUSTOM ? null : EV_PROFILES_BY_ID[evId];
  const vehicle = VEHICLES[vehicleSlug];
  const batteryNetKwh = ev?.batteryNetKwh ?? customBattery;
  const soloKwhAt90 = ev?.soloKwhAt90 ?? customSolo;

  const r = useMemo(
    () => calculateEvCaravanRange({ batteryNetKwh, soloKwhAt90, speedKmh: speed, vehicle }),
    [batteryNetKwh, soloKwhAt90, speed, vehicle]
  );

  const stops = (stage: number, first: number) => Math.max(0, Math.ceil((TRIP_KM - first) / stage));
  const firstStandard = Math.round(((batteryNetKwh * 0.9) / r.standardCaravanKwh) * 100);
  const stopsAero = stops(r.stage80to10Km, r.range100to10Km);
  const stopsStd = stops(r.standardStage80to10Km, firstStandard);
  const overTow = ev && ev.maxTowingCapacityKg < vehicle.weights.maxWeightKg;
  const maxBar = r.standardCaravanKwh;

  const below = EV_PROFILES.filter((p) => p.maxTowingCapacityKg < 1800);
  const above = EV_PROFILES.filter((p) => p.maxTowingCapacityKg >= 1800);

  const field = 'mt-1.5 w-full rounded-xl border border-mist bg-paper px-4 py-3 text-ink focus:border-ink focus:outline-none';

  return (
    <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
      <form className="space-y-6 rounded-3xl bg-fog p-6 sm:p-8" onSubmit={(e) => e.preventDefault()}>
        <label className="block text-sm font-semibold">
          Zugfahrzeug
          <select value={evId} onChange={(e) => setEvId(e.target.value)} className={field}>
            <optgroup label="Anhängelast ab 1.800 kg">
              {above.map((p) => (
                <option key={p.id} value={p.id}>
                  {evLabel(p)}
                </option>
              ))}
            </optgroup>
            <optgroup label="Anhängelast unter 1.800 kg">
              {below.map((p) => (
                <option key={p.id} value={p.id}>
                  {evLabel(p)}
                </option>
              ))}
            </optgroup>
            <option value={CUSTOM}>Eigene Werte eingeben …</option>
          </select>
        </label>

        {ev ? (
          <dl className="grid grid-cols-3 gap-3 font-mono text-xs text-steel">
            <div>
              <dt className="text-slate">Akku netto</dt>
              <dd className="text-ink">{fmt1(ev.batteryNetKwh)} kWh</dd>
            </div>
            <div>
              <dt className="text-slate">Solo @90</dt>
              <dd className="text-ink">{fmt1(ev.soloKwhAt90)} kWh</dd>
            </div>
            <div>
              <dt className="text-slate">Anhängelast</dt>
              <dd className="text-ink">{fmtKg(ev.maxTowingCapacityKg)}</dd>
            </div>
          </dl>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <label className="text-sm font-semibold">
              Akku netto (kWh)
              <input type="number" min={30} max={150} step={0.1} value={customBattery} onChange={(e) => setCustomBattery(Number(e.target.value) || 0)} className={field} />
            </label>
            <label className="text-sm font-semibold">
              Solo @ 90 km/h (kWh/100 km)
              <input type="number" min={10} max={40} step={0.1} value={customSolo} onChange={(e) => setCustomSolo(Number(e.target.value) || 0)} className={field} />
            </label>
          </div>
        )}

        <label className="block text-sm font-semibold">
          Wohnwagen
          <select value={vehicleSlug} onChange={(e) => setVehicleSlug(e.target.value as VehicleSlug)} className={field}>
            {VEHICLE_LIST.map((v) => (
              <option key={v.slug} value={v.slug}>
                {v.name} ({fmtKg(v.weights.maxWeightKg)})
              </option>
            ))}
          </select>
        </label>

        <fieldset>
          <legend className="text-sm font-semibold">Reisegeschwindigkeit</legend>
          <div className="mt-2 grid grid-cols-3 gap-1 rounded-full bg-paper p-1">
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={speed === s}
                onClick={() => setSpeed(s)}
                className={`rounded-full py-2.5 text-sm font-semibold transition ${speed === s ? 'bg-ink text-paper' : 'text-steel hover:text-ink'}`}
              >
                {s} km/h
              </button>
            ))}
          </div>
          {speed === 100 && (
            <p className="mt-2 text-xs text-slate">
              100 km/h nur mit Tempo-100-Zulassung (Faktor {vehicle.weights.tempo100Factor.toString().replace('.', ',')} beim{' '}
              {vehicle.shortName}).
            </p>
          )}
        </fieldset>

        {overTow && (
          <p role="alert" className="flex gap-2 rounded-xl bg-signal/10 p-3 text-sm">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
            Die Anhängelast ({fmtKg(ev.maxTowingCapacityKg)}) liegt unter dem zGG des {vehicle.shortName} (
            {fmtKg(vehicle.weights.maxWeightKg)}).
          </p>
        )}
      </form>

      <div aria-live="polite">
        <div className="grid gap-6 sm:grid-cols-3">
          <Kpi label="Gespann-Verbrauch" value={`${fmt1(r.totalKwhPer100km)}`} unit="kWh/100 km" note={`+${fmt0(r.increasePercent)} % ggü. solo`} />
          <Kpi label="Etappe 80 → 10 %" value={fmt0(r.stage80to10Km)} unit="km" note="typischer Ladestopp-Abstand" highlight />
          <Kpi label="Erste Etappe 100 → 10 %" value={fmt0(r.range100to10Km)} unit="km" note="vollgeladen gestartet" />
        </div>

        <div className="mt-10">
          <h3 className="font-display text-xl font-bold">Vergleich bei {speed} km/h</h3>
          <div className="mt-5 space-y-4">
            <Bar label="Solo" value={r.soloAdjustedKwh} max={maxBar} color="bg-air" />
            <Bar label={vehicle.shortName} value={r.totalKwhPer100km} max={maxBar} color="bg-volt" />
            <Bar label="Klassischer Caravan (2,60 m, 1.500 kg)" value={r.standardCaravanKwh} max={maxBar} color="bg-signal" />
          </div>
          <p className="mt-6 text-steel">
            Der {vehicle.shortName} spart <strong className="text-ink">{fmt1(r.savedKwhPer100km)} kWh pro 100 km</strong> gegenüber
            einem klassischen Wohnwagen. Auf {fmt0(TRIP_KM)} km Urlaubsfahrt bedeutet das{' '}
            <strong className="text-ink">
              {stopsAero} statt {stopsStd} Ladestopps
            </strong>{' '}
            ({fmt0(r.standardStage80to10Km)} km Etappe mit klassischem Caravan).
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-mist p-6">
          <h3 className="font-display text-lg font-bold">So setzt sich der Mehrverbrauch zusammen</h3>
          <dl className="mt-4 grid gap-3 font-mono text-sm sm:grid-cols-3">
            <div>
              <dt className="text-slate">Solo (tempo-korrigiert)</dt>
              <dd>{fmt1(r.soloAdjustedKwh)} kWh</dd>
            </div>
            <div>
              <dt className="text-slate">+ Luftwiderstand</dt>
              <dd>{fmt1(r.aeroDeltaKwh)} kWh</dd>
            </div>
            <div>
              <dt className="text-slate">+ Rollwiderstand</dt>
              <dd>{fmt1(r.rollDeltaKwh)} kWh</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-slate">
            Modell: F = ½ · ρ · Δ(cw·A) · v² + m · g · c<sub>r</sub>, Antriebswirkungsgrad 85 %, ρ = 1,225 kg/m³, c<sub>r</sub> =
            0,012, voll beladen (zGG). Ohne Wind, Steigung, Heizung. Realwerte können ±15 % abweichen.
          </p>
        </div>

        <Link
          href={`/wohnwagen/${vehicle.slug}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-paper transition hover:bg-steel"
        >
          {vehicle.name} ansehen <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function Kpi({ label, value, unit, note, highlight }: { label: string; value: string; unit: string; note: string; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl p-5 ${highlight ? 'bg-ink text-paper' : 'bg-fog'}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${highlight ? 'text-volt' : 'text-slate'}`}>{label}</p>
      <p className="font-display mt-2 text-4xl font-extrabold tracking-tight">
        {value} <span className="text-base font-medium opacity-70">{unit}</span>
      </p>
      <p className={`mt-1 text-xs ${highlight ? 'text-paper/60' : 'text-slate'}`}>{note}</p>
    </div>
  );
}

function Bar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="font-mono">{fmt1(value)} kWh/100 km</span>
      </div>
      <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-fog">
        <div className={`bar-fill h-full rounded-full ${color}`} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
    </div>
  );
}
