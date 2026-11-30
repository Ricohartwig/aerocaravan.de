'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { AlertTriangle, BatteryCharging, Car, Plug, Sun } from 'lucide-react';
import { AUTARKIE_PACKAGES } from '@/config/autarkie-packages';
import { EV_PROFILES, EV_PROFILES_BY_ID, evLabel } from '@/config/ev-profiles';
import { fmt0, fmt1, priceLabel } from '@/lib/format';

/** Ladeschlussnahe Systemspannung LiFePO4 (4S), daraus ergeben sich ~397 W bei 30 A bzw. ~662 W bei 50 A */
const CHARGE_VOLTAGE = 13.25;
/** Wirkungsgrad Fahrakku → V2L-Wechselrichter → AC-DC-Lader → LiFePO4 */
const V2L_CHAIN_EFFICIENCY = 0.85;

interface Consumer {
  id: string;
  label: string;
  watts: number;
  hours: number;
  enabled: boolean;
  needsInverter?: boolean;
}

const DEFAULT_CONSUMERS: Consumer[] = [
  { id: 'fridge', label: 'Kompressor-Kühlbox (Ø-Leistung)', watts: 18, hours: 24, enabled: true },
  { id: 'light', label: 'LED-Beleuchtung', watts: 20, hours: 4, enabled: true },
  { id: 'pump', label: 'Wasserpumpe', watts: 50, hours: 0.5, enabled: true },
  { id: 'laptop', label: 'Laptop / Homeoffice', watts: 60, hours: 3, enabled: true },
  { id: 'phones', label: 'Handys, Tablet, Router', watts: 15, hours: 4, enabled: true },
  { id: 'heater', label: 'Heizungsgebläse (Diesel/Gas)', watts: 30, hours: 6, enabled: false },
  { id: 'coffee', label: 'Kaffeemaschine 230 V', watts: 1200, hours: 0.15, enabled: false, needsInverter: true },
  { id: 'induction', label: 'Induktionskochfeld (leistungsbegrenzt)', watts: 1500, hours: 0.5, enabled: false, needsInverter: true },
];

