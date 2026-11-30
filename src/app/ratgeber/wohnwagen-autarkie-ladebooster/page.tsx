import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleLayout, Callout, Figure } from '@/components/ratgeber/ArticleLayout';
import { EnergyBudgetDiagram } from '@/components/diagrams/EnergyBudgetDiagram';
import { RATGEBER_BY_SLUG } from '@/config/content';
import { AUTARKIE_PACKAGES } from '@/config/autarkie-packages';
import { fmt0, fmtKg } from '@/lib/format';

const meta = RATGEBER_BY_SLUG['wohnwagen-autarkie-ladebooster'];

export const metadata: Metadata = {
  title: 'Wohnwagen-Autarkie: LiFePO4, Ladebooster & V2L richtig planen',
  description: meta.description,
  alternates: { canonical: `/ratgeber/${meta.slug}` },
  openGraph: { type: 'article', title: meta.title, description: meta.description, url: `/ratgeber/${meta.slug}` },
};

const FAQS = [
  {
    question: 'Wie groß sollte die Batterie im Wohnwagen sein?',
    answer:
      'Ermitteln Sie zuerst den Tagesbedarf in Wattstunden. Für Kühlbox, Licht, Pumpe und Elektronik sind 700 bis 1.000 Wh pro Tag typisch. Ein 100-Ah-LiFePO4-Speicher (rund 1.150 Wh nutzbar) reicht damit gut einen Tag, 200 Ah zwei bis drei Tage – mit V2L oder Solar entsprechend länger.',
  },
  {
    question: 'Warum brauche ich einen Ladebooster am E-Auto?',
    answer:
      'Die Ladeleitung der 13-poligen Steckdose ist für geringe Ströme ausgelegt und liefert keine passende Ladekurve für LiFePO4. Ein DC-DC-Ladebooster begrenzt den Strom, schützt so den 12-V-Wandler des Elektroautos und lädt die Bordbatterie mit der richtigen Kennlinie.',
  },
  {
    question: 'Kann ich im Wohnwagen komplett auf Gas verzichten?',
    answer:
      'Ja, mit ausreichend großem Speicher, einem leistungsbegrenzten Induktionskochfeld, einem Kompressorkühlschrank und einer Diesel- oder Elektroheizung. Ohne Flüssiggasanlage entfällt die wiederkehrende Gasprüfung nach DVGW G 607.',
  },
];

