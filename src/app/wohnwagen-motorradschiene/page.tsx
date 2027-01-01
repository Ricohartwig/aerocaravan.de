import Link from "next/link";
import { LadeSzene } from "@/components/LadeSzene";
import { Brot, Faq, JsonLd } from "@/components/Teile";
import { LADE_MODELLE } from "@/lib/laden";
import { modell, type Modell } from "@/lib/modelle";
import { euro, FIRMA, kg, meta, meter, SITE_URL } from "@/lib/site";

const TITEL = "Wohnwagen mit Motorradschiene: bis 250 kg";
const TEXT = "Motorrad bis 250 kg oder Fahrräder im Mini Freestyle transportieren: Schiene ab Werkstatt Dresden, mit Gewichtsrechner und Tipps zum Verzurren.";
export const metadata = { ...meta({ title: TITEL, description: TEXT, path: "/wohnwagen-motorradschiene", bild: "motorrad-schiene" }), title: { absolute: `${TITEL} | CarWo` } };

const FRAGEN = [
  { f: "Welche Motorräder passen in den Mini Freestyle?", a: "Motorräder bis 250 kg. Neben dem Gewicht zählen Länge, Lenkerbreite und Höhe. Schick uns Modell und Maße, dann prüfen wir vor dem Kauf, ob dein Motorrad durch die Hecktür und unter das geschlossene Dach passt." },
  { f: "Welcher Mini Freestyle eignet sich für ein Motorrad?", a: "Der 270 und der 320, weil beide eine große Hecktür haben. Der 270 ist leichter und lässt mehr Zuladung, der 320 ist innen 70 cm länger. Im 290 sitzt hinten die Küche." },
  { f: "Brauche ich eine Auflastung?", a: "Bei fast jedem Motorrad ja. Ohne Auflastung trägt der 270 noch 156 kg und der 320 noch 58 kg. Mit 1.200 kg Gesamtgewicht sind es 606 und 508 kg." },
  { f: "Kann ich im Wohnwagen schlafen, wenn das Motorrad drin steht?", a: "Nein. Am Platz rollst du das Motorrad hinaus und baust das Bett auf." },
  { f: "Was kostet die Motorradschiene?", a: "Den Preis bekommst du auf Anfrage, passend zu Modell, Auflastung und Motorrad." },
];

