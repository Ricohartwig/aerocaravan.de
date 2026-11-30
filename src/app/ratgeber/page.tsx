import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { RATGEBER } from '@/config/content';

export const metadata: Metadata = {
  title: 'Ratgeber: E-Auto, Wohnwagen, V2L & Autarkie',
  description:
    'Fachwissen von CarWo Dresden: Aerodynamik und Reichweite, V2L-Sicherheit, LiFePO4-Autarkie mit Ladebooster und die Marktübersicht der E-Autos mit hoher Anhängelast.',
  alternates: { canonical: '/ratgeber' },
};

export default function RatgeberIndex() {
  return (
    <>
      <PageHero
        kicker="Ratgeber"
        title="Wissen für E-Auto-Gespanne"
        lead="Physik, Elektrik und Marktdaten – geschrieben aus der Praxis unserer Werkstatt in Dresden."
        crumbs={[{ name: 'Ratgeber', path: '/ratgeber' }]}
      />
      <section className="bg-paper py-14 sm:py-20">
        <ul className="mx-auto max-w-7xl divide-y divide-mist border-y border-mist px-5 sm:px-8">
          {RATGEBER.map((r, i) => (
            <li key={r.slug}>
              <Link href={`/ratgeber/${r.slug}`} className="group grid gap-4 py-10 md:grid-cols-[80px_1fr_auto] md:items-start">
                <span className="font-mono text-sm text-slate">0{i + 1}</span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-volt-deep">{r.kicker}</span>
                  <span className="font-display mt-2 block text-2xl font-bold leading-tight tracking-tight group-hover:text-volt-deep sm:text-3xl">
                    {r.title}
                  </span>
                  <span className="mt-3 block max-w-3xl text-steel">{r.description}</span>
                  <span className="mt-3 block font-mono text-xs text-slate">{r.readingMinutes} Minuten Lesezeit</span>
                </span>
                <span className="hidden h-12 w-12 items-center justify-center rounded-full bg-ink text-paper transition group-hover:bg-volt group-hover:text-ink md:inline-flex">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
