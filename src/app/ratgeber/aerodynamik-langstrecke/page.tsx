import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleLayout, Callout, Figure } from '@/components/ratgeber/ArticleLayout';
import { AeroComparisonDiagram } from '@/components/diagrams/AeroComparisonDiagram';
import { SpeedConsumptionChart } from '@/components/diagrams/SpeedConsumptionChart';
import { RATGEBER_BY_SLUG } from '@/config/content';
import { EV_PROFILES_BY_ID } from '@/config/ev-profiles';
import { VEHICLES } from '@/config/vehicles';
import { calculateEvCaravanRange } from '@/lib/physics';
import { fmt0, fmt1 } from '@/lib/format';

const meta = RATGEBER_BY_SLUG['aerodynamik-langstrecke'];

export const metadata: Metadata = {
  title: meta.shortTitle + ': Stirnfläche & E-Auto-Reichweite',
  description: meta.description,
  alternates: { canonical: `/ratgeber/${meta.slug}` },
  openGraph: { type: 'article', title: meta.title, description: meta.description, url: `/ratgeber/${meta.slug}` },
};

const FAQS = [
  {
    question: 'Wie viel Mehrverbrauch hat ein E-Auto mit Wohnwagen?',
    answer:
      'Mit einem klassischen, 2,60 m hohen Wohnwagen steigt der Verbrauch auf der Autobahn häufig auf mehr als das Doppelte. Ein aerodynamischer Hubdach-Caravan unter 2 m Höhe liegt bei 90 km/h typischerweise bei rund 45 bis 65 Prozent Mehrverbrauch.',
  },
  {
    question: 'Ist ein längerer Wohnwagen automatisch ineffizienter?',
    answer:
      'Nein. Auf der Autobahn dominiert der Druckwiderstand, der von der angeströmten Stirnfläche abhängt. Zusätzliche Länge erhöht vor allem die Reibung an den Seitenwänden und das Gewicht – beides fällt deutlich geringer ins Gewicht als 60 cm zusätzliche Höhe.',
  },
  {
    question: 'Lohnt sich 80 statt 100 km/h mit dem Gespann?',
    answer:
      'Ja. Der Luftwiderstand steigt mit dem Quadrat der Geschwindigkeit: Von 80 auf 100 km/h wächst die Widerstandskraft um gut 56 Prozent. In der Praxis verlängert 90 statt 100 km/h die Etappe mit einem aerodynamischen Caravan um 10 bis 15 Prozent, ohne die Reisezeit nennenswert zu erhöhen.',
  },
];

