import Link from "next/link";
import { notFound } from "next/navigation";
import { Roentgen } from "@/components/Roentgen";
import { Brot, Faq, JsonLd } from "@/components/Teile";
import { modell } from "@/lib/modelle";
import { PAKETE, paket } from "@/lib/pakete";
import { artikel } from "@/lib/ratgeber";
import { meta, SITE_URL } from "@/lib/site";
import { LEISTUNGEN, leistung, type Leistung } from "@/lib/werkstatt";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => [...PAKETE, ...LEISTUNGEN].map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P) {
  const { slug } = await params, l = leistung(slug), p = paket(slug);
  if (l) return meta({ title: l.metaTitel, description: l.beschreibung, path: `/umbau/${l.slug}`, bild: "technik" });
  return p ? meta({ title: `${p.name}: ${p.titel}`, description: `${p.ziel} Das steckt im Umbaupaket ${p.name}: ${p.teile.slice(0, 3).map((t) => t.name).join(", ")} und mehr.`.slice(0, 158), path: `/umbau/${p.slug}`, bild: "technik" }) : {};
}

export default async function Seite({ params }: P) {
  const { slug } = await params, l = leistung(slug);
  if (l) return <LeistungSeite l={l} />;
  const p = paket(slug);
  if (!p) notFound();
  const modelle = p.passt.map((s) => modell(s)).filter((m) => m !== undefined);
  return (
    <>
      <Brot pfad={[{ name: "V2L-Umbau", href: "/umbau" }, { name: p.name, href: `/umbau/${p.slug}` }]} />
      <section className="innen" style={{ paddingBottom: "var(--s5)" }}>
        <div className="kopf weit"><h1>{p.name}: {p.kurz}</h1><p>{p.ziel}</p></div>
        <div className="knoepfe"><Link className="knopf" href={`/kontakt?thema=umbau&notiz=${encodeURIComponent(`Ich interessiere mich für den Umbau „${p.name}“. Mein Wohnwagen (Marke, Modell, Baujahr): `)}`}>Preis für meinen Wohnwagen anfragen</Link></div>
      </section>
      <section className="abschnitt dunkel">
        {p.slug !== "ev-signature" && <div className="innen" style={{ marginBottom: "var(--s5)" }}><Roentgen start={p.slug} fest /></div>}
        <div className="innen zwei">
          <div className="stapel-3"><h2>Das bringt dir der Umbau</h2><ul className="punkte">{p.leistet.map((l) => <li key={l}>{l}</li>)}</ul>{p.grenze && <p className="leise">{p.grenze}</p>}<p className="leise zahl">Dein Wohnwagen wird {p.kg > 0 ? `${p.kg} kg schwerer` : `${-p.kg} kg leichter`}{p.kgHinweis ? `, ${p.kgHinweis}` : ""}.</p></div>
          <div className="stapel"><h2>Das bauen wir ein</h2><table><tbody>{p.teile.map((t) => <tr key={t.name}><th scope="row" style={{ borderColor: "#2c4a74" }}>{t.name}</th><td style={{ borderColor: "#2c4a74" }}>{t.nutzen}</td></tr>)}</tbody></table></div>
        </div>
      </section>
      <section className="abschnitt">
        <div className="innen stapel-3">
          <h2>So läuft dein Umbau ab</h2>
          <ol className="punkte lesen">
            <li>Du schickst uns Marke, Modell, Baujahr und Gewicht deines Wohnwagens und den Namen deines E-Autos.</li>
            <li>Wir prüfen Zuladung, Elektrik und V2L und nennen dir einen Preis für dein Fahrzeug.</li>
            <li>In der Werkstatt am Galgenberg in Dresden bauen wir {p.name} ein.</li>
            <li>Zum Schluss messen wir die 230-Volt-Anlage, wiegen den Wohnwagen und erklären dir alles bei der Übergabe.</li>
          </ol>
        </div>
      </section>
      <section className="abschnitt weiss"><div className="innen"><Faq titel={`Fragen zu ${p.name}`} fragen={p.faq} /></div></section>
      <section className="abschnitt">
        <div className="innen stapel-3">
          <h2>Passt zu diesen Wohnwagen</h2>
          <ul className="linkliste">{modelle.map((m) => <li key={m.slug}><Link href={`/wohnwagen/${m.slug}`}>{m.name}<span>{m.claim.split(":")[0]}</span></Link></li>)}</ul>
          <p>Du hast einen anderen Wohnwagen? <Link href="/kontakt?thema=umbau">Schick uns Marke, Modell und Baujahr.</Link></p>
          <h2>Weitere Pakete</h2>
          <ul className="linkliste">{PAKETE.filter((x) => x.slug !== p.slug).map((x) => <li key={x.slug}><Link href={`/umbau/${x.slug}`}>{x.name}<span>{x.kurz}</span></Link></li>)}</ul>
        </div>
      </section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "Service", name: `Wohnwagen-Umbau ${p.name}`, description: p.ziel, serviceType: "Umbau von Wohnwagen", provider: { "@id": `${SITE_URL}/#carwo` }, areaServed: { "@type": "Country", name: "Deutschland" }, url: `${SITE_URL}/umbau/${p.slug}` }} />
    </>
  );
}

