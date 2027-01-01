import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AkkuSimulator } from "@/components/AkkuSimulator";
import { AkkuRennen } from "@/components/AkkuRennen";
import { AnfrageForm } from "@/components/AnfrageForm";
import { EAutoCheck } from "@/components/EAutoCheck";
import { Buehne } from "@/components/Buehne";
import { GaragenCheck } from "@/components/GaragenCheck";
import { Held } from "@/components/Held";
import { NachtSzene } from "@/components/NachtSzene";
import { Roentgen } from "@/components/Roentgen";
import { Schiene } from "@/components/Schiene";
import { Szene } from "@/components/Szene";
import { Faq, fuerBuehne } from "@/components/Teile";
import { WindSzene } from "@/components/WindSzene";
import { FLACH } from "@/lib/modelle";
import { FIRMA, meta } from "@/lib/site";

export const metadata = {
  ...meta({
    title: "Wohnwagen für E-Autos, nur 1,98 m hoch | AeroCaravan",
    description: "Flache Wohnwagen für Elektroautos ab 15.990 €: weniger Wind, mehr Reichweite. Mit E-Auto-Check, V2L-Umbau und Beratung von CarWo in Dresden.",
    path: "/",
  }),
  title: { absolute: "Wohnwagen für E-Autos, nur 1,98 m hoch | AeroCaravan" },
};

const FRAGEN = [
  { f: "Welcher Wohnwagen ist gut für ein E-Auto?", a: "Einer, der niedrig, leicht und für deine Anhängelast freigegeben ist. Der Mini Freestyle ist beim Fahren 1,98 m hoch und wiegt fahrbereit zwischen 594 und 692 kg. Damit passt er hinter E-Autos ab 750 kg Anhängelast." },
  { f: "Wie viel Reichweite kostet ein Wohnwagen am E-Auto?", a: "Bei Tempo 90 rechnen wir für einen 2,59 m hohen Wohnwagen mit rund 24 kWh Mehrverbrauch je 100 km, für einen Mini Freestyle mit 9 bis 16 kWh. Grundlage sind Messwerte von CARAVANING und promobil, für den Mini Freestyle gibt es noch keinen eigenen Test." },
  { f: "Kann ich den Wohnwagen mit Strom aus dem E-Auto betreiben?", a: "Ja, wenn dein Auto V2L hat. Dann liefert es meist bis zu 3,6 kW mit 230 Volt. Weil dieser Strom in der Regel nicht geerdet ist, gehört ein passender Schutzschalter zwischen Auto und Wohnwagen." },
  { f: "Kann V2L die Batterie im Wohnwagen laden?", a: "Ja. Das Ladegerät im Wohnwagen zieht seinen Strom dann aus dem Auto. Ein leerer 200-Ah-Lithium-Akku ist mit einem 100-A-Ladestrom nach etwa zwei Stunden voll. Danach kannst du V2L ausschalten und aus dem Akku weiterleben." },
  { f: "Brauche ich einen besonderen Führerschein?", a: "Bis 750 kg zulässigem Gesamtgewicht des Wohnwagens reicht Klasse B. Darüber dürfen Auto und Wohnwagen mit B zusammen 3.500 kg haben, mit B96 4.250 kg. B96 bekommst du mit einer Schulung ohne Prüfung." },
  { f: "Passt ein Mini Freestyle in die Garage?", a: "In viele, aber nicht in jede. Er braucht mehr als 1,98 m lichte Höhe und 2,03 m Breite. Miss dein Tor an der engsten Stelle. Der Beauer X4 ist mit 2,65 m für normale Garagen zu hoch." },
  { f: "Baut ihr auch Wohnwagen anderer Marken um?", a: "Ja, frag uns mit Marke, Modell und Baujahr an. Wir prüfen, welche Teile des Umbaus zu deinem Wohnwagen passen." },
];

