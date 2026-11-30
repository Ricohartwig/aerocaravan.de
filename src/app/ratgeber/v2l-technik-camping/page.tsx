import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleLayout, Callout, Figure } from '@/components/ratgeber/ArticleLayout';
import { V2LEnergyFlowDiagram } from '@/components/diagrams/V2LEnergyFlowDiagram';
import { RATGEBER_BY_SLUG } from '@/config/content';
import { EV_PROFILES, evName } from '@/config/ev-profiles';
import { fmt1 } from '@/lib/format';

const meta = RATGEBER_BY_SLUG['v2l-technik-camping'];

export const metadata: Metadata = {
  title: 'V2L beim Camping: Wohnwagen sicher aus dem E-Auto versorgen',
  description: meta.description,
  alternates: { canonical: `/ratgeber/${meta.slug}` },
  openGraph: { type: 'article', title: meta.title, description: meta.description, url: `/ratgeber/${meta.slug}` },
};

const FAQS = [
  {
    question: 'Darf ich den Wohnwagen direkt per Kabel an die V2L-Steckdose anschließen?',
    answer:
      'Davon raten wir ab. Die V2L-Steckdose bildet meist ein ungeerdetes IT-Netz, die 230-V-Installation des Wohnwagens ist dagegen für Campingplatz-Netze mit Schutzleiter und FI-Schutzschalter ausgelegt. Sicher ist ein galvanisch getrennter Lader, der die Bordbatterie lädt, oder eine von einer Elektrofachkraft geplante Schutztrennung.',
  },
  {
    question: 'Wie viel Leistung liefert V2L?',
    answer:
      'Die meisten V2L-fähigen Elektroautos liefern bis etwa 3,6 kW (16 A bei 230 V). Für das Nachladen eines LiFePO4-Speichers mit 30 bis 50 A Ladestrom genügen davon 0,4 bis 0,7 kW.',
  },
  {
    question: 'Leert V2L den Fahrakku?',
    answer:
      'Nur begrenzt. Fahrzeuge erlauben eine einstellbare Untergrenze, häufig 20 bis 30 Prozent, unter die V2L nicht entlädt. Ein voller 200-Ah-Speicher kostet rund 2,7 kWh – etwa drei Prozent eines 80-kWh-Akkus.',
  },
];

