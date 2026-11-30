import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { VEHICLES, VEHICLE_LIST, type VehicleSlug } from '@/config/vehicles';
import { EV_PROFILES, evLabel, evName } from '@/config/ev-profiles';
import { PageHero } from '@/components/layout/PageHero';
import { JsonLd } from '@/components/seo/JsonLd';
import { VehicleConfigurator, VehicleConfiguratorFromParams } from '@/components/vehicles/VehicleConfigurator';
import { InquiryModal } from '@/components/inquiry/InquiryModal';
import { buildFaqJsonLd, buildVehicleProductJsonLd } from '@/lib/schema';
import { calculateEvCaravanRange } from '@/lib/physics';
import { fmt0, fmt1, fmt2, fmtKg, fmtM, priceLabel } from '@/lib/format';

export const dynamicParams = false;

export function generateStaticParams() {
  return VEHICLE_LIST.map((v) => ({ slug: v.slug }));
}

function getVehicle(slug: string) {
  return VEHICLES[slug as VehicleSlug];
}

export async function generateMetadata({ params }: PageProps<'/wohnwagen/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const v = getVehicle(slug);
  if (!v) return {};
  const title = `${v.name}: ${fmtM(v.dimensions.heightDrivingM)} Fahrhöhe, ${fmtKg(v.weights.maxWeightKg)} zGG`;
  const description = `${v.tagline}. Maße, Gewichte, Ausstattung, E-Auto-Verbrauch und LiFePO4-/V2L-Autarkie – beim Fachhändler CarWo in Dresden.`;
  return {
    title,
    description,
    alternates: { canonical: `/wohnwagen/${v.slug}` },
    openGraph: {
      title,
      description,
      url: `/wohnwagen/${v.slug}`,
      images: [{ url: v.heroImage, width: 1600, height: 900, alt: v.name }],
    },
  };
}

