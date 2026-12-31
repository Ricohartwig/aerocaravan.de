import Link from "next/link";
import { EAutoCheck } from "@/components/EAutoCheck";
import { Brot, Faq, JsonLd } from "@/components/Teile";
import { AUTOS, V2L_KURZ } from "@/lib/autos";
import { meta, SITE_URL, zahl } from "@/lib/site";

export const metadata = meta({
  title: "E-Auto-Check: Darf mein Auto Wohnwagen ziehen?",
  description: "Anhängelast, Reichweite, V2L und Führerschein für über 30 E-Autos: Wähle dein Modell und sieh sofort, welche Wohnwagen passen.",
  path: "/e-auto-check",
});

const FRAGEN = [
  { f: "Wo steht, wie viel mein E-Auto ziehen darf?", a: "Im Fahrzeugschein (Zulassungsbescheinigung Teil I) unter O.1 für gebremste und O.2 für ungebremste Anhänger. Dieser Wert gilt immer, auch wenn eine Tabelle etwas anderes sagt." },
  { f: "Zählt das leere oder das volle Gewicht?", a: "Für die Anhängelast zählt, was der Wohnwagen beladen wirklich wiegt. Für den Führerschein zählt das zulässige Gesamtgewicht aus den Papieren." },
  { f: "Wie genau ist die Reichweite im Check?", a: "Es ist eine Rechnung auf Basis veröffentlichter Messwerte. Wind, Kälte, Regen und Berge verändern den Verbrauch deutlich. Plane 10 bis 20 Prozent Reserve ein." },
];

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "E-Auto-Check", href: "/e-auto-check" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s5)" }}>
        <div className="kopf"><h1>Darf mein <span className="fest">E-Auto</span> einen Wohnwagen ziehen?</h1><p>Wähle dein Auto und trag deine Werte ein. Der Check zeigt Anhängelast, passende Wohnwagen, Führerschein und die Reichweite im Vergleich.</p></div>
        <h2 className="unsichtbar">Rechner</h2><div className="werkzeug"><EAutoCheck /></div>
      </section>
      <section className="abschnitt weiss">
        <div className="innen stapel-3">
          <h2>Anhängelast und V2L von {AUTOS.length} E-Autos</h2>
          <div className="tabelle" tabIndex={0} role="region" aria-label="Tabelle der E-Autos, seitlich verschiebbar">
            <table>
              <caption className="unsichtbar">Gebremste Anhängelast und V2L nach Ausführung</caption>
              <thead><tr><th scope="col">E-Auto</th><th scope="col">Gebremste Anhängelast</th><th scope="col">V2L</th></tr></thead>
              <tbody>{AUTOS.map((a) => (
                <tr key={a.slug}><th scope="row">{a.seite ? <Link href={`/wohnwagen-fuer/${a.slug}`}>{a.marke} {a.modell}</Link> : `${a.marke} ${a.modell}`}</th><td>{a.varianten.map((v) => <div key={v.name}>{v.name}: {v.al ? `${zahl(v.al)} kg` : "keine"}</div>)}</td><td>{V2L_KURZ[a.v2l]}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <p className="hinweis">Anhängelasten nach ADAC Autokatalog, Stand Oktober 2026, zusammengestellt vom <a href="https://ecampinglotse.de/ratgeber/anhaengelast-e-auto" rel="noopener">E-Camping Lotsen</a>, ergänzt um GoingElectric und electrive. Verbindlich ist dein Fahrzeugschein.</p>
        </div>
      </section>
      <section className="abschnitt"><div className="innen"><Faq titel="Fragen zum E-Auto-Check" fragen={FRAGEN} /></div></section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "WebApplication", name: "E-Auto-Check", url: `${SITE_URL}/e-auto-check`, applicationCategory: "UtilitiesApplication", operatingSystem: "Web", inLanguage: "de-DE", description: "Rechner für Anhängelast, Führerschein und Reichweite von E-Autos mit Wohnwagen.", offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" }, provider: { "@id": `${SITE_URL}/#carwo` } }} />
    </>
  );
}