export default function Page() {
  const v2lCars = EV_PROFILES.filter((p) => p.v2lSupported);
  return (
    <ArticleLayout meta={meta} faqs={FAQS}>
      <p>
        Ein Elektroauto trägt 70 bis 110 Kilowattstunden Energie mit sich – genug, um einen sparsamen Wohnwagen wochenlang
        zu versorgen. Mit Vehicle-to-Load (V2L) lässt sich diese Energie als 230-Volt-Wechselstrom entnehmen. Doch zwischen
        „Stecker rein“ und einer sicheren, dauerhaft funktionierenden Lösung liegen einige technische Details. Dieser
        Ratgeber erklärt sie.
      </p>

      <h2>Was V2L technisch ist</h2>
      <p>
        Beim Laden wandelt der On-Board-Charger des Autos Wechselstrom in Gleichstrom für den Hochvoltakku. Ein
        bidirektionaler Lader kann diesen Weg umkehren: Er erzeugt aus dem Akku 230 V Wechselspannung. Je nach Modell steht
        sie an einer Steckdose im Innenraum oder Kofferraum zur Verfügung oder über einen Adapter, der in die Typ-2-Ladebuchse
        gesteckt wird und eine Schuko- oder CEE-Steckdose bereitstellt.
      </p>
      <ul>
        <li>
          <strong>Leistung:</strong> typischerweise bis 3,6 kW, bei einigen Modellen weniger. Kurzzeitige Anlaufströme von
          Kompressoren oder Klimaanlagen können die Abschaltung auslösen.
        </li>
        <li>
          <strong>Entladegrenze:</strong> Im Fahrzeugmenü lässt sich festlegen, bis zu welchem Ladestand V2L Energie abgibt –
          die Weiterfahrt bleibt gesichert.
        </li>
        <li>
          <strong>Eigenverbrauch:</strong> Während V2L laufen Steuergeräte und Wechselrichter des Fahrzeugs mit. Gebündelte
          Ladephasen mit hoher Leistung sind deshalb effizienter als ein Dauerbetrieb mit wenigen Watt.
        </li>
      </ul>
      <p>V2L-fähige Zugfahrzeuge in unserer Datenbank (Auswahl):</p>
      <ul>
        {v2lCars.map((p) => (
          <li key={p.id}>
            {evName(p)} ({p.variant}){p.v2lMaxKw ? ` – bis ${fmt1(p.v2lMaxKw)} kW` : ''}
          </li>
        ))}
      </ul>

      <h2>Das Sicherheitsproblem: IT-Netz trifft Camping-Installation</h2>
      <p>
        Die 230-V-Anlage eines Wohnwagens ist nach DIN VDE 0100-721 für den Anschluss an das Campingplatz-Netz gebaut: mit
        Schutzleiter, Fehlerstrom-Schutzschalter (FI/RCD) und einer Erdverbindung über die Stromsäule. Die V2L-Steckdose
        eines Elektroautos bildet dagegen in der Regel ein <strong>IT-Netz</strong> – ein isoliertes Netz ohne Verbindung
        zur Erde und ohne Brücke zwischen Neutralleiter und Schutzleiter.
      </p>
      <p>
        In einem IT-Netz führt ein erster Isolationsfehler nicht zu einem Fehlerstrom, den ein FI-Schutzschalter erkennen
        könnte. Das ist für ein einzelnes, schutzisoliertes Gerät unkritisch – für eine verzweigte Wohnwagen-Installation mit
        mehreren Geräten aber nicht vorgesehen. Ein zweiter Fehler kann dann gefährliche Berührungsspannungen erzeugen, ohne
        dass eine Schutzeinrichtung auslöst.
      </p>
      <Callout title="Unsere klare Empfehlung">
        Den Wohnwagen <strong>nicht</strong> per Adapter in die CEE-Einspeisung an der V2L-Steckdose betreiben. Stattdessen
        lädt ein <strong>galvanisch getrennter, schutzisolierter AC-DC-Lader</strong> die LiFePO4-Bordbatterie – er ist das
        einzige Gerät am IT-Netz des Autos. Alles Weitere läuft über das 12-V-Bordnetz des Caravans und bei Bedarf über einen
        Wechselrichter. Die Installation plant und prüft eine Elektrofachkraft.
      </Callout>

      <h2>So funktioniert die CarWo-V2L-Architektur</h2>
      <Figure>
        <V2LEnergyFlowDiagram />
      </Figure>
      <p>
        In unseren Autarkie-Paketen speist die V2L-Steckdose einen 30- oder 50-A-Lader mit galvanischer Trennung. Er erzeugt
        die Ladekurve für LiFePO4 und liefert rund 400 bzw. 660 W auf der 12-V-Seite. Damit ist ein 200-Ah-Speicher in etwa
        3,5 Stunden voll – typischerweise über Nacht oder während einer längeren Mittagspause. Während der Fahrt übernimmt ein
        DC-DC-Ladebooster an der 13-poligen Anhängersteckdose. Beides zusammen macht den Wohnwagen unabhängig vom Landstrom,
        ohne das Bordnetz des Autos zu überlasten.
      </p>

      <h2>V2L, V2H, V2G – die Begriffe sauber getrennt</h2>
      <ul>
        <li>
          <strong>V2L (Vehicle-to-Load):</strong> 230-V-Steckdose für Geräte. Funktioniert ohne Wallbox, unabhängig vom
          Stromnetz.
        </li>
        <li>
          <strong>V2V (Vehicle-to-Vehicle):</strong> Ein E-Auto lädt ein anderes, meist mit sehr geringer Leistung.
        </li>
        <li>
          <strong>V2H (Vehicle-to-Home):</strong> Das Auto versorgt das Haus. Erfordert eine bidirektionale Wallbox,
          Energiemanagement und eine Freigabe des Herstellers.
        </li>
        <li>
          <strong>V2G (Vehicle-to-Grid):</strong> Das Auto speist ins öffentliche Netz zurück – mit Messkonzept,
          Netzbetreiber und passendem Stromtarif.
        </li>
      </ul>
      <p>
        Für den Wohnwagen ist nur V2L relevant. Welche Fahrzeuge in Deutschland bereits V2H oder V2G können, zeigt unsere{' '}
        <Link href="/ratgeber/e-autos-anhaengelasten">Marktübersicht E-Autos ab 1.800 kg Anhängelast</Link>.
      </p>

      <h2>Checkliste vor der ersten V2L-Nacht</h2>
      <ol>
        <li>Entladegrenze im Fahrzeug auf mindestens 20–30 % setzen, damit die Weiterfahrt zum nächsten Lader gesichert ist.</li>
        <li>Nur den galvanisch getrennten Lader an die V2L-Steckdose anschließen – keine Mehrfachsteckdosen, keine Kabeltrommel aufgerollt.</li>
        <li>Platzordnung prüfen: Manche Campingplätze untersagen den Betrieb von Fahrzeugen als Stromquelle.</li>
        <li>Fahrzeug abschließen: Viele Modelle führen V2L auch im verriegelten Zustand fort.</li>
        <li>Bei Frost: LiFePO4 nur mit aktivierter Tieftemperatur-Ladesperre oder beheizter Batterie laden.</li>
      </ol>

      <h2>Fazit</h2>
      <p>
        V2L macht das Elektroauto zur fahrenden Powerbank für den Wohnwagen. Sicher und alltagstauglich wird das erst mit
        einer sauberen Systemtrennung: Lader mit galvanischer Trennung, LiFePO4-Speicher und 12-V-Bordnetz. Wie lange Ihr
        Speicher reicht und wie schnell V2L nachlädt, zeigt der <Link href="/rechner/autarkie-v2l">Autarkie- & V2L-Rechner</Link>.
      </p>
    </ArticleLayout>
  );
}
