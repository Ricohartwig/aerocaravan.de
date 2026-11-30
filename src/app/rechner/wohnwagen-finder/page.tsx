import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { CaravanFinderQuiz } from '@/components/calculators/CaravanFinderQuiz';

export const metadata: Metadata = {
  title: 'Wohnwagen-Finder für Elektroautos',
  description:
    'Fünf Fragen zu Anhängelast, Personen, Führerschein und Autarkie – und Sie erhalten den passenden Aerodynamik-Caravan inklusive CarWo-Autarkie-Paket.',
  alternates: { canonical: '/rechner/wohnwagen-finder' },
};

export default function FinderPage() {
  return (
    <>
      <PageHero
        kicker="Rechner 03"
        title="Welcher Wohnwagen passt zu Ihrem E-Auto?"
        lead="Fünf Fragen, keine Anmeldung. Am Ende steht eine konkrete Konfiguration, die Sie direkt anfragen können."
        crumbs={[{ name: 'Wohnwagen-Finder', path: '/rechner/wohnwagen-finder' }]}
      />
      <section className="min-h-[60vh] bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <CaravanFinderQuiz />
        </div>
      </section>
    </>
  );
}
