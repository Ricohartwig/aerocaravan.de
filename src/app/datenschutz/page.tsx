import { Brot } from "@/components/Teile";
import { FIRMA, MESSUNG, meta } from "@/lib/site";

export const metadata = { ...meta({ title: "Datenschutz", description: "Welche Daten AeroCaravan verarbeitet und welche Rechte du hast.", path: "/datenschutz" }), robots: { index: false, follow: true } };

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Datenschutz", href: "/datenschutz" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="artikel">
          <h1>Datenschutz</h1>
          <p className="kurz">{MESSUNG ? "Diese Website setzt keine Cookies, zeigt keine Werbung und lädt Schriften vom eigenen Server. Besuche zählen wir ohne Cookies und ohne Profile." : "Diese Website setzt keine Cookies, bindet keine Werbe- oder Analysedienste ein und lädt Schriften vom eigenen Server."}</p>
          <h2>Verantwortlich</h2>
          <p>{FIRMA.inhaber}, CarWo Dresden, {FIRMA.strasse}, {FIRMA.plz} {FIRMA.ort}, <a href={`mailto:${FIRMA.mail}`}>{FIRMA.mail}</a></p>
          <h2>Aufruf der Website</h2>
          <p>Die Website liegt bei der Vercel Inc., USA. Beim Aufruf verarbeitet Vercel technische Daten wie IP-Adresse, Zeitpunkt, Browser und aufgerufene Seite, um die Seite auszuliefern und Angriffe abzuwehren. Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren und schnellen Website (Art. 6 Abs. 1 lit. f DSGVO). Mehr dazu in der <a href="https://vercel.com/legal/privacy-policy" rel="noopener">Datenschutzerklärung von Vercel</a>.</p>
          {MESSUNG && <><h2>Besucherzählung</h2><p>Wir nutzen Vercel Web Analytics, um zu sehen, welche Seiten gelesen werden. Der Dienst setzt keine Cookies. Er verarbeitet aufgerufene Seite, verweisende Seite, ungefähre Region, Gerätetyp und Browser. Besucher erkennt er nur innerhalb eines Tages über einen Prüfwert wieder, der danach verworfen wird. Rechtsgrundlage ist unser berechtigtes Interesse an einer verständlichen Website (Art. 6 Abs. 1 lit. f DSGVO).</p></>}
          <h2>Anfrageformular</h2>
          <p>Wenn du das Formular abschickst, verarbeiten wir deine Angaben, um dir zu antworten (Art. 6 Abs. 1 lit. b DSGVO). Den Versand der E-Mail übernimmt der Dienst Resend, USA. Wir löschen deine Anfrage, wenn sie erledigt ist und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.</p>
          <h2>E-Auto-Check, Konfigurator und Akku-Simulator</h2>
          <p>Die Rechner arbeiten in deinem Browser. Wir erfahren deine Eingaben erst, wenn du sie mit einer Anfrage abschickst.</p>
          <h2>Deine Rechte</h2>
          <p>Du kannst Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragung verlangen und der Verarbeitung widersprechen. Außerdem kannst du dich bei der Sächsischen Datenschutz- und Transparenzbeauftragten beschweren.</p>
        </div>
      </section>
    </>
  );
}
