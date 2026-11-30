import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleLayout, Callout, Figure } from '@/components/ratgeber/ArticleLayout';
import { TowingBarChart } from '@/components/diagrams/TowingBarChart';
import { EvMarketTable } from '@/components/ratgeber/EvMarketTable';
import { RATGEBER_BY_SLUG } from '@/config/content';
import { EV_DATA_STAND, EV_TOWING_1800_PLUS } from '@/config/ev-profiles';

const meta = RATGEBER_BY_SLUG['e-autos-anhaengelasten'];

export const metadata: Metadata = {
  title: 'E-Autos mit 1.800 kg Anhängelast und mehr (Ende 2026)',
  description: meta.description,
  alternates: { canonical: `/ratgeber/${meta.slug}` },
  openGraph: { type: 'article', title: meta.title, description: meta.description, url: `/ratgeber/${meta.slug}` },
};

const FAQS = [
  {
    question: 'Welches Elektroauto hat die höchste Anhängelast?',
    answer:
      'Ende 2026 erreichen der Maxus eTerron 9 und der Mercedes G 580 mit EQ Technologie 3.500 kg. Der Porsche Cayenne Electric zieht 3.000 kg, mit Offroad-Paket ebenfalls 3.500 kg.',
  },
  {
    question: 'Ziehen Elektroautos mit Heckantrieb weniger?',
    answer:
      'Häufig ja. Beim VW ID.4, ID.5 und ID.7 erlauben meist nur die Allradversionen 1.800 kg, die Heckantriebsvarianten oft nur 1.000 kg. Ausnahmen gibt es: Der Kia EV6 mit 84-kWh-Akku zieht bereits mit Heckantrieb 1.800 kg. Maßgeblich ist immer Feld O.1 der Zulassungsbescheinigung.',
  },
  {
    question: 'Was ist der Unterschied zwischen V2L, V2H und V2G?',
    answer:
      'V2L stellt eine 230-V-Steckdose für Geräte bereit. V2H versorgt über eine bidirektionale Wallbox das eigene Haus, V2G speist ins öffentliche Netz zurück. Für V2H und V2G sind Wallbox, Energiemanagement, Herstellerfreigabe und in Deutschland meist ein spezieller Tarif nötig.',
  },
];

const GLOSSARY: [string, string][] = [
  ['V2L – Vehicle-to-Load', 'Das Auto stellt 230 V für Geräte bereit, per Steckdose im Fahrzeug oder Adapter an der Ladebuchse. Typisch bis 3,6 kW, ohne Wallbox und unabhängig vom Netz.'],
  ['V2V – Vehicle-to-Vehicle', 'Ein E-Auto lädt ein anderes – meist über V2L und das mobile Ladegerät des zweiten Fahrzeugs, entsprechend langsam.'],
  ['V2H – Vehicle-to-Home', 'Das Auto versorgt das Hausnetz, z. B. abends mit tagsüber geladenem Solarstrom. Erfordert eine bidirektionale Wallbox, ein Energiemanagementsystem (HEMS) und die Freigabe des Fahrzeugherstellers.'],
  ['V2G – Vehicle-to-Grid', 'Rückspeisung ins öffentliche Netz, gesteuert über Netzbetreiber oder Energieversorger. In Deutschland an Messkonzept, Smart Meter und passenden Tarif gebunden.'],
  ['BiDi-AC vs. BiDi-DC', 'Bei BiDi-AC wandelt der Bordlader des Autos, bei BiDi-DC die Wallbox. In Deutschland setzen die verfügbaren Lösungen überwiegend auf 11-kW-DC-Wallboxen.'],
  ['ISO 15118-20', 'Kommunikationsstandard zwischen Fahrzeug und Ladepunkt, der bidirektionales Laden herstellerübergreifend ermöglichen soll.'],
  ['„Prospekt-V2X“', 'Hardware ist vorbereitet, die Funktion aber in Deutschland noch nicht freigeschaltet oder an keine erhältliche Wallbox gekoppelt. Für die Kaufentscheidung zählt nur die tatsächliche Freigabe.'],
];

