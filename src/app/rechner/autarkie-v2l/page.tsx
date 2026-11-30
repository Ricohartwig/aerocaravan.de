import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';
import { AutarkyV2LCalculator } from '@/components/calculators/AutarkyV2LCalculator';

export const metadata: Metadata = {
  title: 'Autarkie- & V2L-Rechner für Wohnwagen',
  description:
    'Wie viele Tage reicht Ihr LiFePO4-Speicher im Wohnwagen? Wie lange lädt V2L aus dem Elektroauto nach, und was kostet das an Reichweite? Jetzt berechnen.',
  alternates: { canonical: '/rechner/autarkie-v2l' },
};

export default function AutarkiePage() {
  return (
    <>
      <PageHero
        kicker="Rechner 02"
        title="Wie lange reicht der Strom im Wohnwagen?"
        lead="Verbraucherliste anpassen, Paket wählen – und sehen, wie schnell Ihr Elektroauto per V2L nachlädt und was das den Fahrakku kostet."
        crumbs={[{ name: 'Autarkie & V2L', path: '/rechner/autarkie-v2l' }]}
      />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AutarkyV2LCalculator />
        </div>
      </section>
      <section className="bg-fog py-14 sm:py-20">
        <div className="prose-carwo mx-auto px-5 sm:px-8">
          <h2>Warum der Lader – nicht das Auto – die Ladezeit bestimmt</h2>
          <p>
            Die V2L-Steckdose eines Kia EV6 oder Hyundai IONIQ liefert bis zu 3,6 kW. Unser galvanisch getrennter
            AC-DC-Lader nimmt davon nur 30 A bzw. 50 A Ladestrom auf, also rund 400 bzw. 660 W auf der 12-V-Seite. Das schont
            die LiFePO4-Zellen, hält den Wechselrichter des Autos im effizienten Bereich und lässt Reserven für andere
            Verbraucher.
          </p>
          <p>
            Ein voller 200-Ah-Speicher kostet den Fahrakku rund 2,7 kWh – bei einem effizienten Mittelklasse-SUV etwa 15–20 Kilometer
            Reichweite. Für ein verlängertes Wochenende ohne Landstrom reicht das in der Regel völlig aus. Die
            Sicherheitsaspekte (IT-Netz, Schutztrennung, Fachkraft-Abnahme) erklärt unser Ratgeber{' '}
            <Link href="/ratgeber/v2l-technik-camping">V2L-Technik beim Camping</Link>, die Dimensionierung der Batterie der
            Ratgeber <Link href="/ratgeber/wohnwagen-autarkie-ladebooster">Autarkie & Ladebooster</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