export default function Start() {
  return (
    <>
      <Held />

      <section className="abschnitt dunkel windkanal" aria-labelledby="wind">
        <div className="innen">
          <div className="kopf weit">
            <h2 id="wind">Auf der Autobahn schiebt dein Auto vor allem Luft</h2>
            <p>Ein Tesla Model Y brauchte im Test 24,3&nbsp;kWh auf 100&nbsp;km. Mit einem leichten, 2,59&nbsp;m hohen Wohnwagen waren es 53,3&nbsp;kWh, beides bei Tempo 100. Ein 600&nbsp;kg schwererer Wohnwagen mit günstigerer Form kam auf 50,0&nbsp;kWh. Auf ebener Strecke zählen Form und Fläche im Wind also mehr als das Gewicht.</p>
          </div>
        </div>
        <Suspense><WindSzene /></Suspense>
        <div className="innen"><p className="hinweis">Messwerte: <a href="https://www.promobil.de/tipps/grosser-wohnwagen-mehr-reichweite-beim-verbrauchstest-warum-aerodynamik-leichtbau-schlaegt/" rel="noopener">CARAVANING und promobil, März 2026</a>. Den Wert für den Mini Freestyle haben wir daraus berechnet, ein eigener Fahrtest steht noch aus. Die Luft ist schematisch gezeichnet. <Link href="/ratgeber/reichweite-mit-wohnwagen">Zum Rechenweg</Link></p></div>
      </section>

      <section className="dunkel" aria-labelledby="rennen">
        <div className="innen">
          <div className="kopf weit">
            <h2 id="rennen">Gleiches Auto, gleicher Akku: Wer muss zuerst laden?</h2>
            <p>Beide Gespanne starten mit 77&nbsp;kWh und fahren von 100 auf 10&nbsp;%. Nur der Wohnwagen ist verschieden hoch. Wähle ein Tempo und schau, wer weiterkommt.</p>
          </div>
        </div>
        <Suspense><AkkuRennen /></Suspense>
        <div className="innen"><p className="hinweis" style={{ paddingBottom: "var(--s5)" }}>Berechnet aus denselben Messwerten, kein Fahrtest. Der Mini Freestyle fährt in der Animation bis zur Mitte seiner Spanne. <Link href="/e-auto-check">Mit deinem Auto rechnen</Link></p></div>
      </section>

      <section className="abschnitt" id="e-auto-check" aria-labelledby="check">
        <div className="innen">
          <div className="kopf weit">
            <h2 id="check">Passt mein <span className="fest">E-Auto?</span></h2>
            <p>Wähle dein Modell. Du siehst sofort, was es ziehen darf, wie weit du kommst und welchen Führerschein du brauchst. <Link href="/e-auto-anhaengelast">Alle Anhängelasten in einer Tabelle</Link></p>
          </div>
          <Suspense><EAutoCheck /></Suspense>
        </div>
      </section>

      <section className="abschnitt weiss schau" id="modelle" aria-labelledby="modelle-t">
        <div className="innen">
          <div className="kopf weit">
            <h2 id="modelle-t">Fünf Flache, die am Ziel wachsen</h2>
            <p>Unterwegs liegt das Dach unten, auf dem Platz klappst du es hoch. Innen hast du dann 1,87&nbsp;m Stehhöhe, im Silver 1,95&nbsp;m.</p>
          </div>
        </div>
        <Suspense><Buehne modelle={FLACH.map(fuerBuehne)} start="mini-freestyle-320" /></Suspense>
        <div className="innen"><p className="nach-schau"><Link className="textlink" href="/wohnwagen-vergleich">Zwei Modelle direkt vergleichen</Link><Link className="textlink" href="/konfigurator">Zuladung mit deinem Gepäck rechnen</Link></p></div>
      </section>

      <section className="abschnitt" aria-labelledby="garage">
        <div className="innen">
          <div className="kopf weit">
            <h2 id="garage">Zu Hause parkt er in der Garage</h2>
            <p>Mit eingefahrenem Dach sind die Flachen höchstens zwei Meter hoch. Stell deine Garagenmaße ein und lass den Wohnwagen einparken.</p>
          </div>
          <Suspense><GaragenCheck modelle={FLACH.map(({ slug, name, kurz, hoehe, breite, laenge }) => ({ slug, name, kurz, hoehe, breite, laenge }))} start="mini-freestyle-290" /></Suspense>
        </div>
      </section>

      <Schiene />

      <section className="x4" aria-labelledby="x4">
        <Image src="/bilder/x4-ausgefahren.webp" width={1536} height={931} sizes="100vw" alt="Ausgefahrener Beauer X4 auf einer Wiese am Fluss" />
        <div className="innen">
          <h2 id="x4">Beauer X4: schmal auf der Straße, <span className="fest">4,60 m</span> breit am Platz</h2>
          <div className="breiter" role="img" aria-label="Breite beim Fahren 1,95 Meter, ausgefahren 4,60 Meter"><span className="fahrt">1,95&nbsp;m beim Fahren</span><span className="platz">4,60&nbsp;m am Platz</span></div>
          <div className="x4-text">
            <div className="stapel-3">
              <p>Du drückst auf die Fernbedienung, und in weniger als einer Minute fahren zwei Module aus. Aus 1,95&nbsp;m Breite wird ein Wohnzimmer mit Küche, Schlafzimmer und Bad für bis zu vier Personen. Lithiumbatterie, Kompressorkühlschrank und elektrischer Boiler sind Serie.</p>
              <p className="leise">Gut zu wissen: Der X4 ist beim Fahren 2,65&nbsp;m hoch. Wähle ihn für den Platz, für Reichweite nimm einen Mini Freestyle. Dein E-Auto muss 1.350&nbsp;kg ziehen dürfen.</p>
              <div className="knoepfe"><Link className="knopf" href="/wohnwagen/beauer-x4">Beauer X4 ansehen, ab 39.990&nbsp;€</Link></div>
            </div>
            <figure className="bild"><Image src="/bilder/x4-innen.webp" width={1536} height={1024} sizes="(min-width: 60rem) 40vw, 100vw" alt="Wohnraum im Beauer X4 mit Tisch, Sitzbank und Küche" /></figure>
            <figure className="bild"><Image src="/bilder/x4-unterwegs.webp" width={1536} height={1024} sizes="(min-width: 60rem) 25vw, 100vw" alt="Beauer X4 von hinten auf einer Landstraße" /></figure>
          </div>
        </div>
      </section>

      <section className="nacht" aria-labelledby="nacht">
        <div className="innen nacht-kopf">
          <div className="kopf weit">
            <h2 id="nacht">Eine Nacht am Strom deines Autos</h2>
            <p>Viele E-Autos geben über V2L bis zu 3,6&nbsp;kW ab. Scroll durch einen Abend und schau zu, wie wenig das deinen Akku kostet. Das ist ein Rechenbeispiel mit einem 77-kWh-Akku.</p>
          </div>
        </div>
        <Suspense><NachtSzene /></Suspense>
      </section>

      <section className="abschnitt dunkel" id="akku-simulator" aria-labelledby="sim">
        <div className="innen">
          <div className="kopf weit">
            <h2 id="sim">Akku laden, V2L ausschalten, weiter campen</h2>
            <p>V2L muss nicht die ganze Nacht laufen. Lade den Lithium-Akku im Wohnwagen aus deinem Auto, schalte V2L aus und probier, wie lange deine Geräte durchhalten.</p>
          </div>
          <Suspense><AkkuSimulator /></Suspense>
        </div>
      </section>

      <section className="abschnitt dunkel technik" aria-labelledby="umbau">
        <div className="innen">
          <div className="kopf weit">
            <h2 id="umbau">Wir bauen deinen Wohnwagen auf Autostrom um</h2>
            <p>Drei Pakete, die aufeinander aufbauen, eingebaut in unserer Werkstatt in Dresden. Auch für Wohnwagen, die du schon hast. Für den Beauer X4 gibt es <Link href="/umbau/ev-signature">ein eigenes Paket</Link>.</p>
          </div>
          <Suspense><Roentgen /></Suspense>
        </div>
      </section>

      <section className="abschnitt weiss" aria-labelledby="einwand">
        <div className="innen">
          <div className="kopf"><h2 id="einwand">Was viele vor dem Kauf bremst</h2></div>
          <div className="einwaende">
            <div><h3>„Mein Führerschein reicht nicht.“</h3><p>Bis 750&nbsp;kg Gesamtgewicht des Wohnwagens reicht Klasse B immer. Für mehr machst du B96, eine Schulung ohne Prüfung. <Link className="textlink" href="/ratgeber/fuehrerschein-b96-elektroauto">B, B96 oder BE</Link></p></div>
            <div><h3>„750&nbsp;kg sind sofort voll.“</h3><p>Stimmt beim 290 und 320. Ab Werk gibt es beide mit 1.200&nbsp;kg, dann bleiben über 500&nbsp;kg Zuladung. <Link className="textlink" href="/konfigurator">Gewicht durchrechnen</Link></p></div>
            <div><h3>„Ist Strom aus dem Auto sicher?“</h3><p>Mit dem richtigen Schutzschalter ja. Der FI-Schalter im Wohnwagen reicht am ungeerdeten Autostrom nicht. <Link className="textlink" href="/ratgeber/v2l-wohnwagen-sicher-anschliessen">So wird der Anschluss sicher</Link></p></div>
            <div><h3>„Dresden ist mir zu weit.“</h3><p>Ruf an oder schreib uns. Wir klären dein Gespann vorab, damit du nur für den passenden Wohnwagen kommst. <a className="textlink" href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a></p></div>
          </div>
        </div>
      </section>

      <section className="abschnitt"><div className="innen"><Faq titel="Häufige Fragen zu E-Auto und Wohnwagen" fragen={FRAGEN} /></div></section>

      <section className="morgen" id="anfrage" aria-labelledby="anf">
        <Szene name="platz-d" hoch="platz-hoch-d" alt="" className="morgen-bild" />
        <div className="innen">
          <div className="zwei">
            <div className="kopf">
              <h2 id="anf">Schick uns dein <span className="fest">E-Auto,</span> wir sagen dir, was passt</h2>
              <p>Wir prüfen Anhängelast, Stützlast, Führerschein und Zuladung für dein Auto. Du bekommst eine klare Antwort, auch wenn sie „lieber nicht“ heißt.</p>
              <p><a className="textlink gross" href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a><br />Mo bis Fr 9 bis 18 Uhr, Sa 9 bis 13 Uhr</p>
            </div>
            <Suspense fallback={<div className="werkzeug" style={{ minHeight: "42rem" }} />}><AnfrageForm /></Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
