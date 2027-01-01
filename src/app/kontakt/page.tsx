import { Suspense } from "react";
import { AnfrageForm } from "@/components/AnfrageForm";
import Link from "next/link";
import { Brot, Faq } from "@/components/Teile";
import { FIRMA, meta } from "@/lib/site";

export const metadata = meta({
  title: "Kontakt: Wohnwagen und Umbau in Dresden",
  description: "Frag uns nach Wohnwagen, V2L-Umbau oder einer Besichtigung in Dresden. CarWo, Am Galgenberg 46, Telefon 0351 27090660.",
  path: "/kontakt",
});

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Anfrage", href: "/kontakt" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="zwei">
          <div className="stapel-3">
            <h1>Frag uns, was zu deinem <span className="fest">E-Auto</span> passt</h1>
            <p>Je mehr wir über dein Auto wissen, desto genauer wird die Antwort. Am besten schickst du Feld O.1 und F.2 aus dem Fahrzeugschein mit.</p>
            <address style={{ fontStyle: "normal" }}><strong>{FIRMA.name}</strong><br />{FIRMA.strasse}<br />{FIRMA.plz} {FIRMA.ort}</address>
            <p><a href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a><br /><a href={`mailto:${FIRMA.mail}`}>{FIRMA.mail}</a></p>
            <p>Mo bis Fr 9 bis 18 Uhr, Sa 9 bis 13 Uhr. Ruf vor einer Besichtigung kurz an.</p>
            <p><a className="textlink" href="https://www.google.com/maps/search/?api=1&query=Am%20Galgenberg%2046%2C%2001257%20Dresden" rel="noopener">Route in Google Maps öffnen</a></p>
          </div>
          <Suspense fallback={<div className="werkzeug" style={{ minHeight: "42rem" }} />}><AnfrageForm /></Suspense>
        </div>
      </section>
      <section className="abschnitt weiss">
        <div className="innen zwei">
          <div className="stapel-3">
            <h2>Was uns bei deiner Anfrage hilft</h2>
            <ul className="punkte">
              <li>Für einen Wohnwagen: dein Auto, Feld O.1 (gebremste Anhängelast) und F.2 (zulässige Gesamtmasse) aus dem Fahrzeugschein und mit wie vielen Personen du reist.</li>
              <li>Für einen Umbau: Marke, Modell, Baujahr und zulässiges Gesamtgewicht deines Wohnwagens, dazu ein Foto der Bordelektrik und eins vom Dach.</li>
              <li>Für die Motorradschiene: Motorradmodell, Gewicht, Länge, Höhe und Breite am Lenker.</li>
            </ul>
            <p>Du weißt noch nicht, was passt? Der <Link href="/e-auto-check">E-Auto-Check</Link> zeigt dir in einer Minute, welche Wohnwagen dein Auto ziehen darf. Dein Ergebnis kannst du direkt mitschicken.</p>
          </div>
          <Faq titel="Vor dem Besuch" fragen={[
            { f: "Kann ich Wohnwagen in Dresden ansehen?", a: "Ja, am Galgenberg 46. Ruf vorher kurz an, dann sagen wir dir, welche Modelle gerade da sind, und nehmen uns Zeit." },
            { f: "Muss ich für eine Beratung nach Dresden kommen?", a: "Nein. Vieles klären wir am Telefon oder per E-Mail, zum Beispiel ob dein Auto den Wohnwagen ziehen darf und was ein Umbau wiegt." },
            { f: "Ist die Anfrage verbindlich?", a: "Nein. Du bekommst eine Antwort und auf Wunsch ein Angebot. Verträge entstehen erst, wenn du zusagst." },
          ]} />
        </div>
      </section>
    </>
  );
}