export default function Seite() {
  const liste = LADE_MODELLE.map((x) => modell(x.slug)).filter((x): x is Modell => x !== undefined);
  return (
    <>
      <Brot pfad={[{ name: "Wohnwagen", href: "/wohnwagen" }, { name: "Motorradschiene", href: "/wohnwagen-motorradschiene" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s5)" }}>
        <div className="kopf weit"><h1>Wohnwagen mit Motorradschiene: Dein Motorrad fährt innen mit</h1><p>In den Mini Freestyle bauen wir dir eine Schiene für Motorräder bis 250&nbsp;kg ein. Fahrräder passen genauso hinein. Tagsüber Transporter, abends Schlafzimmer.</p></div>
        <LadeSzene modelle={LADE_MODELLE} start="mini-freestyle-320" />
      </section>
      <section className="abschnitt weiss">
        <div className="innen zwei">
          <div className="stapel-3">
            <h2>Ein Gespann für Motorrad und Bett</h2>
            <div><h3>Trocken und abgeschlossen</h3><p>Regen, Salz und neugierige Blicke bleiben draußen. Dein Motorrad steht hinter einer verschlossenen Tür.</p></div>
            <div><h3>Kein zweiter Anhänger</h3><p>Du ziehst nur einen Wohnwagen. Am Ziel kuppelst du ab und fährst mit dem Motorrad los.</p></div>
            <div><h3>Flach im Wind</h3><p>Mit Motorrad an Bord bleibt der Mini Freestyle 1,98&nbsp;m hoch. Das spart Strom, wenn du mit dem E-Auto fährst.</p></div>
          </div>
          <div className="stapel-3">
            <h2>270 oder 320?</h2>
            <div className="tabelle" tabIndex={0} role="region" aria-label="Vergleich Mini Freestyle 270 und 320"><table>
              <thead><tr><th scope="col">Daten</th>{liste.map((m) => <th scope="col" key={m.slug}><Link href={`/wohnwagen/${m.slug}`}>{m.name}</Link></th>)}</tr></thead>
              <tbody>
                {([["Innenlänge", (m) => meter(m.innenlaenge ?? 0)], ["Zuladung ab Werk", (m) => kg(m.zgg - m.fahrbereit)], [`Zuladung mit Auflastung`, (m) => kg(m.zggMax - m.fahrbereit)], ["Frei mit 250-kg-Motorrad", (m) => kg(m.zggMax - m.fahrbereit - 250)], ["Gesamtlänge", (m) => meter(m.laenge)], ["Betten", (m) => m.bett], ["Toilette", (m) => (m.slug.endsWith("270") ? "nicht eingebaut" : "Kassettentoilette")], ["Preis ab, ohne Schiene", (m) => euro(m.preis)]] as [string, (m: Modell) => string][]).map(([t, w]) => <tr key={t}><th scope="row">{t}</th>{liste.map((m) => <td key={m.slug}>{w(m)}</td>)}</tr>)}
              </tbody>
            </table></div>
            <p className="hinweis">Quelle: Herstellerkatalog 2027, Gewichte mit 5&nbsp;% Toleranz. Das Gewicht der Schiene geht von der Zuladung ab.</p>
          </div>
        </div>
      </section>
      <section className="abschnitt">
        <div className="innen zwei">
          <div className="stapel-3">
            <h2>So steht es sicher</h2>
            <ol className="punkte">
              <li>Wohnwagen ankuppeln, Handbremse anziehen und die Stützen ausfahren, damit er beim Auffahren nicht kippt.</li>
              <li>Rampe einhängen und gegen Wegrutschen sichern. Verlade zu zweit.</li>
              <li>Mittig in der Schiene auffahren, bis das Vorderrad vorn fest anliegt.</li>
              <li>Mit mindestens vier Ratschengurten verzurren, je zwei schräg nach vorn und nach hinten.</li>
              <li>Vorn an der unteren Gabelbrücke ansetzen und abwechselnd spannen, bis die Gabel etwas einfedert.</li>
              <li>Bei jeder Pause nachsehen und nachspannen.</li>
            </ol>
            <p className="hinweis">Nach Hinweisen vom <a href="https://www.ifz.de/wordpress/wp-content/uploads/2023/07/2023_317_Anhaenger.pdf" rel="noopener">Institut für Zweiradsicherheit</a> und von <a href="https://www.motorradonline.de/ratgeber/rampe-wippe-spanngurte-motorrad-richtig-verladen-video-und-anleitung/" rel="noopener">MOTORRAD</a>. Ladungssicherung schreibt §&nbsp;22 StVO vor.</p>
          </div>
          <div className="stapel-3">
            <h2>Auf die Stützlast kommt es an</h2>
            <p>250&nbsp;kg an der falschen Stelle machen ein Gespann unruhig. Steht das Motorrad zu weit hinten, hebt es die Deichsel an. Steht es zu weit vorn, drückt es zu stark auf die Kupplung.</p>
            <p className="kurz">10&nbsp;cm weiter vorn bringen bei 250&nbsp;kg rund 9&nbsp;kg mehr Stützlast, gerechnet mit 2,80&nbsp;m Abstand zwischen Achse und Kupplung.</p>
            <p>Deshalb legen wir die Position der Schiene nach deinem Motorrad fest. Miss die Stützlast trotzdem vor jeder Reise nach, denn auch dein Gepäck zählt.</p>
            <p><Link className="textlink" href="/ratgeber/stuetzlast-elektroauto-wohnwagen">Stützlast richtig messen</Link></p>
            <div className="aufruf"><h3>Das brauchen wir von dir</h3><p>Motorradmodell, Gewicht vollgetankt, Länge, Höhe und Breite am Lenker. Dazu Feld O.1 aus dem Schein deines Autos.</p><a className="knopf" href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a></div>
          </div>
        </div>
      </section>
      <section className="abschnitt weiss"><div className="innen"><Faq titel="Fragen zur Motorradschiene" fragen={FRAGEN} /></div></section>
      <section className="abschnitt"><div className="innen stapel-3"><h2>Passt dazu</h2><ul className="linkliste"><li><Link href="/wohnwagen-kaufen/wohnwagen-fuer-e-bikes">Wohnwagen für E-Bikes</Link></li><li><Link href="/ratgeber/auflastung-mini-wohnwagen">Wann sich die Auflastung auf 1.200 kg lohnt</Link></li><li><Link href="/e-auto-anhaengelast">Anhängelast deines E-Autos nachschlagen</Link></li></ul></div></section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "Service", name: "Motorrad- und Fahrradschiene im Mini Freestyle", serviceType: "Einbau einer Motorradschiene im Wohnwagen", description: TEXT, url: `${SITE_URL}/wohnwagen-motorradschiene`, provider: { "@id": `${SITE_URL}/#carwo` }, areaServed: "DE" }} />
    </>
  );
}