export default function Page() {
  const [basis, pro, gasfrei] = AUTARKIE_PACKAGES;
  return (
    <ArticleLayout meta={meta} faqs={FAQS}>
      <p>
        Autarkie im Wohnwagen heißt: einige Tage ohne Landstrom auskommen, ohne auf Kühlschrank, Licht, Wasserpumpe und
        Laptop zu verzichten. Mit einem Elektroauto als Zugfahrzeug ergeben sich dafür neue Möglichkeiten – das Auto lädt
        während der Fahrt und am Stellplatz per V2L nach. Damit das zuverlässig funktioniert, muss das Energiesystem des
        Caravans zum Fahrzeug passen. So planen Sie es Schritt für Schritt.
      </p>

      <h2>Schritt 1: Das Energiebudget aufstellen</h2>
      <p>
        Jede Planung beginnt mit der Verbraucherliste. Multiplizieren Sie die Leistung jedes Geräts mit seiner täglichen
        Laufzeit und addieren Sie die Wattstunden. Bei Kühlgeräten zählt die durchschnittliche Leistung, nicht die
        Nennleistung: Ein Kompressor mit 45 W, der 40 % der Zeit läuft, verbraucht im Mittel rund 18 W – über 24 Stunden
        etwa 430 Wh.
      </p>
      <Figure>
        <EnergyBudgetDiagram />
      </Figure>
      <p>
        Das Beispiel zeigt: Mit knapp 1.000 Wh Tagesbedarf trägt ein 100-Ah-Speicher einen Tag, 200 Ah reichen gut zwei
        und 300 Ah rund dreieinhalb Tage – jeweils ganz ohne Nachladen. Wer im Homeoffice arbeitet oder elektrisch kocht,
        braucht deutlich mehr; ein Induktionskochfeld mit 1.500 W für eine halbe Stunde kommt allein auf 750 Wh.
      </p>

      <h2>Schritt 2: Die richtige Batterie – LiFePO4 statt AGM</h2>
      <p>
        Lithium-Eisenphosphat-Batterien (LiFePO4) haben Blei-Gel- und AGM-Batterien im Caravan weitgehend abgelöst. Für
        E-Auto-Gespanne sind drei Eigenschaften entscheidend:
      </p>
      <ul>
        <li>
          <strong>Nutzbare Kapazität:</strong> LiFePO4 lässt sich zu rund 90 % entladen, AGM sollte nur zu etwa 50 % genutzt
          werden. 100 Ah LiFePO4 ersetzen damit fast 200 Ah AGM.
        </li>
        <li>
          <strong>Gewicht:</strong> Eine 100-Ah-LiFePO4-Batterie wiegt etwa 11 bis 14 kg, eine vergleichbare AGM-Batterie rund
          30 kg – bei Caravans mit 750 kg zGG zählt jedes Kilo Zuladung.
        </li>
        <li>
          <strong>Ladeverhalten:</strong> LiFePO4 nimmt hohe Ströme bis zum Schluss auf. Damit lassen sich kurze Fahrten und
          V2L-Phasen voll ausnutzen. Unter 0 °C darf nur mit Tieftemperaturschutz oder beheizter Batterie geladen werden.
        </li>
      </ul>

      <h2>Schritt 3: Laden während der Fahrt – der DC-DC-Ladebooster</h2>
      <p>
        Die 13-polige Anhängersteckdose nach ISO 11446 führt neben den Lichtsignalen auch Versorgungsleitungen:{' '}
        <strong>Pin 9</strong> als Dauerplus, <strong>Pin 10</strong> als Ladeleitung (nur bei eingeschalteter Zündung bzw.
        fahrbereitem Auto) und <strong>Pin 11</strong> als zugehörige Masse. Bei vielen Elektroautos ist die Ladeleitung ab
        Werk nicht belegt oder nur gering abgesichert und muss im AHK-Elektrosatz freigeschaltet werden.
      </p>
      <p>
        Ein Elektroauto hat keine Lichtmaschine; das 12-V-Bordnetz speist ein DC-DC-Wandler aus dem Hochvoltakku. Ein
        <strong> Ladebooster</strong> im Wohnwagen begrenzt den Strom, den er zieht – in unseren Paketen auf {basis.drivingBoosterA} bis{' '}
        {gasfrei.drivingBoosterA} A – und erzeugt die korrekte LiFePO4-Ladekurve. Er erkennt das Zündungsplus und schaltet
        sich ab, sobald das Auto steht, damit die 12-V-Starterbatterie des Fahrzeugs nie entladen wird. Bei {pro.drivingBoosterA} A
        fließen so rund 265 W – vier Stunden Autobahn decken etwa einen Tagesbedarf.
      </p>

      <h2>Schritt 4: Nachladen am Stellplatz – V2L und Solar</h2>
      <p>
        Am Ziel übernimmt V2L: Ein galvanisch getrennter AC-DC-Lader an der 230-V-Steckdose des Autos lädt mit 30 oder 50 A.
        Ein leerer 200-Ah-Speicher ist so in etwa 3,5 Stunden voll. Warum die galvanische Trennung so wichtig ist, erklärt
        der Ratgeber <Link href="/ratgeber/v2l-technik-camping">V2L-Technik beim Camping</Link>. Ein Solarmodul ergänzt das
        System: 100 W liefern im Sommer an einem guten Tag 300 bis 450 Wh, im Winter oft unter 100 Wh.
      </p>

      <h2>Schritt 5: Gasfrei campen – und die G-607-Prüfung loswerden</h2>
      <p>
        Wer konsequent elektrisch denkt, baut die Flüssiggasanlage aus. Kochen übernimmt ein leistungsbegrenztes
        Induktionsfeld, das auf V2L und Campingplatz-Absicherung abgestimmt ist; kühlen ein Kompressorkühlschrank; heizen
        eine Diesel- oder Elektro-Standheizung. Mit dem Rückbau entfallen Gasflaschen, Regler, Schläuche – und die
        wiederkehrende Gasprüfung nach DVGW-Arbeitsblatt G 607.
      </p>

      <Callout title="CarWo-Autarkie-Pakete im Überblick">
        <ul className="mt-2 space-y-1.5">
          {AUTARKIE_PACKAGES.map((p) => (
            <li key={p.id}>
              <strong>{p.batteryCapacityAh} Ah</strong> · {fmt0(p.usableWh)} Wh nutzbar · V2L-Lader {p.v2lChargeCurrentA} A ·
              Booster {p.drivingBoosterA} A · +{fmtKg(p.addedWeightKg)} – {p.recommendedFor}
            </li>
          ))}
        </ul>
      </Callout>

      <h2>Fazit</h2>
      <p>
        Ein gut geplantes Autarkie-System beginnt beim Energiebudget, setzt auf LiFePO4 und nutzt das Elektroauto als
        Energiequelle – während der Fahrt über den Ladebooster, am Stellplatz über V2L. Berechnen Sie Ihre persönliche
        Autarkiedauer im <Link href="/rechner/autarkie-v2l">Autarkie- & V2L-Rechner</Link> oder lassen Sie sich im{' '}
        <Link href="/rechner/wohnwagen-finder">Wohnwagen-Finder</Link> eine passende Kombination vorschlagen.
      </p>
    </ArticleLayout>
  );
}