export default function Page() {
  const ev = EV_PROFILES_BY_ID['kia-ev6-84'];
  const mini = VEHICLES['mini-freestyle-300'];
  const speeds = [80, 90, 100] as const;
  const rows = speeds.map((s) => ({
    s,
    r: calculateEvCaravanRange({ batteryNetKwh: ev.batteryNetKwh, soloKwhAt90: ev.soloKwhAt90, speedKmh: s, vehicle: mini }),
  }));
  const r100 = rows[2].r;
  const stdIncrease = (r100.standardCaravanKwh / r100.soloAdjustedKwh - 1) * 100;

  return (
    <ArticleLayout meta={meta} faqs={FAQS}>
      <p>
        Wer mit einem Elektroauto einen Wohnwagen zieht, merkt schnell: Nicht das Gewicht entscheidet über die Reichweite,
        sondern die Luft. Ab etwa 70 km/h übersteigt der Luftwiderstand alle anderen Fahrwiderstände – und ein
        Caravan, der hoch und breit über das Zugfahrzeug hinausragt, verwandelt sich in einen Bremsfallschirm. Dieser
        Ratgeber erklärt die Physik dahinter, rechnet ein reales Beispiel durch und zeigt, welche Stellschrauben auf der
        Langstrecke wirklich zählen.
      </p>

      <h2>Die Physik: Luftwiderstand wächst mit dem Quadrat der Geschwindigkeit</h2>
      <p>
        Die Kraft, die ein Fahrzeug gegen die Luft aufbringen muss, beschreibt die Formel{' '}
        <code>F = ½ · ρ · cw · A · v²</code>. Dabei ist ρ die Luftdichte (rund 1,225 kg/m³), cw der Widerstandsbeiwert,
        A die Stirnfläche und v die Geschwindigkeit. Entscheidend sind zwei Dinge:
      </p>
      <ul>
        <li>
          <strong>Die Geschwindigkeit geht quadratisch ein.</strong> 100 km/h erzeugen gegenüber 80 km/h das 1,56-Fache an
          Widerstandskraft – und damit auch an Energie pro Kilometer.
        </li>
        <li>
          <strong>cw und A wirken immer gemeinsam.</strong> Ingenieure sprechen deshalb von der Widerstandsfläche cw·A. Ein
          modernes E-SUV kommt auf etwa 0,7 bis 0,8 m².
        </li>
      </ul>
      <p>
        Der Rollwiderstand <code>F = m · g · cᵣ</code> hängt dagegen nicht von der Geschwindigkeit ab. Bei einem 750-kg-Caravan
        und typischen Anhängerreifen (cᵣ ≈ 0,012) sind das rund 88 Newton – bei 100 km/h verursacht der Luftwiderstand
        eines klassischen Wohnwagens ein Vielfaches davon.
      </p>

      <h2>Warum die Stirnfläche der größte Hebel ist</h2>
      <p>
        Fährt ein Wohnwagen direkt hinter dem Zugfahrzeug, liegt ein Teil seiner Front im Windschatten. Was oberhalb und
        seitlich der Auto-Silhouette herausragt, wird dagegen frontal angeströmt. Hinzu kommen Verwirbelungen im Spalt
        zwischen Auto und Caravan sowie am stumpfen Heck des Anhängers. Wir fassen diesen Effekt in der Größe{' '}
        <strong>Δ(cw·A)</strong> zusammen – der zusätzlichen Widerstandsfläche, die der Wohnwagen dem Gespann hinzufügt.
      </p>
      <Figure>
        <AeroComparisonDiagram />
      </Figure>
      <p>
        Ein klassischer Wohnwagen mit 2,30 m Breite und 2,60 m Höhe überragt ein 1,65 m hohes E-SUV um fast einen Meter.
        Unser Modell setzt hier ein Δ(cw·A) von rund 1,28 m² an – mehr als das Zugfahrzeug selbst. Der Mini Freestyle 300
        mit 2,03 m Breite und 1,98 m Fahrhöhe kommt auf etwa {fmt1(mini.dimensions.deltaCwA)} m². Möglich wird das durch das
        Hubdach: Im Fahrzustand ist es abgesenkt, am Stellplatz fährt es hoch und schafft volle Stehhöhe.
      </p>

      <h2>Rechenbeispiel: {ev.brand} {ev.model} mit Mini Freestyle 300</h2>
      <p>
        Für den {ev.brand} {ev.model} ({ev.variant}) setzen wir einen Solo-Verbrauch von {fmt1(ev.soloKwhAt90)} kWh/100 km
        bei 90 km/h und {fmt1(ev.batteryNetKwh)} kWh nutzbare Akkukapazität an. Der Caravan ist voll beladen (750 kg zGG).
      </p>
      <div className="not-prose my-8 overflow-x-auto">
        <table className="data-table min-w-[560px]">
          <thead>
            <tr>
              <th>Tempo</th>
              <th>Solo</th>
              <th>mit Mini Freestyle 300</th>
              <th>mit klassischem Caravan</th>
              <th>Etappe 80 → 10 %</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ s, r }) => (
              <tr key={s}>
                <td className="font-mono">{s} km/h</td>
                <td className="font-mono">{fmt1(r.soloAdjustedKwh)} kWh</td>
                <td className="font-mono font-semibold">{fmt1(r.totalKwhPer100km)} kWh</td>
                <td className="font-mono">{fmt1(r.standardCaravanKwh)} kWh</td>
                <td className="font-mono">
                  {fmt0(r.stage80to10Km)} km <span className="text-slate">statt {fmt0(r.standardStage80to10Km)} km</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Bei 100 km/h steigt der Verbrauch mit dem Mini Freestyle um {fmt0(r100.increasePercent)} %, mit dem klassischen
        Wohnwagen dagegen um {fmt0(stdIncrease)} %. Pro 100 Kilometer spart der aerodynamische Caravan{' '}
        {fmt1(r100.savedKwhPer100km)} kWh – auf einer 1.000-km-Urlaubsfahrt sind das rund {fmt0(r100.savedKwhPer100km * 10)}{' '}
        kWh und mehrere Ladestopps weniger.
      </p>
      <Figure>
        <SpeedConsumptionChart soloKwhAt90={ev.soloKwhAt90} />
      </Figure>

      <h2>Warum die Länge kaum zählt</h2>
      <p>
        Ein häufiger Irrtum: Ein längerer Wohnwagen müsse auch deutlich mehr verbrauchen. Tatsächlich setzt sich der
        Luftwiderstand aus Druckwiderstand (Front und Heck) und Reibungswiderstand (Oberfläche) zusammen. Der
        Reibungsanteil wächst mit der Länge, ist aber klein. Deshalb liegt der 5,91 m lange Mini Freestyle Exclusive Line
        442 in unserem Modell mit {fmt1(VEHICLES['mini-freestyle-442'].dimensions.deltaCwA)} m² nur knapp über dem 3,95 m
        langen Freestyle 270 ({fmt1(VEHICLES['mini-freestyle-270'].dimensions.deltaCwA)} m²). Mehr Länge bringt dafür
        Ruhe ins Gespann: Ein längerer Radstand macht den Anhänger spurstabiler.
      </p>

      <h2>Sieben Hebel für mehr Reichweite auf der Langstrecke</h2>
      <ol>
        <li>
          <strong>90 statt 100 km/h.</strong> Kostet auf 300 Kilometern rund 20 Minuten Fahrzeit, spart aber oft einen
          kompletten Ladestopp.
        </li>
        <li>
          <strong>Fahrräder in den Wohnwagen.</strong> Laut ADAC-Messungen erzeugt schon ein Heckträger am E-Auto rund 8 %
          Mehrverbrauch. Beim Mini Freestyle 300 gibt es dafür eine Transportschiene im Innenraum.
        </li>
        <li>
          <strong>Spalt klein halten.</strong> Je kürzer der Abstand zwischen Heckklappe und Caravan-Front, desto weniger
          Verwirbelung. Deichsellänge und Kupplungshöhe beeinflussen das.
        </li>
        <li>
          <strong>Reifendruck prüfen.</strong> Den Anhänger mit dem vom Hersteller für Volllast angegebenen Druck fahren –
          das senkt den Rollwiderstand und erhöht die Stabilität.
        </li>
        <li>
          <strong>Dachbox und Fahrradträger am Auto abbauen.</strong> Alles, was über die Silhouette ragt, addiert sich zur
          Stirnfläche.
        </li>
        <li>
          <strong>Akku vorkonditionieren.</strong> Ein warmer Akku lädt schneller. Navigieren Sie den nächsten Schnelllader
          im Fahrzeug an, damit das Batteriemanagement rechtzeitig heizt.
        </li>
        <li>
          <strong>Ladestopps mit Gespann planen.</strong> Durchfahrtsladeplätze und Ladeparks mit Anhänger-Stellflächen
          ersparen das Abkuppeln. Ein niedriger Caravan passt zudem unter die meisten Ladesäulen-Überdachungen.
        </li>
      </ol>

      <Callout title="Tempo 100 mit dem E-Auto-Gespann">
        In Deutschland gilt für Pkw mit Anhänger grundsätzlich 80 km/h. Mit Tempo-100-Zulassung (9. Ausnahmeverordnung zur
        StVO) darf das Gespann 100 km/h fahren, wenn unter anderem das zGG des Wohnwagens das Leergewicht des Zugfahrzeugs
        multipliziert mit dem Tempo-100-Faktor nicht überschreitet – <strong>0,8 mit Stoßdämpfern, 1,0 zusätzlich mit
        Antischlingerkupplung</strong> wie der AKS 3004 aus dem Safety Paket. Weitere Bedingungen: Reifen jünger als sechs
        Jahre mit Geschwindigkeitsindex mindestens L, ABS am Zugfahrzeug. Schwere E-Autos erfüllen die Gewichtsbedingung
        meist mühelos.
      </Callout>

      <h2>Fazit</h2>
      <p>
        Für Elektroauto-Gespanne ist die Stirnfläche die wichtigste Kennzahl des Wohnwagens – wichtiger als Länge und
        wichtiger als die letzten 50 Kilogramm. Ein Caravan, der im Fahrzustand unter 2 Meter bleibt, halbiert den
        Mehrverbrauch gegenüber einem klassischen Modell grob und macht Urlaubsetappen von 150 bis 250 Kilometern zwischen
        zwei Ladestopps realistisch. Rechnen Sie Ihr eigenes Gespann im{' '}
        <Link href="/rechner/reichweite">Reichweitenrechner</Link> durch oder vergleichen Sie unsere{' '}
        <Link href="/wohnwagen">Aerodynamik-Caravans</Link>.
      </p>
    </ArticleLayout>
  );
}
