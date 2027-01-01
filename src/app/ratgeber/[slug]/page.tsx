import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import { AkkuRennen } from "@/components/AkkuRennen";
import { AkkuSimulator } from "@/components/AkkuSimulator";
import { GaragenCheck } from "@/components/GaragenCheck";
import { Roentgen, type Ort } from "@/components/Roentgen";
import { Szene } from "@/components/Szene";
import { Brot, Faq, fest, JsonLd } from "@/components/Teile";
import { merker, verlinke, type Merker } from "@/components/Verlinkt";
import { WindSzene } from "@/components/WindSzene";
import { FLACH } from "@/lib/modelle";
import { ARTIKEL, artikel, type Artikel, type Block } from "@/lib/ratgeber";
import { datum, FIRMA, meta, SITE_URL, STAND } from "@/lib/site";
import { artikelbilder, VORSCHAU } from "@/lib/vorschau";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ARTIKEL.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: P) {
  const a = artikel((await params).slug);
  return a ? { ...meta({ title: a.metaTitel, description: a.beschreibung, path: `/ratgeber/${a.slug}`, artikel: true, bild: titelbild(a), stand: a.stand }), title: { absolute: a.metaTitel } } : {};
}

const BILD: Record<Artikel["thema"], string> = { Reichweite: "held", "V2L & Strom": "platz-b", "Kauf & Recht": "held", "Camping-Praxis": "platz-a" };
/** Eigenes Titelbild je Artikel, sonst das Bild zum Thema */
const EIGEN: Record<string, string> = {
  "hubdach-wohnwagen-vorteile": "studio-290-5", "wohnwagen-garage-masse": "studio-290-0", "wohnwagen-bis-750-kg": "studio-270-0", "auflastung-mini-wohnwagen": "studio-320-0",
  "lithium-batterie-wohnwagen-nachruesten": "technik", "solaranlage-wohnwagen-nachruesten": "technik", "wohnwagen-umbau-kosten": "technik", "gasfrei-campen": "technik",
  "wohnwagen-heizen-ohne-gas": "platz-c", "wohnwagen-klimaanlage-elektroauto": "platz-a", "wintercamping-elektroauto-wohnwagen": "platz-d", "wohnwagen-kuehlschrank-ohne-gas": "technik", "gebrauchten-wohnwagen-fuer-elektroauto-umbauen": "technik", "ladestopp-mit-wohnwagen": "held",
};
const titelbild = (a: Artikel) => EIGEN[a.slug] ?? BILD[a.thema];
const anker = (t: string) => t.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Passende Szene zum Ausprobieren unter dem Artikel */
type Probe = { titel: string; text: string; szene: ReactNode; breit?: boolean };
const wind: Probe = { titel: "Schau dir den Unterschied im Wind an", text: "Oben strömt die Luft über einen flachen, unten über einen üblich hohen Wohnwagen. Die Luft ist schematisch gezeichnet.", szene: <WindSzene />, breit: true };
const rennen: Probe = { titel: "Probier das Tempo selbst aus", text: "Beide Gespanne starten mit 77\u00a0kWh und fahren von 100 auf 10\u00a0%. Berechnet aus den Messwerten von CARAVANING und promobil, kein Fahrtest.", szene: <AkkuRennen />, breit: true };
const akku: Probe = { titel: "Spiel deinen Tag am Stellplatz durch", text: "Wähle Akku und Geräte, lass die Zeit laufen und schalte V2L ein und aus.", szene: <AkkuSimulator /> };
const garage: Probe = { titel: "Park den Wohnwagen in deiner Garage", text: "Stell Höhe, Breite und Länge ein. Du siehst sofort, wie viel Luft bleibt.", szene: <GaragenCheck modelle={FLACH.map(({ slug, name, kurz, hoehe, breite, laenge }) => ({ slug, name, kurz, hoehe, breite, laenge }))} start="mini-freestyle-290" /> };
const blick = (startOrt: Ort): Probe => ({ titel: "Schau in den umgebauten Wohnwagen", text: "Tippe auf einen Punkt und sieh, was wir dort einbauen.", szene: <Roentgen startOrt={startOrt} /> });
const PROBE: Record<string, Probe> = {
  "wohnwagen-mit-elektroauto-ziehen": wind, "hubdach-wohnwagen-vorteile": wind,
  "reichweite-mit-wohnwagen": rennen, "tempo-100-wohnwagen-elektroauto": rennen, "ladestopp-mit-wohnwagen": rennen,
  "wohnwagen-garage-masse": garage,
  "was-ist-v2l": akku, "6-ampere-campingplatz": akku, "wohnwagen-klimaanlage-elektroauto": akku, "lithium-batterie-wohnwagen-nachruesten": akku,
  "solaranlage-wohnwagen-nachruesten": blick("solar"), "wohnwagen-heizen-ohne-gas": blick("heizung"), "wohnwagen-umbau-kosten": blick("akku"), "gasfrei-campen": blick("induktion"), "wintercamping-elektroauto-wohnwagen": akku, "wohnwagen-kuehlschrank-ohne-gas": akku, "gebrauchten-wohnwagen-fuer-elektroauto-umbauen": blick("anschluss"),
};

