import Link from "next/link";
import { notFound } from "next/navigation";
import { Szene } from "@/components/Szene";
import { Brot, Faq, fest, JsonLd } from "@/components/Teile";
import { ARTIKEL, artikel, type Artikel, type Block } from "@/lib/ratgeber";
import { meta, SITE_URL, STAND, STAND_TEXT } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ARTIKEL.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: P) {
  const a = artikel((await params).slug);
  return a ? { ...meta({ title: a.metaTitel, description: a.beschreibung, path: `/ratgeber/${a.slug}`, artikel: true }), title: { absolute: a.metaTitel } } : {};
}

const BILD: Record<Artikel["thema"], string> = { Reichweite: "held", "V2L & Strom": "platz-b", "Kauf & Recht": "held", "Camping-Praxis": "platz-a" };
const anker = (t: string) => t.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function B({ b }: { b: Block }) {
  switch (b.t) {
    case "h": return <h2 id={anker(b.text)}>{fest(b.text)}</h2>;
    case "p": return <p>{b.text}</p>;
    case "liste": return <ul className="punkte">{b.punkte.map((x) => <li key={x}>{x}</li>)}</ul>;
    case "schritte": return <ol className="punkte">{b.punkte.map((x) => <li key={x}>{x}</li>)}</ol>;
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
  return (
    <>
      <Brot pfad={[{ name: "Ratgeber", href: "/ratgeber" }, { name: a.titel, href: `/ratgeber/${a.slug}` }]} />
      <div className="innen artikel-raster" style={{ paddingBottom: "var(--s5)" }}>
        <article className="artikel">
          <h1 style={{ fontSize: "clamp(2.4rem, 1.6rem + 3.6vw, 4.25rem)" }}>{fest(a.titel)}</h1>
          <p className="klein leise">CarWo Dresden, Stand <time dateTime={STAND}>{STAND_TEXT}</time></p>
          <p className="kurz">{a.kurzantwort}</p>
          <Szene name={BILD[a.thema]} eilig alt="" sizes="(min-width: 48rem) 44rem, 100vw" className="artikel-bild" />
          {a.bloecke.map((b, i) => <B key={i} b={b} />)}
          {a.quellen && <section><h2 style={{ fontSize: "1.75rem" }}>Quellen</h2><ul className="punkte klein" style={{ marginTop: "0.75rem" }}>{a.quellen.map((q) => <li key={q.url}><a href={q.url} rel="noopener">{q.name}</a></li>)}</ul></section>}
        </article>
        <aside className="inhalt" aria-label="In diesem Ratgeber">
          <strong>In diesem Ratgeber</strong>
          <ol>{a.bloecke.flatMap((b) => (b.t === "h" ? [<li key={b.text}><a href={`#${anker(b.text)}`}>{b.text}</a></li>] : []))}</ol>
          <Link className="knopf" href="/e-auto-check">Mein E-Auto prüfen</Link>
        </aside>
      </div>
      <section className="abschnitt weiss"><div className="innen"><Faq titel="Kurz gefragt" fragen={a.faq} /></div></section>
      <section className="abschnitt"><div className="innen stapel-3"><h2>Passt dazu</h2><ul className="linkliste">{a.weiter.map((s) => artikel(s)).filter((x) => x !== undefined).map((x) => <li key={x.slug}><Link href={`/ratgeber/${x.slug}`}>{x.titel}</Link></li>)}</ul></div></section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "Article", headline: a.titel, description: a.beschreibung, datePublished: STAND, dateModified: STAND, inLanguage: "de-DE", mainEntityOfPage: `${SITE_URL}/ratgeber/${a.slug}`, image: `${SITE_URL}/og.jpg`, author: { "@id": `${SITE_URL}/#carwo` }, publisher: { "@id": `${SITE_URL}/#carwo` }, ...(a.quellen ? { citation: a.quellen.map((q) => q.url) } : {}) }} />
    </>
  );
}
