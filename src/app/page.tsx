import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AkkuSimulator } from "@/components/AkkuSimulator";
import { AnfrageForm } from "@/components/AnfrageForm";
import { EAutoCheck } from "@/components/EAutoCheck";
import { ModellReihe } from "@/components/ModellReihe";
import { NachtSzene } from "@/components/NachtSzene";
import { PaketListe } from "@/components/PaketListe";
import { StartBild } from "@/components/StartBild";
import { Faq, ModellKarte } from "@/components/Teile";
import { WindSzene } from "@/components/WindSzene";
import { X4Offen } from "@/components/Zeichnung";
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
      <section className="start">
        <div className="innen">
          <div className="text">
            <h1>Wohnwagen für <span className="fest">E-Autos</span>: beim Fahren nur 1,98&nbsp;m hoch</h1>
            <p>Der Mini Freestyle ist rund 60&nbsp;cm flacher als ein üblicher Wohnwagen. Er steht weniger im Wind, und du kommst mit jeder Akkuladung weiter.</p>
            <div className="knoepfe">
              <Link className="knopf" href="#e-auto-check">Passt mein E-Auto?</Link>
              <Link className="knopf knopf-2" href="/wohnwagen">Modelle ab 15.990&nbsp;€</Link>
            </div>
            <p className="beleg">CarWo ist Fahrzeugbau-Betrieb seit 2002 und seit 2014 in Dresden.</p>
          </div>
        </div>
        <div className="buehne"><StartBild /></div>
      </section>

      <section className="abschnitt weiss" aria-labelledby="wind">
        <div className="innen">
          <div className="kopf">
            <h2 id="wind">Auf der Autobahn schiebt dein Auto vor allem Luft</h2>
            <p>Ein Tesla Model Y brauchte im Test 24,3&nbsp;kWh auf 100&nbsp;km. Mit einem leichten, 2,59&nbsp;m hohen Wohnwagen waren es 53,3&nbsp;kWh, beides bei Tempo 100. Ein 600&nbsp;kg schwererer Wohnwagen mit günstigerer Form kam auf 50,0&nbsp;kWh. Auf ebener Strecke zählen Form und Fläche im Wind also mehr als das Gewicht.</p>
          </div>
          <WindSzene />
          <p className="hinweis" style={{ marginTop: "1.5rem", maxWidth: "46rem" }}>Messwerte: <a href="https://www.promobil.de/tipps/grosser-wohnwagen-mehr-reichweite-beim-verbrauchstest-warum-aerodynamik-leichtbau-schlaegt/" rel="noopener">CARAVANING und promobil, März 2026</a>. Den Wert für den Mini Freestyle haben wir daraus berechnet, ein eigener Fahrtest steht noch aus. <Link href="/ratgeber/reichweite-mit-wohnwagen">Zum Rechenweg</Link></p>
        </div>
      </section>

      <section className="abschnitt" id="e-auto-check" aria-labelledby="check">
        <div className="innen">
          <div className="kopf">
            <h2 id="check">Passt mein <span className="fest">E-Auto?</span></h2>
            <p>Wähle dein Modell. Du siehst sofort, was es ziehen darf, wie weit du kommst und welchen Führerschein du brauchst.</p>
          </div>
          <div className="werkzeug"><EAutoCheck /></div>
        </div>
      </section>

      <section className="abschnitt weiss" aria-labelledby="modelle">
        <div className="innen">
          <div className="kopf">
            <h2 id="modelle">Fünf Flache, die am Ziel wachsen</h2>
            <p>Unterwegs liegt das Dach unten, auf dem Platz klappst du es hoch. Innen hast du dann 1,87&nbsp;m Stehhöhe, im Silver 1,95&nbsp;m. Alle Wohnwagen sind hier im gleichen Maßstab gezeichnet.</p>
          </div>
          <ModellReihe />
          <div className="modelle schiene" style={{ marginTop: "var(--s5)" }}>{FLACH.map((m) => <ModellKarte key={m.slug} m={m} />)}</div>
        </div>
      </section>

      <section className="abschnitt dunst" aria-labelledby="x4">
        <div className="innen">
          <div className="zwei mitte">
            <div className="stapel-3">
              <h2 id="x4">Beauer X4: schmal auf der Straße, 4,60&nbsp;m breit am Platz</h2>
              <p>Du drückst auf die Fernbedienung, und in weniger als einer Minute fahren zwei Module aus. Aus 1,95&nbsp;m Breite wird ein Wohnzimmer mit Küche, Schlafzimmer und Bad für bis zu vier Personen. Lithiumbatterie, Kompressorkühlschrank und elektrischer Boiler sind Serie.</p>
              <p className="leise">Gut zu wissen: Der X4 ist beim Fahren 2,65&nbsp;m hoch. Wähle ihn für den Platz, für Reichweite nimm einen Mini Freestyle. Dein E-Auto muss 1.350&nbsp;kg ziehen dürfen.</p>
              <div className="knoepfe"><Link className="knopf knopf-2" href="/wohnwagen/beauer-x4">Beauer X4 ansehen, ab 39.990&nbsp;€</Link></div>
              <svg viewBox="-20 -290 500 300" role="img" aria-label="Beauer X4 ausgefahren, 4,60 Meter breit" style={{ width: "100%", maxWidth: "30rem" }}>
                <path d="M-20 0 H480" stroke="#8fa2b5" strokeWidth="4" /><X4Offen />
              </svg>
            </div>
            <div className="bildraster">
              <figure className="bild" style={{ gridColumn: "1 / -1" }}><Image src="/bilder/x4-ausgefahren.webp" width={1536} height={931} sizes="(min-width: 60rem) 50vw, 100vw" alt="Ausgefahrener Beauer X4 auf einer Wiese am Fluss" /></figure>
              <figure className="bild"><Image src="/bilder/x4-innen.webp" width={1536} height={1024} sizes="(min-width: 60rem) 25vw, 100vw" alt="Wohnraum im Beauer X4 mit Tisch, Sitzbank und Küche" /></figure>
              <figure className="bild"><Image src="/bilder/x4-unterwegs.webp" width={1536} height={1024} sizes="(min-width: 60rem) 25vw, 100vw" alt="Beauer X4 von hinten auf einer Landstraße" /></figure>
            </div>
          </div>
        </div>
      </section>

      <section className="nacht dunkel" aria-labelledby="nacht">
        <div className="innen" style={{ paddingTop: "var(--s6)", paddingBottom: "var(--s4)" }}>
          <div className="kopf" style={{ marginBottom: 0 }}>
            <h2 id="nacht">Eine Nacht am Strom deines Autos</h2>
            <p>Viele E-Autos geben über V2L bis zu 3,6&nbsp;kW ab. Scroll durch einen Abend und schau zu, wie wenig das deinen Akku kostet. Das ist ein Rechenbeispiel mit einem 77-kWh-Akku.</p>
          </div>
        </div>
        <NachtSzene />
      </section>

      <section className="abschnitt dunkel" id="akku-simulator" aria-labelledby="sim">
        <div className="innen">
          <div className="kabel">
            <div className="kopf">
              <h2 id="sim">Akku laden, V2L ausschalten, weiter campen</h2>
              <p>V2L muss nicht die ganze Nacht laufen. Lade den Lithium-Akku im Wohnwagen aus deinem Auto, schalte V2L aus und probier, wie lange deine Geräte durchhalten.</p>
            </div>
            <AkkuSimulator />
          </div>
        </div>
      </section>

      <section className="abschnitt dunkel" aria-labelledby="umbau" style={{ paddingTop: 0 }}>
        <div className="innen">
          <div className="kabel">
            <div className="kopf">
              <h2 id="umbau">Wir bauen deinen Wohnwagen auf Autostrom um</h2>
              <p>Vier Pakete mit klarem Inhalt, eingebaut in unserer Werkstatt in Dresden. Auch für Wohnwagen, die du schon hast.</p>
            </div>
            <PaketListe />
            <div className="knoepfe" style={{ marginTop: "var(--s4)" }}><Link className="knopf" href="/kontakt?thema=umbau">Umbau anfragen</Link></div>
          </div>
        </div>
      </section>

      <section className="abschnitt weiss" aria-labelledby="einwand">
        <div className="innen">
          <div className="kopf"><h2 id="einwand">Was viele vor dem Kauf bremst</h2></div>
          <div className="beweis">
            <div><h3>„Mein Führerschein reicht nicht.“</h3><p>Bis 750&nbsp;kg Gesamtgewicht des Wohnwagens reicht Klasse B immer. Für mehr machst du B96, eine Schulung ohne Prüfung.</p><p><Link className="textlink" href="/ratgeber/fuehrerschein-b96-elektroauto">B, B96 oder BE</Link></p></div>
            <div><h3>„750&nbsp;kg sind sofort voll.“</h3><p>Stimmt beim 290 und 320. Ab Werk gibt es beide mit 1.200&nbsp;kg, dann bleiben über 500&nbsp;kg Zuladung.</p><p><Link className="textlink" href="/konfigurator">Gewicht durchrechnen</Link></p></div>
            <div><h3>„Ist Strom aus dem Auto sicher?“</h3><p>Mit dem richtigen Schutzschalter ja. Der FI-Schalter im Wohnwagen reicht am ungeerdeten Autostrom nicht.</p><p><Link className="textlink" href="/ratgeber/v2l-wohnwagen-sicher-anschliessen">So wird der Anschluss sicher</Link></p></div>
            <div><h3>„Dresden ist mir zu weit.“</h3><p>Ruf an oder schreib uns. Wir klären dein Gespann vorab, damit du nur für den passenden Wohnwagen kommst.</p><p><a className="textlink" href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a></p></div>
          </div>
        </div>
      </section>

      <section className="abschnitt"><div className="innen"><Faq titel="Häufige Fragen zu E-Auto und Wohnwagen" fragen={FRAGEN} /></div></section>

      <section className="abschnitt dunst" id="anfrage" aria-labelledby="anf">
        <div className="innen">
          <div className="zwei">
            <div className="kopf">
              <h2 id="anf">Schick uns dein <span className="fest">E-Auto,</span> wir sagen dir, was passt</h2>
              <p>Wir prüfen Anhängelast, Stützlast, Führerschein und Zuladung für dein Auto. Du bekommst eine klare Antwort, auch wenn sie „lieber nicht“ heißt.</p>
              <p><a className="textlink" href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a><br />Mo bis Fr 9 bis 18 Uhr, Sa 9 bis 13 Uhr</p>
            </div>
            <Suspense fallback={<div className="werkzeug" style={{ minHeight: "42rem" }} />}><AnfrageForm /></Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