export default async function VehiclePage({ params }: PageProps<'/wohnwagen/[slug]'>) {
  const { slug } = await params;
  const v = getVehicle(slug);
  if (!v) notFound();

  const compatible = EV_PROFILES.filter((e) => e.maxTowingCapacityKg >= v.weights.maxWeightKg).sort(
    (a, b) => a.maxTowingCapacityKg - b.maxTowingCapacityKg
  );
  const sampleIds = ['tesla-model-y-lr', 'kia-ev6-84', 'kia-ev9-awd'];
  const samples = EV_PROFILES.filter((e) => sampleIds.includes(e.id) && e.maxTowingCapacityKg >= v.weights.maxWeightKg).map(
    (ev) => ({ ev, r: calculateEvCaravanRange({ batteryNetKwh: ev.batteryNetKwh, soloKwhAt90: ev.soloKwhAt90, speedKmh: 90, vehicle: v }) })
  );

  const specs: [string, string][] = [
    ['Gesamtlänge', v.dimensions.totalLengthM ? fmtM(v.dimensions.totalLengthM) : 'k. A.'],
    [
      'Aufbaulänge Fahren / Wohnen',
      v.dimensions.bodyLengthDrivingM === v.dimensions.bodyLengthLivingM
        ? fmtM(v.dimensions.bodyLengthDrivingM)
        : `${fmtM(v.dimensions.bodyLengthDrivingM)} / ${fmtM(v.dimensions.bodyLengthLivingM)}`,
    ],
    [
      'Breite Fahren / Wohnen',
      v.dimensions.widthDrivingM === v.dimensions.widthLivingM
        ? fmtM(v.dimensions.widthDrivingM)
        : `${fmtM(v.dimensions.widthDrivingM)} / ${fmtM(v.dimensions.widthLivingM)}`,
    ],
    ['Höhe im Fahrzustand', fmtM(v.dimensions.heightDrivingM)],
    ['Stehhöhe innen', fmtM(v.dimensions.interiorHeightM)],
    ['Leergewicht', fmtKg(v.weights.curbWeightKg)],
    [
      'Zulässiges Gesamtgewicht',
      `${fmtKg(v.weights.maxWeightKg)}${v.weights.optionalMaxWeightKg ? ` (optional bis ${fmtKg(v.weights.optionalMaxWeightKg)})` : ''}`,
    ],
    ['Zuladung', fmtKg(v.weights.payloadKg)],
    ['Tempo-100-Faktor', v.weights.tempo100Factor === 1 ? '1,0 (mit AKS/Stabilisator)' : '0,8 (1,0 mit Safety Paket)'],
    ['Schlafplätze', `${v.sleeps}`],
    ['Betten', v.bedDimensions],
    ['Δ(cw·A) hinter E-SUV (Modell)', `${fmt2(v.dimensions.deltaCwA)} m²`],
  ];

  return (
    <>
      <JsonLd data={[buildVehicleProductJsonLd(v), buildFaqJsonLd(v.faqs)]} />
      <PageHero
        kicker={`${v.brand} · ${v.mechanism === 'hubdach' ? 'Hubdach-Caravan' : 'Teleskop-Caravan'}`}
        title={v.name}
        lead={v.tagline}
        crumbs={[
          { name: 'Wohnwagen', path: '/wohnwagen' },
          { name: v.shortName, path: `/wohnwagen/${v.slug}` },
        ]}
      >
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <Image
            src={v.heroImage}
            alt={`${v.name} – Außenansicht`}
            width={1600}
            height={900}
            priority
            sizes="(min-width: 1024px) 720px, 100vw"
            className="aspect-[16/9] w-full rounded-2xl object-cover"
          />
          <div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-paper/15 pt-6">
              <Stat label="Fahrhöhe" value={fmtM(v.dimensions.heightDrivingM)} />
              <Stat label="Breite" value={fmtM(v.dimensions.widthDrivingM)} />
              <Stat label="zGG" value={fmtKg(v.weights.maxWeightKg)} />
              <Stat label="Schlafplätze" value={`${v.sleeps}`} />
            </dl>
            <p className="font-display mt-8 text-4xl font-extrabold">
              <span className="text-base font-normal text-paper/60">ab </span>
              {priceLabel({ priceEur: v.basePriceEur, isPriceVisible: v.isPriceVisible }, v.priceLabelFallback)}
            </p>
            <p className="mt-1 text-xs text-paper/50">Unverbindliche Preisempfehlung inkl. MwSt., zzgl. Überführung.</p>
            <div className="mt-6">
              <InquiryModal vehicleSlug={v.slug} vehicleName={v.name} />
            </div>
          </div>
        </div>
      </PageHero>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Warum der {v.shortName} zum E-Auto passt</h2>
            <ul className="mt-6 space-y-3">
              {v.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-steel">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-volt-deep" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-8 flex gap-3 rounded-2xl border-l-4 border-volt bg-fog p-5 text-ink">
              <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              {v.evCompatibilityNote}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <figure>
              <Image src={v.drivingStateImage} alt={`${v.name} im Fahrzustand`} width={1200} height={800} sizes="(min-width: 1024px) 300px, 50vw" className="aspect-[3/2] w-full rounded-xl object-cover" />
              <figcaption className="mt-2 text-xs text-slate">Fahrzustand · {fmtM(v.dimensions.heightDrivingM)} hoch</figcaption>
            </figure>
            <figure>
              <Image src={v.livingStateImage} alt={`${v.name} im Wohnzustand`} width={1200} height={800} sizes="(min-width: 1024px) 300px, 50vw" className="aspect-[3/2] w-full rounded-xl object-cover" />
              <figcaption className="mt-2 text-xs text-slate">
                Wohnzustand · {v.mechanism === 'teleskop' ? `${fmtM(v.dimensions.bodyLengthLivingM)} × ${fmtM(v.dimensions.widthLivingM)}` : `${fmtM(v.dimensions.interiorHeightM)} Stehhöhe`}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-fog py-16 sm:py-24" aria-labelledby="autarkie">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-volt-deep">CarWo-Werkstatt Dresden</p>
          <h2 id="autarkie" className="font-display mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Autarkie- & V2L-Paket wählen
          </h2>
          <p className="mt-3 max-w-2xl text-steel">
            Optional: LiFePO4-Speicher, galvanisch getrennter V2L-Lader und Fahrt-Ladebooster – eingebaut und abgenommen in
            unserer Werkstatt. Das Gewicht wird direkt gegen die Zuladung gerechnet.
          </p>
          <div className="mt-8">
            <Suspense fallback={<VehicleConfigurator vehicle={v} />}>
              <VehicleConfiguratorFromParams vehicle={v} />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Technische Daten</h2>
            <table className="data-table mt-6">
              <tbody>
                {specs.map(([k, val]) => (
                  <tr key={k}>
                    <th scope="row" className="!border-b !border-mist !text-[0.8rem] !normal-case !tracking-normal !text-slate">
                      {k}
                    </th>
                    <td className="font-mono">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3 className="font-display mt-12 text-2xl font-bold">Serienausstattung</h3>
            <ul className="mt-4 space-y-2 text-steel">
              {v.seriesEquipment.map((s) => (
                <li key={s} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-volt-deep" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Herstellerpakete</h2>
            <table className="data-table mt-6">
              <thead>
                <tr>
                  <th>Paket</th>
                  <th>Gewicht</th>
                  <th>Preis</th>
                </tr>
              </thead>
              <tbody>
                {v.manufacturerPackages.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <span className="font-semibold text-ink">{p.name}</span>
                      <span className="mt-1 block text-sm text-slate">{p.description}</span>
                    </td>
                    <td className="whitespace-nowrap font-mono">+{fmtKg(p.weightKg)}</td>
                    <td className="whitespace-nowrap font-mono">{p.isStandard ? 'Serie' : priceLabel(p)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 className="font-display mt-12 text-2xl font-bold">Verbrauch hinter Ihrem E-Auto (90 km/h)</h3>
            <table className="data-table mt-4">
              <thead>
                <tr>
                  <th>Zugfahrzeug</th>
                  <th>Gespann</th>
                  <th>Etappe 80→10 %</th>
                </tr>
              </thead>
              <tbody>
                {samples.map(({ ev, r }) => (
                  <tr key={ev.id}>
                    <td>
                      {evName(ev)}
                    </td>
                    <td className="font-mono">
                      {fmt1(r.totalKwhPer100km)} kWh <span className="text-slate">(+{fmt0(r.increasePercent)} %)</span>
                    </td>
                    <td className="font-mono">{fmt0(r.stage80to10Km)} km</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link href="/rechner/reichweite" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline decoration-volt-deep decoration-2 underline-offset-4">
              Eigenes Fahrzeug berechnen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-fog py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">
            Passende Zugfahrzeuge ab {fmtKg(v.weights.maxWeightKg)} Anhängelast
          </h2>
          <p className="mt-2 text-sm text-slate">
            Auswahl aus unserer E-Auto-Datenbank. Maßgeblich ist immer Feld O.1 Ihrer Zulassungsbescheinigung Teil I.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {compatible.map((e) => (
              <li key={e.id} className="rounded-full border border-mist bg-paper px-4 py-2 text-sm">
                {evLabel(e)} <span className="font-mono text-slate">· {fmtKg(e.maxTowingCapacityKg)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="faq">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 id="faq" className="font-display text-3xl font-extrabold tracking-tight">Häufige Fragen zum {v.shortName}</h2>
          <div className="mt-8 divide-y divide-mist border-y border-mist">
            {v.faqs.map((f) => (
              <details key={f.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold text-ink">
                  {f.question}
                  <span className="mt-0.5 text-xl leading-none text-volt-deep transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-steel">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-paper/55">{label}</dt>
      <dd className="font-display mt-1 text-2xl font-bold">{value}</dd>
    </div>
  );
}
