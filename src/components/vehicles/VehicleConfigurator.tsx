'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { AlertTriangle, BatteryFull, Check, Flame, Plug, Zap } from 'lucide-react';
import type { VehicleModel } from '@/config/vehicles';
import { AUTARKIE_PACKAGES } from '@/config/autarkie-packages';
import { InquiryModal } from '@/components/inquiry/InquiryModal';
import { fmt0, fmtKg, priceLabel } from '@/lib/format';

export function VehicleConfiguratorFromParams({ vehicle }: { vehicle: VehicleModel }) {
  const param = useSearchParams().get('autarkie') ?? undefined;
  return <VehicleConfigurator key={param ?? 'none'} vehicle={vehicle} initialPackageId={param} />;
}

export function VehicleConfigurator({ vehicle, initialPackageId }: { vehicle: VehicleModel; initialPackageId?: string }) {
  const valid = AUTARKIE_PACKAGES.some((p) => p.id === initialPackageId) ? initialPackageId : undefined;
  const [selectedId, setSelectedId] = useState<string | undefined>(valid);
  const selected = AUTARKIE_PACKAGES.find((p) => p.id === selectedId);

  const added = selected?.addedWeightKg ?? 0;
  const payloadLeft = vehicle.weights.payloadKg - added;
  const optionalNote =
    vehicle.weights.optionalMaxWeightKg && payloadLeft < 60
      ? `Tipp: Mit Auflastung auf ${fmtKg(vehicle.weights.optionalMaxWeightKg)} zGG bleibt deutlich mehr Zuladung.`
      : null;

  return (
    <div>
      <fieldset>
        <legend className="sr-only">CarWo-Autarkie-Paket wählen</legend>
        <div className="grid gap-3 lg:grid-cols-3">
          {AUTARKIE_PACKAGES.map((p) => {
            const active = p.id === selectedId;
            return (
              <label
                key={p.id}
                className={`relative flex cursor-pointer flex-col rounded-2xl border-2 p-5 transition ${
                  active ? 'border-ink bg-ink text-paper' : 'border-mist bg-paper hover:border-steel'
                }`}
              >
                <input
                  type="radio"
                  name="autarkie"
                  value={p.id}
                  checked={active}
                  onChange={() => setSelectedId(p.id)}
                  onClick={() => active && setSelectedId(undefined)}
                  className="sr-only"
                />
                <span className={`text-xs font-semibold uppercase tracking-[0.16em] ${active ? 'text-volt' : 'text-volt-deep'}`}>
                  {p.badge}
                </span>
                <span className="font-display mt-2 text-lg font-bold leading-snug">{p.name}</span>
                <span className={`mt-4 grid grid-cols-2 gap-2 font-mono text-xs ${active ? 'text-paper/75' : 'text-steel'}`}>
                  <span className="flex items-center gap-1.5">
                    <BatteryFull className="h-3.5 w-3.5" aria-hidden="true" /> {fmt0(p.usableWh)} Wh
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Plug className="h-3.5 w-3.5" aria-hidden="true" /> V2L {p.v2lChargeCurrentA} A
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5" aria-hidden="true" /> Booster {p.drivingBoosterA} A
                  </span>
                  <span className="flex items-center gap-1.5">
                    {p.includesGasFreeKitchen ? <Flame className="h-3.5 w-3.5" aria-hidden="true" /> : <span className="w-3.5" />}+
                    {fmtKg(p.addedWeightKg)}
                  </span>
                </span>
                <span className="mt-4 font-semibold">{priceLabel(p)}</span>
                {active && (
                  <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-volt text-ink">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </fieldset>

      {selected && (
        <div className="mt-6 grid gap-6 rounded-2xl bg-fog p-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-semibold">Enthalten:</p>
            <ul className="mt-2 space-y-1.5 text-sm text-steel">
              {selected.components.map((c) => (
                <li key={c} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-volt-deep" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate">Empfohlen für: {selected.recommendedFor}</p>
          </div>
          <dl className="grid min-w-[220px] content-start gap-3 font-mono text-sm">
            <div className="flex justify-between gap-6">
              <dt className="text-slate">Leergewicht</dt>
              <dd>{fmtKg(vehicle.weights.curbWeightKg + added)}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-slate">zGG</dt>
              <dd>{fmtKg(vehicle.weights.maxWeightKg)}</dd>
            </div>
            <div className="flex justify-between gap-6 border-t border-mist pt-3">
              <dt className="text-slate">Rest-Zuladung</dt>
              <dd className={payloadLeft < 40 ? 'font-bold text-signal' : 'font-bold'}>{fmtKg(payloadLeft)}</dd>
            </div>
          </dl>
          {(payloadLeft < 40 || optionalNote) && (
            <p className="flex items-start gap-2 text-sm text-ink md:col-span-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
              {payloadLeft < 40 ? 'Knappe Zuladung für Gepäck, Wasser und Gas. ' : ''}
              {optionalNote}
            </p>
          )}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <InquiryModal
          vehicleSlug={vehicle.slug}
          vehicleName={vehicle.name}
          autarkiePackageId={selected?.id}
          autarkiePackageName={selected?.name}
          triggerLabel={selected ? 'Diese Konfiguration anfragen' : 'Angebot anfragen'}
        />
        <p className="text-sm text-slate">Unverbindlich · Antwort in der Regel innerhalb eines Werktags</p>
      </div>
    </div>
  );
}