function LeistungSeite({ l }: { l: Leistung }) {
  const anfrage = `/kontakt?thema=umbau&notiz=${encodeURIComponent(`${l.name}. Mein Wohnwagen (Marke, Modell, Baujahr): `)}`;
  return (
    <>
      <Brot pfad={[{ name: "V2L-Umbau", href: "/umbau" }, { name: l.name, href: `/umbau/${l.slug}` }]} />
      <section className="innen" style={{ paddingBottom: "var(--s4)" }}>
        <div className="kopf weit"><h1>{l.h1}</h1><p>{l.einleitung}</p></div>
        <div className="knoepfe"><Link className="knopf" href={anfrage}>Preis für meinen Wohnwagen anfragen</Link><Link className="knopf knopf-2" href="/v2l#stromrechner">Akku-Simulator öffnen</Link></div>
      </section>
      <section className="abschnitt dunkel"><div className="innen"><Roentgen start={l.paket} startOrt={l.ort} fest /></div></section>
      <section className="abschnitt weiss">
        <div className="innen zwei">
          <div className="stapel-3"><h2>Das hast du davon</h2><ul className="punkte">{l.bringt.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="stapel"><h2>Die Eckdaten</h2><table><tbody>{l.werte.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody></table></div>
        </div>
      </section>
      <section className="abschnitt">
        <div className="innen"><div className="kopf"><h2>Darauf kommt es an</h2></div><div className="einwaende">{l.achten.map((x) => <div key={x.titel}><h3>{x.titel}</h3><p>{x.text}</p></div>)}</div></div>
      </section>
      <section className="abschnitt weiss"><div className="innen"><Faq titel={`Fragen: ${l.name}`} fragen={l.faq} /></div></section>
      <section className="abschnitt">
        <div className="innen stapel-3">
          <h2>In diesen Paketen steckt es drin</h2>
          <ul className="linkliste">{l.pakete.map(paket).filter((x) => x !== undefined).map((x) => <li key={x.slug}><Link href={`/umbau/${x.slug}`}>{x.name}<span>{x.kurz}</span></Link></li>)}</ul>
          <h2>Weitere Umbauten</h2>
          <ul className="linkliste">{LEISTUNGEN.filter((x) => x.slug !== l.slug).map((x) => <li key={x.slug}><Link href={`/umbau/${x.slug}`}>{x.name}</Link></li>)}<li><Link href="/werkstatt-dresden">Unsere Werkstatt in Dresden</Link></li></ul>
          <h2>Mehr dazu im Ratgeber</h2>
          <ul className="linkliste">{l.ratgeber.map(artikel).filter((x) => x !== undefined).map((x) => <li key={x.slug}><Link href={`/ratgeber/${x.slug}`}>{x.titel}</Link></li>)}</ul>
        </div>
      </section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "Service", name: l.h1, description: l.beschreibung, serviceType: l.name, provider: { "@id": `${SITE_URL}/#carwo` }, areaServed: { "@type": "Country", name: "Deutschland" }, url: `${SITE_URL}/umbau/${l.slug}` }} />
    </>
  );
}