const ECOSYSTEMS = [
  {
    name: 'BMW Neue Klasse',
    text: 'Der iX3 der Neuen Klasse ist ab Werk für V2L, V2H und V2G ausgelegt. Das Angebot kombiniert eine bidirektionale Wallbox mit einem Stromtarif, der Rückspeisung vergütet.',
  },
  {
    name: 'Mercedes-Benz',
    text: 'Bidirektionales Laden für neue EQ-Modelle wie den GLC mit EQ Technologie über eine eigene bidirektionale DC-Wallbox und einen passenden Tarif für V2H und V2G.',
  },
  {
    name: 'Volkswagen, Cupra, Škoda',
    text: 'V2H für Modelle der MEB-Plattform mit größeren Akkus und aktueller Software, gekoppelt an eine freigegebene 11-kW-BiDi-DC-Wallbox und ein Heimenergiemanagement. V2G ist angekündigt.',
  },
  {
    name: 'Ford',
    text: 'Bidirektionale Lösungen mit 11-kW-BiDi-DC-Wallbox für ausgewählte Modelle. Die hier gelisteten Ford-Modelle erreichen die Marke von 1.800 kg Anhängelast allerdings nicht.',
  },
];

const CHECKS = [
  {
    title: 'Anhängelast der exakten Variante prüfen',
    text: 'Antrieb, Akkugröße und Modelljahr verändern die Anhängelast teils drastisch – beim ID.4 liegen zwischen Heck- und Allradantrieb 800 kg. Verbindlich ist Feld O.1 der Zulassungsbescheinigung Teil I bzw. das CoC-Dokument, nicht der Prospekt.',
  },
  {
    title: 'Stützlast und Gespanngewicht abgleichen',
    text: 'Die Stützlast der Anhängerkupplung (oft 75–100 kg) muss zur Deichsellast des Caravans passen. Zusätzlich zählt die Fahrerlaubnis: Mit Klasse B darf die Summe der zulässigen Gesamtgewichte 3.500 kg nicht überschreiten, mit B96 sind 4.250 kg möglich, darüber ist BE nötig.',
  },
  {
    title: 'Laden mit Anhänger realistisch planen',
    text: 'Mehr Anhängelast heißt nicht mehr Reichweite. Prüfen Sie Etappenlängen mit dem Gespann, die maximale DC-Ladeleistung und ob Ihre Routen Durchfahrtsladeplätze bieten. Ein niedriger, schmaler Caravan erspart oft das Abkuppeln.',
  },
  {
    title: 'V2X-Funktionen auf echte Freigabe prüfen',
    text: 'V2L: Leistung, Steckdosenort und Entladegrenze klären. V2H/V2G: Nur mit freigegebener Wallbox, Energiemanagement und Zustimmung des Netzbetreibers. Fragen Sie nach dem konkreten Produkt – „vorbereitet“ ist keine Funktion.',
  },
];