function B({ b, m }: { b: Block; m: Merker }) {
  switch (b.t) {
    case "h": return <h2 id={anker(b.text)}>{fest(b.text)}</h2>;
    case "p": return <p>{verlinke(b.text, m)}</p>;
    case "liste": return <ul className="punkte">{b.punkte.map((x) => <li key={x}>{verlinke(x, m)}</li>)}</ul>;
    case "schritte": return <ol className="punkte">{b.punkte.map((x) => <li key={x}>{verlinke(x, m)}</li>)}</ol>;
    case "achtung": return <p className="achtung">{b.text}</p>;
    case "cta": return <aside className="aufruf"><p>{b.text}</p><Link className="knopf" href={b.href}>{b.label}</Link></aside>;
    case "tabelle": return (
      <div className="tabelle" tabIndex={0} role="region" aria-label={b.titel}><table><caption>{b.titel}</caption><thead><tr>{b.kopf.map((k) => <th scope="col" key={k}>{k}</th>)}</tr></thead><tbody>{b.zeilen.map((z) => <tr key={z[0]}>{z.map((c, i) => (i ? <td key={i}>{c}</td> : <th scope="row" key={i}>{c}</th>))}</tr>)}</tbody></table></div>
    );
  }
}

export default async function Seite({ params }: P) {
  const a = artikel((await params).slug);
  if (!a) notFound();
  const probe = PROBE[a.slug];
  const bild = titelbild(a), stand = a.stand ?? STAND, m = merker(`/ratgeber/${a.slug}`);
  // Nacheinander setzen, damit jedes Ziel nur beim ersten Mal verlinkt wird
  const text = a.bloecke.map((b, i) => <Fragment key={i}>{B({ b, m })}</Fragment>);
  return (
    <>
      <Brot pfad={[{ name: "Ratgeber", href: "/ratgeber" }, { name: a.titel, href: `/ratgeber/${a.slug}` }]} />
      <div className="innen artikel-raster" style={{ paddingBottom: "var(--s5)" }}>
        <article className="artikel">
          <h1 style={{ fontSize: "clamp(2.4rem, 1.6rem + 3.6vw, 4.25rem)" }}>{fest(a.titel)}</h1>
          <p className="klein leise">Von <Link href="/ueber-uns">CarWo Dresden</Link>, Stand <time dateTime={stand}>{datum(stand)}</time></p>
          <p className="kurz">{a.kurzantwort}</p>
          <Szene name={bild} eilig alt={VORSCHAU[bild] ?? ""} sizes="(min-width: 48rem) 44rem, 100vw" className={bild.startsWith("studio") ? "artikel-bild frei" : "artikel-bild"} />
          {text}
          {a.quellen && <section><h2 style={{ fontSize: "1.75rem" }}>Quellen</h2><ul className="punkte klein" style={{ marginTop: "0.75rem" }}>{a.quellen.map((q) => <li key={q.url}><a href={q.url} rel="noopener">{q.name}</a></li>)}</ul></section>}
        </article>
        <aside className="inhalt" aria-label="In diesem Ratgeber">
          <strong>In diesem Ratgeber</strong>
          <ol>{a.bloecke.flatMap((b) => (b.t === "h" ? [<li key={b.text}><a href={`#${anker(b.text)}`}>{b.text}</a></li>] : []))}</ol>
          <Link className="knopf" href="/e-auto-check">Mein E-Auto prüfen</Link>
          <p><Link className="textlink" href="/lexikon">Begriffe nachschlagen</Link></p>
        </aside>
      </div>
      {probe && (
        <section className={probe.breit ? "abschnitt dunkel windkanal" : probe === garage ? "abschnitt" : "abschnitt dunkel"} aria-labelledby="probe">
          <div className="innen"><div className="kopf weit"><h2 id="probe">{probe.titel}</h2><p>{probe.text}</p></div>{!probe.breit && probe.szene}</div>
          {probe.breit && probe.szene}
        </section>
      )}
      <section className="abschnitt weiss"><div className="innen"><Faq titel="Kurz gefragt" fragen={a.faq} offen /></div></section>
      <section className="abschnitt"><div className="innen stapel-3"><h2>Passt dazu</h2><ul className="linkliste">{a.weiter.map((s) => artikel(s)).filter((x) => x !== undefined).map((x) => <li key={x.slug}><Link href={`/ratgeber/${x.slug}`}>{x.titel}</Link></li>)}</ul></div></section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "Article", headline: a.titel, description: a.beschreibung, datePublished: stand, dateModified: stand, inLanguage: "de-DE", articleSection: a.thema, mainEntityOfPage: `${SITE_URL}/ratgeber/${a.slug}`, image: artikelbilder(bild).map((x) => `${SITE_URL}${x}`), author: { "@type": "Organization", name: FIRMA.name, url: `${SITE_URL}/ueber-uns` }, publisher: { "@id": `${SITE_URL}/#carwo` }, ...(a.quellen ? { citation: a.quellen.map((q) => q.url) } : {}) }} />
    </>
  );
}