export function AutarkyV2LCalculator({ initialPackageId = 'autarkie-pro-200' }: { initialPackageId?: string }) {
  const [pkgId, setPkgId] = useState(initialPackageId);
  const [consumers, setConsumers] = useState(DEFAULT_CONSUMERS);
  const [solarWh, setSolarWh] = useState(0);
  const v2lCars = EV_PROFILES.filter((p) => p.v2lSupported);
  const [evId, setEvId] = useState(v2lCars.find((c) => c.id === 'kia-ev6-84')?.id ?? v2lCars[0].id);

  const pkg = AUTARKIE_PACKAGES.find((p) => p.id === pkgId) ?? AUTARKIE_PACKAGES[0];
  const ev = EV_PROFILES_BY_ID[evId];

  const res = useMemo(() => {
    const daily = consumers.filter((c) => c.enabled).reduce((s, c) => s + c.watts * c.hours, 0);
    const net = Math.max(0, daily - solarWh);
    const days = net > 0 ? pkg.usableWh / net : Infinity;
    const chargeW = Math.floor(pkg.v2lChargeCurrentA * CHARGE_VOLTAGE);
    const refillHours = pkg.usableWh / chargeW;
    const evKwhPerRefill = pkg.usableWh / V2L_CHAIN_EFFICIENCY / 1000;
    const evPercent = (evKwhPerRefill / ev.batteryNetKwh) * 100;
    const evKmLost = (evKwhPerRefill / ev.soloKwhAt90) * 100;
    const boosterW = Math.floor(pkg.drivingBoosterA * CHARGE_VOLTAGE);
    const driveHoursForDay = daily / boosterW;
    const inverterLoads = consumers.filter((c) => c.enabled && c.needsInverter);
    return { daily, net, days, chargeW, refillHours, evKwhPerRefill, evPercent, evKmLost, boosterW, driveHoursForDay, inverterLoads };
  }, [consumers, solarWh, pkg, ev]);

  const update = (id: string, patch: Partial<Consumer>) =>
    setConsumers((list) => list.map((c) => (c.id === id ? { ...c, ...patch } : c)));

  const field = 'mt-1.5 w-full rounded-xl border border-mist bg-paper px-4 py-3 text-ink focus:border-ink focus:outline-none';

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      <form className="space-y-7" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="text-sm font-semibold">CarWo-Autarkie-Paket</legend>
          <div className="mt-2 grid gap-2">
            {AUTARKIE_PACKAGES.map((p) => (
              <label
                key={p.id}
                className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border-2 px-4 py-3 transition ${
                  p.id === pkgId ? 'border-ink bg-ink text-paper' : 'border-mist hover:border-steel'
                }`}
              >
                <input type="radio" name="pkg" value={p.id} checked={p.id === pkgId} onChange={() => setPkgId(p.id)} className="sr-only" />
                <span>
                  <span className="block font-semibold">
                    {p.batteryCapacityAh} Ah · {p.badge}
                  </span>
                  <span className="block text-xs opacity-70">
                    {fmt0(p.usableWh)} Wh nutzbar · V2L-Lader {p.v2lChargeCurrentA} A · Booster {p.drivingBoosterA} A
                  </span>
                </span>
                <span className="shrink-0 text-sm font-semibold">{priceLabel(p)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold">Verbraucher pro Tag</legend>
          <div className="mt-2 divide-y divide-mist rounded-2xl border border-mist">
            {consumers.map((c) => (
              <div key={c.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3">
                <input
                  type="checkbox"
                  checked={c.enabled}
                  onChange={(e) => update(c.id, { enabled: e.target.checked })}
                  className="h-4 w-4 accent-ink"
                  aria-label={`${c.label} berücksichtigen`}
                />
                <span className={`text-sm ${c.enabled ? 'text-ink' : 'text-slate'}`}>
                  {c.label}
                  <span className="block font-mono text-xs text-slate">
                    {fmt0(c.watts)} W × {fmt1(c.hours)} h = {fmt0(c.watts * c.hours)} Wh
                  </span>
                </span>
                <label className="flex items-center gap-1.5 text-xs text-slate">
                  <input
                    type="number"
                    min={0}
                    max={24}
                    step={0.25}
                    value={c.hours}
                    onChange={(e) => update(c.id, { hours: Math.min(24, Math.max(0, Number(e.target.value) || 0)) })}
                    className="w-16 rounded-lg border border-mist bg-paper px-2 py-1.5 text-right font-mono text-ink"
                    aria-label={`Stunden pro Tag ${c.label}`}
                  />
                  h
                </label>
              </div>
            ))}
          </div>
        </fieldset>

        <label className="block text-sm font-semibold">
          <span className="flex items-center gap-2">
            <Sun className="h-4 w-4" aria-hidden="true" /> Solarertrag pro Tag: {fmt0(solarWh)} Wh
          </span>
          <input type="range" min={0} max={800} step={25} value={solarWh} onChange={(e) => setSolarWh(Number(e.target.value))} className="mt-3 w-full accent-ink" />
          <span className="text-xs font-normal text-slate">100-W-Modul: ca. 50–100 Wh (Winter) bis 300–450 Wh (Sommer)</span>
        </label>

        <label className="block text-sm font-semibold">
          V2L-fähiges Zugfahrzeug
          <select value={evId} onChange={(e) => setEvId(e.target.value)} className={field}>
            {v2lCars.map((p) => (
              <option key={p.id} value={p.id}>
                {evLabel(p)}
                {p.v2lMaxKw ? ` (V2L ${fmt1(p.v2lMaxKw)} kW)` : ''}
              </option>
            ))}
          </select>
        </label>
      </form>

      <div aria-live="polite" className="lg:sticky lg:top-6 lg:self-start">
        <div className="grain rounded-3xl bg-ink p-7 text-paper sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-volt">Autark ohne Nachladen</p>
          <p className="font-display mt-2 text-6xl font-extrabold tracking-tight">
            {Number.isFinite(res.days) ? fmt1(res.days) : '∞'} <span className="text-2xl font-semibold text-paper/70">Tage</span>
          </p>
          <p className="mt-2 text-sm text-paper/65">
            Bedarf {fmt0(res.daily)} Wh/Tag{solarWh > 0 ? ` − ${fmt0(solarWh)} Wh Solar = ${fmt0(res.net)} Wh netto` : ''} ·
            Speicher {fmt0(pkg.usableWh)} Wh
          </p>
          <div className="mt-6 h-3 overflow-hidden rounded-full bg-paper/10">
            <div className="bar-fill h-full rounded-full bg-volt" style={{ width: `${Math.min(100, (Number.isFinite(res.days) ? res.days / 7 : 1) * 100)}%` }} />
          </div>
          <p className="mt-1.5 flex justify-between font-mono text-[0.7rem] text-paper/45">
            <span>0</span>
            <span>7 Tage</span>
          </p>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <Result icon={<Plug className="h-5 w-5" />} label="Volladung per V2L" value={`${fmt1(res.refillHours)} h`} note={`Ladeleistung ≈ ${fmt0(res.chargeW)} W DC`} />
          <Result
            icon={<Car className="h-5 w-5" />}
            label="Kostet den Fahrakku"
            value={`${fmt1(res.evKwhPerRefill)} kWh`}
            note={`${fmt1(res.evPercent)} % Akku · ≈ ${fmt0(res.evKmLost)} km Solo-Reichweite`}
          />
          <Result
            icon={<BatteryCharging className="h-5 w-5" />}
            label="Fahrt-Ladebooster"
            value={`${fmt0(res.boosterW)} W`}
            note={`${fmt1(res.driveHoursForDay)} h Fahrt decken einen Tagesbedarf`}
          />
          <Result
            icon={<Plug className="h-5 w-5" />}
            label="V2L-Reserve des Autos"
            value={ev.v2lMaxKw ? `${fmt1(ev.v2lMaxKw)} kW` : 'k. A.'}
            note="Der Lader nutzt nur einen Bruchteil – Spielraum für Föhn & Co."
          />
        </dl>

        {res.inverterLoads.length > 0 && !pkg.includesGasFreeKitchen && (
          <p className="mt-6 flex gap-2 rounded-xl bg-signal/10 p-4 text-sm">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
            230-V-Großverbraucher ({res.inverterLoads.map((c) => c.label.split(' ')[0]).join(', ')}) benötigen einen
            Wechselrichter. Im Gasfrei-Komplett-Umbau ist das leistungsbegrenzte Induktionsfeld bereits abgestimmt – oder
            Sie betreiben das Gerät direkt an der V2L-Steckdose des Autos.
          </p>
        )}
        <p className="mt-6 text-xs leading-relaxed text-slate">
          Annahmen: Ladespannung {fmt1(CHARGE_VOLTAGE)} V, Wirkungsgrad Fahrakku → LiFePO4 {fmt0(V2L_CHAIN_EFFICIENCY * 100)} %,
          Solo-Verbrauch des Fahrzeugs bei 90 km/h. Kälte, Standby-Verbrauch des Autos während V2L und Alterung sind nicht
          berücksichtigt.
        </p>
      </div>
    </div>
  );
}

function Result({ icon, label, value, note }: { icon: ReactNode; label: string; value: string; note: string }) {
  return (
    <div className="rounded-2xl bg-fog p-5">
      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate">
        <span aria-hidden="true" className="text-volt-deep">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="font-display mt-2 text-3xl font-extrabold">{value}</dd>
      <dd className="mt-1 text-xs text-slate">{note}</dd>
    </div>
  );
}
