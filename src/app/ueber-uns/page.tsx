import Link from "next/link";
import { Brot, JsonLd } from "@/components/Teile";
import { FIRMA, meta, SITE_URL } from "@/lib/site";

export const metadata = meta({
  title: "Über CarWo Dresden und diese Seite",
  description: "Wer hinter AeroCaravan steht, woher unsere Zahlen kommen und wie wir rechnen. CarWo Dresden verkauft Wohnwagen und baut sie um.",
  path: "/ueber-uns",
  bild: "platz-d",
});

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Über uns", href: "/ueber-uns" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="artikel">
          <h1>Über CarWo und diese Seite</h1>
          <p className="kurz">AeroCaravan ist ein Angebot von CarWo Dresden. Wir verkaufen flache Wohnwagen für E-Autos und bauen Wohnwagen auf Strom um.</p>
          <h2>Wer wir sind</h2>
          <p>CarWo sitzt am Galgenberg im Dresdner Südosten. Inhaber ist {FIRMA.inhaber}. Neben AeroCaravan gehören <a href="https://www.carwo.de" rel="noopener">carwo.de</a> und <a href="https://www.beauer-deutschland.de" rel="noopener">beauer-deutschland.de</a> zu uns.</p>
          <p>Du kannst dir Wohnwagen vor Ort ansehen und deinen eigenen umbauen lassen. Mehr dazu steht auf der Seite zu unserer <Link href="/werkstatt-dresden">Werkstatt in Dresden</Link>.</p>
          <h2>Woher unsere Zahlen kommen</h2>
          <ul className="punkte">
            <li>Maße und Gewichte der Wohnwagen: Kataloge der Hersteller, Modelljahr 2027.</li>
            <li>Anhängelasten der E-Autos: ADAC Autokatalog, Stand Oktober 2026, zusammengestellt vom E-Camping Lotsen und ergänzt um einzelne Modelle.</li>
            <li>Verbrauch mit Wohnwagen: Messfahrten von CARAVANING und promobil im Prüfzentrum Boxberg, März 2026.</li>
            <li>Regeln: Gesetze und Verordnungen im Original, verlinkt im jeweiligen Ratgeber.</li>
          </ul>
          <h2>Wie wir rechnen</h2>
          <p>Steht eine Zahl nicht in einer Quelle, sondern kommt aus unserer Rechnung, schreiben wir das dazu. Das gilt vor allem für die Reichweite mit Mini Freestyle: Sie ist aus den Messungen mit anderen Wohnwagen abgeleitet. Deshalb nennen wir eine Spanne. Ein eigener Fahrtest steht noch aus.</p>
          <p>Die Bilder der flachen Wohnwagen sind 3D-Ansichten nach Herstellermaßen. Farben, Fenster und Details können am echten Fahrzeug anders aussehen.</p>
          <h2>Was du wissen solltest</h2>
          <p>Wir verkaufen die Wohnwagen und Umbauten, über die wir schreiben. Wo ein Modell oder ein Umbau an Grenzen kommt, sagen wir es trotzdem. Jede Modellseite hat dafür einen eigenen Hinweis.</p>
          <h2>Fehler gefunden?</h2>
          <p>Schreib uns an <a href={`mailto:${FIRMA.mail}`}>{FIRMA.mail}</a> oder ruf an: <a href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a>. Wir prüfen es und korrigieren die Seite.</p>
          <div className="knoepfe" style={{ marginTop: "var(--s3)" }}><Link className="knopf" href="/kontakt">Frage stellen</Link><Link className="knopf knopf-2" href="/ratgeber">Zum Ratgeber</Link></div>
        </div>
      </section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "AboutPage", name: "Über CarWo Dresden", url: `${SITE_URL}/ueber-uns`, mainEntity: { "@id": `${SITE_URL}/#carwo` } }} />
    </>
  );
}
