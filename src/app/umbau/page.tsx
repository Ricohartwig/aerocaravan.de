import Link from "next/link";
import { PaketListe } from "@/components/PaketListe";
import { Roentgen } from "@/components/Roentgen";
import { SeitenKopf } from "@/components/SeitenKopf";
import { Faq, JsonLd } from "@/components/Teile";
import { PAKETE } from "@/lib/pakete";
import { LEISTUNGEN } from "@/lib/werkstatt";
import { meta, SITE_URL } from "@/lib/site";

export const metadata = meta({
  title: "V2L-Umbau für Wohnwagen: gasfrei am E-Auto",
  description: "Wohnwagen auf Autostrom umbauen: Induktion, Lithium-Akku, Solar und sicherer V2L-Anschluss. Vier Pakete aus der CarWo-Werkstatt in Dresden.",
  path: "/umbau",
  bild: "technik",
});

const FRAGEN = [
  { f: "Was gehört zu einem V2L-Umbau?", a: "Ein Schutzschalter für ungeerdete Stromquellen, passende Leitungen, elektrische Geräte statt Gas und je nach Paket ein Lithium-Akku mit Wechselrichter und Solar. Zum Schluss messen wir die 230-Volt-Anlage und geben dir das Protokoll mit." },
  { f: "Kann ich meinen vorhandenen Wohnwagen umbauen lassen?", a: "Ja, frag uns mit Marke, Modell, Baujahr und zulässigem Gesamtgewicht an. Wir sagen dir, was sinnvoll ist." },
  { f: "Mein Auto hat kein V2L. Lohnt sich der Umbau trotzdem?", a: "Ja. E-Autark und E-Pro bringen eigenen Speicher und Solar mit. Geladen wird am Campingplatz oder über das Dach." },
  { f: "Was kostet der Umbau?", a: "Das hängt von Modell, Gewicht und Umfang ab. Du bekommst einen Preis für dein Fahrzeug, bevor wir anfangen." },
];

export default function Seite() {
  return (
    <>
      <SeitenKopf bild="platz-b" hoch="platz-hoch-b" alt="Mini Freestyle am Abend, über ein gelbes Kabel vom E-Auto mit Strom versorgt" pfad={[{ name: "V2L-Umbau", href: "/umbau" }]}>
        <h1>Wohnwagen auf Autostrom umbauen</h1>
        <p>Dein E-Auto bringt einen großen Akku mit auf den Campingplatz. Wir sorgen dafür, dass dein Wohnwagen ihn sicher nutzt: zum Kochen, Heizen, Kühlen und Laden.</p>
        <div className="knoepfe"><Link className="knopf" href="/kontakt?thema=umbau">Umbau anfragen</Link><Link className="knopf knopf-2" href="/v2l#stromrechner">Akku-Simulator öffnen</Link></div>
      </SeitenKopf>
      <section className="abschnitt dunkel"><div className="innen"><div className="kopf weit"><h2>Was wir wo einbauen</h2><p>E-Ready bringt den sicheren Anschluss. E-Autark ergänzt Speicher und Solar. E-Pro ist für Winter und Freistehen. Tippe auf einen Punkt im Wohnwagen.</p></div><Roentgen /></div></section>
      <section className="abschnitt dunkel" style={{ paddingTop: 0 }}><div className="innen"><div className="kopf"><h2>Alle vier Pakete</h2><p>Für den Beauer X4 gibt es ein eigenes Paket, das seine Technik ab Werk weiter nutzt.</p></div><PaketListe /></div></section>
      <section className="abschnitt weiss">
        <div className="innen stapel-3">
          <h2>Welches Paket passt zu dir?</h2>
          <div className="tabelle" tabIndex={0} role="region" aria-label="Pakete im Vergleich, seitlich verschiebbar"><table>
            <caption className="unsichtbar">Umbaupakete im Vergleich</caption>
            <thead><tr><th scope="col">Du willst …</th><th scope="col">E-Ready</th><th scope="col">E-Autark</th><th scope="col">E-Pro</th></tr></thead>
            <tbody>
              <tr><th scope="row">mit V2L oder Landstrom elektrisch kochen</th><td>ja</td><td>ja</td><td>ja</td></tr>
              <tr><th scope="row">ohne Kabel elektrisch kochen</th><td>nein</td><td>ja, bis 1.300 W</td><td>ja, bis 2.400 W</td></tr>
              <tr><th scope="row">an 6-Ampere-Plätzen Lastspitzen abfangen</th><td>nein</td><td>ja</td><td>ja</td></tr>
              <tr><th scope="row">mit Solar nachladen</th><td>nein</td><td>200 Wp</td><td>200 Wp</td></tr>
              <tr><th scope="row">im Winter frei stehen</th><td>nein</td><td>eingeschränkt</td><td>ja, mit Standheizung oder Wärmepumpe</td></tr>
              <tr><th scope="row">per Fernbedienung rangieren</th><td>nein</td><td>nein</td><td>ja</td></tr>
              <tr><th scope="row">Gewichtsänderung</th><td>16 kg weniger</td><td>8 kg mehr</td><td>36 kg mehr</td></tr>
            </tbody>
          </table></div>
        </div>
      </section>
      <section className="abschnitt">
        <div className="innen">
          <div className="kopf weit"><h2>Oder nur einen Teil davon</h2><p>Du brauchst kein ganzes Paket? Frag uns nach dem einzelnen Umbau. Wir prüfen, ob er zu deinem Wohnwagen und deiner Bordelektrik passt.</p></div>
          <ul className="linkliste gross">{LEISTUNGEN.map((l) => <li key={l.slug}><Link href={`/umbau/${l.slug}`}>{l.name}</Link></li>)}</ul>
          <p style={{ marginTop: "1.5rem" }}><Link className="textlink" href="/werkstatt-dresden">So findest du unsere Werkstatt in Dresden</Link></p>
        </div>
      </section>
      <section className="abschnitt weiss"><div className="innen"><Faq titel="Fragen zum Umbau" fragen={FRAGEN} /></div></section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "Service", name: "V2L- und Gasfrei-Umbau für Wohnwagen", serviceType: "Umbau von Wohnwagen", provider: { "@id": `${SITE_URL}/#carwo` }, areaServed: { "@type": "Country", name: "Deutschland" }, url: `${SITE_URL}/umbau`, hasOfferCatalog: { "@type": "OfferCatalog", name: "Umbaupakete", itemListElement: PAKETE.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.name, description: p.ziel, url: `${SITE_URL}/umbau/${p.slug}` } })) } }} />
    </>
  );
}
