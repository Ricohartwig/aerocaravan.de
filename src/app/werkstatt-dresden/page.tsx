import Link from "next/link";
import { SeitenKopf } from "@/components/SeitenKopf";
import { Faq, JsonLd } from "@/components/Teile";
import { PAKETE } from "@/lib/pakete";
import { FIRMA, meta, SITE_URL } from "@/lib/site";
import { LEISTUNGEN } from "@/lib/werkstatt";

export const metadata = meta({
  title: "Wohnwagen-Werkstatt Dresden: V2L-Umbau",
  description: "Wohnwagen umbauen lassen in Dresden: Lithium-Akku, Solar, V2L, Elektroheizung und Rangierhilfe bei CarWo, Am Galgenberg 46.",
  path: "/werkstatt-dresden",
  bild: "technik",
});

const KARTE = "https://www.google.com/maps/search/?api=1&query=Am%20Galgenberg%2046%2C%2001257%20Dresden";
const FRAGEN = [
  { f: "Baut ihr auch Wohnwagen um, die ich nicht bei euch gekauft habe?", a: "Ja, frag uns mit Marke, Modell, Baujahr und zulässigem Gesamtgewicht an. Wir prüfen, welche Teile zu deinem Wohnwagen passen, und nennen dir vorab einen Preis." },
  { f: "Was soll ich zur ersten Anfrage mitschicken?", a: "Marke, Modell, Baujahr, zulässiges Gesamtgewicht und zwei Fotos: eins von der Bordelektrik, eins vom Dach. Dazu dein E-Auto, wenn es um V2L geht." },
  { f: "Muss ich für eine Beratung nach Dresden kommen?", a: "Nein. Vieles klären wir per Telefon und E-Mail. Vorbeikommen lohnt sich, wenn du Wohnwagen ansehen willst oder deiner umgebaut wird." },
  { f: "Was kostet ein Umbau?", a: "Das hängt von Wohnwagen, Gewicht und Umfang ab. Du bekommst einen Preis für dein Fahrzeug, bevor wir anfangen." },
];

export default function Seite() {
  return (
    <>
      <SeitenKopf bild="held" hoch="held-hoch" alt="E-SUV zieht einen Mini Freestyle durch die Abendsonne" pfad={[{ name: "Werkstatt Dresden", href: "/werkstatt-dresden" }]}>
        <h1>Deine Wohnwagen-Werkstatt in Dresden</h1>
        <p>Wir bauen Wohnwagen auf Strom um und verkaufen flache Modelle für E-Autos. Du findest uns am Galgenberg im Dresdner Südosten.</p>
        <div className="knoepfe"><Link className="knopf" href="/kontakt?thema=umbau">Umbau anfragen</Link><a className="knopf knopf-2" href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a></div>
      </SeitenKopf>
      <section className="abschnitt weiss">
        <div className="innen"><div className="kopf"><h2>Das bauen wir um</h2></div><ul className="linkliste gross">{LEISTUNGEN.map((l) => <li key={l.slug}><Link href={`/umbau/${l.slug}`}>{l.name}</Link></li>)}<li><Link href="/wohnwagen-motorradschiene">Motorradschiene einbauen</Link></li></ul></div>
      </section>
      <section className="abschnitt">
        <div className="innen zwei">
          <div className="stapel-3">
            <h2>So kommst du zu uns</h2>
            <address style={{ fontStyle: "normal" }}><strong>{FIRMA.name}</strong><br />{FIRMA.strasse}<br />{FIRMA.plz} {FIRMA.ort}</address>
            <p>Mo bis Fr 9 bis 18 Uhr<br />Sa 9 bis 13 Uhr<br />Ruf vorher kurz an, dann nehmen wir uns Zeit.</p>
            <div className="knoepfe"><a className="knopf knopf-2" href={KARTE} rel="noopener">Route in Google Maps</a></div>
          </div>
          <div className="stapel-3">
            <h2>So läuft der Umbau</h2>
            <ol className="punkte">
              <li>Du schickst uns Marke, Modell, Baujahr und Gewicht deines Wohnwagens.</li>
              <li>Wir prüfen Zuladung, Elektrik und V2L und nennen dir einen Preis.</li>
              <li>Du bringst den Wohnwagen nach Dresden, wir bauen um.</li>
              <li>Zum Schluss messen wir die 230-Volt-Anlage und erklären dir alles bei der Übergabe.</li>
            </ol>
          </div>
        </div>
      </section>
      <section className="abschnitt dunst"><div className="innen"><div className="kopf"><h2>Fertige Pakete</h2></div><ul className="linkliste">{PAKETE.map((p) => <li key={p.slug}><Link href={`/umbau/${p.slug}`}>{p.name}<span>{p.kurz}</span></Link></li>)}</ul></div></section>
      <section className="abschnitt weiss"><div className="innen"><Faq titel="Fragen zur Werkstatt" fragen={FRAGEN} /></div></section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "Service", name: "Wohnwagen-Umbau in Dresden", serviceType: "Umbau von Wohnwagen", provider: { "@id": `${SITE_URL}/#carwo` }, areaServed: [{ "@type": "City", name: "Dresden" }, { "@type": "State", name: "Sachsen" }, { "@type": "Country", name: "Deutschland" }], availableChannel: { "@type": "ServiceChannel", serviceUrl: `${SITE_URL}/kontakt`, servicePhone: FIRMA.telLink, serviceLocation: { "@type": "Place", address: { "@type": "PostalAddress", streetAddress: FIRMA.strasse, postalCode: FIRMA.plz, addressLocality: FIRMA.ort, addressCountry: "DE" } } }, url: `${SITE_URL}/werkstatt-dresden` }} />
    </>
  );
}
