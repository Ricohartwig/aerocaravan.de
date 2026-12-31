import { Suspense } from "react";
import { AnfrageForm } from "@/components/AnfrageForm";
import { Brot } from "@/components/Teile";
import { FIRMA, meta } from "@/lib/site";

export const metadata = meta({
  title: "Anfrage: Wohnwagen und Umbau bei CarWo",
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
    </>
  );
}
