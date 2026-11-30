import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { VEHICLE_LIST } from '@/config/vehicles';
import { PageHero } from '@/components/layout/PageHero';
import { fmt2, fmtKg, fmtM, priceLabel } from '@/lib/format';

export const metadata: Metadata = {
  title: 'Aerodynamik-Wohnwagen für Elektroautos im Vergleich',
  description:
    'Mini Freestyle 270, 300, Exclusive Line 442 und Beauer X4 im direkten Vergleich: Fahrhöhe, Breite, Gewicht, Schlafplätze und Eignung für E-Autos.',
  alternates: { canonical: '/wohnwagen' },
};

export default function WohnwagenPage() {
  return (
    <>
      <PageHero
        kicker="Modellübersicht"
        title="Vier Caravans. Alle unter 2 m hoch."
        lead="Vom 566-kg-Leichtgewicht für kompakte E-Autos bis zum Teleskop-Wohnwagen mit dreifacher Wohnfläche – im Fahrzustand bleiben alle im Windschatten Ihres Zugfahrzeugs."
        crumbs={[{ name: 'Wohnwagen', path: '/wohnwagen' }]}
      />
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="overflow-x-auto">
            <table className="data-table min-w-[760px]">
              <thead>
                <tr>
                  <th>Modell</th>
                  <th>Höhe</th>
                  <th>Breite</th>
                  <th>Leergewicht</th>
                  <th>zGG</th>
                  <th>Δ(cw·A)</th>
                  <th>Schlafplätze</th>
                  <th>Preis ab</th>
                </tr>
              </thead>
              <tbody>
                {VEHICLE_LIST.map((v) => (
                  <tr key={v.slug}>
                    <td>
                      <Link href={`/wohnwagen/${v.slug}`} className="font-semibold underline decoration-volt-deep decoration-2 underline-offset-4">
                        {v.name}
                      </Link>
                    </td>
                    <td className="font-mono">{fmtM(v.dimensions.heightDrivingM)}</td>
                    <td className="font-mono">{fmtM(v.dimensions.widthDrivingM)}</td>
                    <td className="font-mono">{fmtKg(v.weights.curbWeightKg)}</td>
                    <td className="font-mono">{fmtKg(v.weights.maxWeightKg)}</td>
                    <td className="font-mono">{fmt2(v.dimensions.deltaCwA)} m²</td>
                    <td className="font-mono">{v.sleeps}</td>
                    <td className="font-mono">{priceLabel({ priceEur: v.basePriceEur, isPriceVisible: v.isPriceVisible }, v.priceLabelFallback)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {VEHICLE_LIST.map((v) => (
              <li key={v.slug}>
                <Link href={`/wohnwagen/${v.slug}`} className="group block">
                  <Image
                    src={v.heroImage}
                    alt={`${v.name} – Außenansicht`}
                    width={1600}
                    height={900}
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="aspect-[16/9] w-full rounded-2xl object-cover"
                  />
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">{v.brand}</p>
                      <h2 className="font-display mt-1 text-2xl font-bold tracking-tight group-hover:text-volt-deep sm:text-3xl">{v.name}</h2>
                      <p className="mt-2 text-steel">{v.tagline}</p>
                    </div>
                    <span className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition group-hover:bg-volt group-hover:text-ink">
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
