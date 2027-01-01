import Link from "next/link";
import { GaragenCheck } from "@/components/GaragenCheck";
import { Brot, Faq, JsonLd } from "@/components/Teile";
import { FLACH } from "@/lib/modelle";
import { euro, meta, meter, SITE_URL } from "@/lib/site";

export const metadata = meta({
  title: "Wohnwagen für die Garage: Passt er?",
  description: "Gib Höhe, Breite und Länge deiner Garage ein und sieh sofort, welcher flache Wohnwagen hineinpasst. Fünf Modelle ab 1,98 m Höhe.",
  path: "/garagen-check",
  bild: "studio-290-0",
});

const FRAGEN = [
  { f: "Welcher Wohnwagen passt in eine normale Garage?", a: "Einer, der beim Einfahren unter zwei Meter hoch ist. Mini Freestyle 270, 290 und 320 sind mit eingefahrenem Hubdach 1,98 m hoch, Silver 380 und 442 genau 2,00 m. Übliche Reisewohnwagen sind rund 2,60 m hoch und passen nicht." },
  { f: "Wie viel Luft brauche ich über dem Dach?", a: "Plane mindestens 5 cm ein, bei einer schrägen Einfahrt mehr. Dort hebt sich beim Hineinfahren kurz ein Ende des Wohnwagens." },
  { f: "Wie bekomme ich den Wohnwagen in die Garage?", a: "Von Hand oder mit einer Rangierhilfe. Sie wiegt rund 30 kg und bewegt den Wohnwagen per Fernbedienung. In unserem Umbaupaket E-Pro ist sie enthalten." },
  { f: "Passt der Beauer X4 in eine Garage?", a: "In eine normale nicht. Er ist beim Fahren 2,65 m hoch. Dafür brauchst du eine Halle oder einen hohen Carport." },
];

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Garagen-Check", href: "/garagen-check" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s5)" }}>
        <div className="kopf weit"><h1>Passt der Wohnwagen in deine Garage?</h1><p>Stell die drei Regler auf die Maße deiner Garage. Der Wohnwagen parkt sofort ein, und du siehst, wie viel Luft auf jeder Seite bleibt.</p></div>
        <GaragenCheck modelle={FLACH.map(({ slug, name, kurz, hoehe, breite, laenge }) => ({ slug, name, kurz, hoehe, breite, laenge }))} start="mini-freestyle-290" />
      </section>
      <section className="abschnitt weiss">
        <div className="innen zwei">
          <div className="stapel-3">
            <h2>So misst du richtig</h2>
            <ol className="punkte">
              <li>Höhe: am Torsturz und unter dem Torantrieb. Der kleinste Wert zählt.</li>
              <li>Breite: zwischen den Torzargen, nicht zwischen den Wänden.</li>
              <li>Länge: von der Rückwand bis zum geschlossenen Tor. Die Deichsel zählt mit.</li>
              <li>Einfahrt: Liegt die Garage tiefer oder höher als die Straße, brauchst du oben mehr Luft.</li>
            </ol>
            <p><Link className="textlink" href="/ratgeber/hubdach-wohnwagen-vorteile">Warum ein Hubdach so flach fährt</Link></p>
          </div>
          <div className="stapel">
            <h2>Die Maße unserer Flachen</h2>
            <div className="tabelle"><table><caption className="unsichtbar">Außenmaße der flachen Wohnwagen</caption><thead><tr><th scope="col">Modell</th><th scope="col">Höhe</th><th scope="col">Breite</th><th scope="col">Länge</th><th scope="col">ab</th></tr></thead><tbody>{FLACH.map((m) => <tr key={m.slug}><th scope="row"><Link href={`/wohnwagen/${m.slug}`}>{m.name}</Link></th><td className="zahl">{meter(m.hoehe)}</td><td className="zahl">{meter(m.breite)}</td><td className="zahl">{meter(m.laenge)}</td><td className="zahl">{euro(m.preis)}</td></tr>)}</tbody></table></div>
            <p className="hinweis">Länge mit Deichsel, Höhe mit eingefahrenem Hubdach.</p>
          </div>
        </div>
      </section>
      <section className="abschnitt"><div className="innen"><Faq titel="Fragen zu Wohnwagen und Garage" fragen={FRAGEN} /></div></section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "WebApplication", name: "Garagen-Check für Wohnwagen", url: `${SITE_URL}/garagen-check`, applicationCategory: "UtilitiesApplication", operatingSystem: "Alle", inLanguage: "de-DE", offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" }, provider: { "@id": `${SITE_URL}/#carwo` } }} />
    </>
  );
}
