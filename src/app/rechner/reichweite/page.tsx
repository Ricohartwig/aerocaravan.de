import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';
import { RangeCalculator } from '@/components/calculators/RangeCalculator';
import { DEFAULT_EV_ID } from '@/config/ev-profiles';

export const metadata: Metadata = {
  title: 'Reichweitenrechner E-Auto mit Wohnwagen',
  description:
    'Berechnen Sie Verbrauch, Etappenlänge und Ladestopps Ihres Elektroauto-Gespanns bei 80, 90 und 100 km/h – mit realen Fahrzeugdaten und physikalischem Luftwiderstandsmodell.',
  alternates: { canonical: '/rechner/reichweite' },
};

export default function ReichweitePage() {
  return (
    <>
      <PageHero
        kicker="Rechner 01"
        title="Wie weit kommt Ihr E-Auto mit Wohnwagen?"
        lead="Wählen Sie Zugfahrzeug, Caravan und Tempo. Der Rechner trennt Luft- und Rollwiderstand und vergleicht mit einem klassischen 2,60-m-Wohnwagen."
        crumbs={[{ name: 'Reichweitenrechner', path: '/rechner/reichweite' }]}
      />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <RangeCalculator initialEvId={DEFAULT_EV_ID} />
        </div>
      </section>
      <section className="bg-fog py-14 sm:py-20">
        <div className="prose-carwo mx-auto px-5 sm:px-8">
          <h2>So rechnet der Reichweitenrechner</h2>
          <p>
            Grundlage ist der Solo-Verbrauch des Fahrzeugs bei konstant 90 km/h, abgeleitet aus Realtests. Für 80 und 100
            km/h skalieren wir ihn mit den Faktoren 0,885 bzw. 1,13. Hinzu kommen zwei Anteile des Wohnwagens: der
            zusätzliche Luftwiderstand <code>½ · ρ · Δ(cw·A) · v²</code> und der Rollwiderstand <code>m · g · cᵣ</code> bei
            vollem zulässigem Gesamtgewicht.
          </p>
          <p>
            Δ(cw·A) beschreibt, wie viel „wirksame Stirnfläche“ der Caravan hinter einem typischen E-SUV zusätzlich
            erzeugt. Für die Mini-Freestyle-Modelle liegt dieser Wert bei rund 0,5 m², für einen klassischen, 2,30 m
            breiten und 2,60 m hohen Wohnwagen bei rund 1,28 m². Warum das so viel ausmacht, erklärt unser Ratgeber{' '}
            <Link href="/ratgeber/aerodynamik-langstrecke">Aerodynamik auf der Langstrecke</Link>.
          </p>
          <p>
            Die Etappe 80 → 10 % entspricht dem realistischen Abstand zwischen zwei Schnellladestopps; die erste Etappe
            startet mit 100 % und endet bei 10 %. Wind, Steigungen, Kälte und Heizung erhöhen den Verbrauch zusätzlich –
            rechnen Sie im Winter mit 15–25 % Aufschlag.
          </p>
        </div>
      </section>
    </>
  );
}