export default function Page() {
  const count = EV_TOWING_1800_PLUS.length;
  return (
    <ArticleLayout
      meta={meta}
      faqs={FAQS}
      wide={
        <section aria-labelledby="tabelle" className="rounded-3xl bg-fog p-5 sm:p-8">
          <h2 id="tabelle" className="font-display text-3xl font-extrabold tracking-tight">
            Datenbank: E-Autos nach Anhängelast filtern
          </h2>
          <p className="mt-2 max-w-3xl text-steel">
            Herstellerangaben, Stand {EV_DATA_STAND}. Solo-Verbrauch bei 90 km/h als Richtwert aus Realtests. Angaben je nach
            Antrieb, Akku und Modelljahr verschieden – vor dem Kauf bitte in der Zulassung prüfen.
          </p>
          <div className="mt-6">
            <EvMarketTable />
          </div>
        </section>
      }
    >
      <p>
        Lange galten Elektroautos als schwache Zugfahrzeuge. Ende 2026 ist das Bild ein anderes: Der Markt umfasst rund 72
        Baureihen mit mehr als 100 Varianten, die zwischen 1.800 und 3.500 kg ziehen dürfen – vom Mittelklasse-Crossover bis
        zum elektrischen Pick-up. In unserer Datenbank haben wir {count} praxisrelevante Baureihen ab 1.800 kg mit Akku,
        Verbrauch und bidirektionalen Ladefunktionen erfasst. Die vollständige, filterbare Tabelle finden Sie unter dem
        Artikel.
      </p>

      <h2>Die Marktlage in Zahlen</h2>
      <ul>
        <li>
          <strong>3.500 kg:</strong> Maxus eTerron 9, Mercedes G 580 mit EQ Technologie, Porsche Cayenne Electric mit
          Offroad-Paket (serienmäßig 3.000 kg).
        </li>
        <li>
          <strong>2.500 kg:</strong> Kia EV9 und Hyundai IONIQ 9 jeweils mit Allrad, BMW iX.
        </li>
        <li>
          <strong>2.200 bis 2.400 kg:</strong> Audi Q6 e-tron, Mercedes GLC mit EQ Technologie und Volvo EX60 bis 2.400 kg,
          Tesla Model X 2.250 kg, Škoda Enyaq ab Modelljahr 2027 bis 2.200 kg.
        </li>
        <li>
          <strong>1.800 kg:</strong> Kia EV6 mit 84-kWh-Akku bereits mit Heckantrieb, VW ID.4, ID.5 und ID.7 mit Allrad
          (Heckantrieb oft nur 1.000 kg).
        </li>
      </ul>
      <Figure>
        <TowingBarChart />
      </Figure>

      <h2>Was hohe Anhängelast für Wohnwagen bedeutet</h2>
      <p>
        Mit 2.000 kg und mehr ließe sich fast jeder konventionelle Wohnwagen ziehen. Über die Reisetauglichkeit entscheidet
        aber nicht das Gewicht, sondern der Energiebedarf: Ein 2,60 m hoher Caravan verdoppelt den Autobahnverbrauch und
        mehr. Wer eine hohe Anhängelast hat, gewinnt vor allem Reserven – für Zuladung, Tempo-100-Zulassung und
        Fahrstabilität. Unsere Aerodynamik-Caravans mit 750 bis 1.350 kg zGG nutzen davon nur einen Teil und lassen dafür die
        Reichweite weitgehend intakt. Mehr dazu im Ratgeber <Link href="/ratgeber/aerodynamik-langstrecke">Aerodynamik auf der Langstrecke</Link>.
      </p>

      <h2>V2X-Glossar: Was die Abkürzungen bedeuten</h2>
      <dl className="not-prose my-8 divide-y divide-mist border-y border-mist">
        {GLOSSARY.map(([term, def]) => (
          <div key={term} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
            <dt className="font-display font-bold text-ink">{term}</dt>
            <dd className="text-[0.975rem] leading-relaxed text-steel">{def}</dd>
          </div>
        ))}
      </dl>

      <h2>Bidirektionales Laden in Deutschland: die Ökosysteme</h2>
      <p>
        V2L ist bei koreanischen Herstellern und neuen Plattformen weit verbreitet. V2H und V2G funktionieren dagegen nur im
        Zusammenspiel von Fahrzeug, Wallbox, Energiemanagement und Tarif. Stand {EV_DATA_STAND} gibt es in Deutschland vier
        relevante Ökosysteme:
      </p>
      <div className="not-prose my-8 grid gap-4 sm:grid-cols-2">
        {ECOSYSTEMS.map((e) => (
          <div key={e.name} className="border-t-2 border-ink pt-4">
            <p className="font-display text-lg font-bold">{e.name}</p>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-steel">{e.text}</p>
          </div>
        ))}
      </div>
      <p>
        Gemeinsamer Nenner ist eine <strong>11-kW-BiDi-DC-Wallbox</strong>. Freigaben, Tarife und kompatible Wallboxen ändern
        sich derzeit schnell – prüfen Sie den aktuellen Stand beim Hersteller und Ihrem Netzbetreiber.
      </p>

      <h2>Vier Prüfschritte vor dem Kauf</h2>
      <ol className="not-prose my-8 space-y-6">
        {CHECKS.map((c, i) => (
          <li key={c.title} className="grid grid-cols-[auto_1fr] gap-5">
            <span className="font-display flex h-11 w-11 items-center justify-center rounded-full bg-volt text-lg font-extrabold text-ink">
              {i + 1}
            </span>
            <div>
              <p className="font-display text-lg font-bold text-ink">{c.title}</p>
              <p className="mt-1 text-[0.975rem] leading-relaxed text-steel">{c.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <Callout title="Quellen und Datenstand">
        Anhängelasten, Akkukapazitäten und Ladeleistungen nach Herstellerangaben, Stand {EV_DATA_STAND}. Verbrauchswerte
        sind gerundete Richtwerte aus Realtests bei konstant 90 km/h und mildem Wetter. Allrad, Akku und Modelljahr
        beeinflussen die Werte erheblich. <strong>V2H/V2G ≠ Prospekt-V2X:</strong> Als „ja“ markiert ist nur, was in
        Deutschland mit erhältlicher Wallbox nutzbar ist.
      </Callout>
    </ArticleLayout>
  );
}
