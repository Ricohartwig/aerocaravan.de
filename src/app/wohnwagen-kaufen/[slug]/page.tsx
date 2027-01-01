import Link from "next/link";
import { notFound } from "next/navigation";
import { Buehne } from "@/components/Buehne";
import { Brot, Faq, fest, fuerBuehne, JsonLd } from "@/components/Teile";
import { KAUF, kauf, kaufModelle } from "@/lib/kauf";
import { modell } from "@/lib/modelle";
import { artikel } from "@/lib/ratgeber";
import { euro, FIRMA, kg, meta, meter, SITE_URL } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => KAUF.map((k) => ({ slug: k.slug }));
export async function generateMetadata({ params }: P) {
  const k = kauf((await params).slug);
  return k ? { ...meta({ title: k.metaTitel, description: k.beschreibung, path: `/wohnwagen-kaufen/${k.slug}`, bild: `studio-${modell(k.start)?.kurz}-0` }), title: { absolute: k.metaTitel } } : {};
}

export default async function Seite({ params }: P) {
  const k = kauf((await params).slug);
  if (!k) notFound();
  const liste = kaufModelle(k);
  const pfad = `/wohnwagen-kaufen/${k.slug}`;
  return (
    <>
      <Brot pfad={[{ name: "Wohnwagen", href: "/wohnwagen" }, { name: k.name, href: pfad }]} />
      <section className="innen" style={{ paddingBottom: "var(--s4)" }}>
        <div className="kopf weit"><h1>{fest(k.h1)}</h1><p>{k.intro}</p></div>
        <div className="knoepfe"><Link className="knopf" href={`/kontakt?notiz=${encodeURIComponent(`Ich suche: ${k.name}. Mein Auto: `)}`}>Angebot anfragen</Link><Link className="knopf knopf-2" href="/e-auto-check">Passt mein E-Auto?</Link></div>
      </section>
      <section className="schau" aria-labelledby="schau">
        <h2 id="schau" className="unsichtbar">Modelle ansehen, Hubdach öffnen und Licht einschalten</h2>
        <Buehne modelle={liste.map(fuerBuehne)} start={k.start} eilig />
        <div className="innen"><p className="nach-schau"><Link className="textlink" href="/wohnwagen-vergleich">Zwei Modelle direkt vergleichen</Link><Link className="textlink" href="/garagen-check">Passt er in meine Garage?</Link></p></div>
      </section>
      <section className="abschnitt weiss">
        <div className="innen stapel-3">
          <h2>{fest("Diese Modelle passen")}</h2>
          <div className="tabelle" tabIndex={0} role="region" aria-label="Passende Modelle, seitlich verschiebbar">
            <table>
              <caption className="unsichtbar">{k.h1}: Daten der passenden Modelle, Modelljahr 2027</caption>
              <thead><tr><th scope="col">Modell</th><th scope="col">{k.spalte}</th><th scope="col">Fahrhöhe</th><th scope="col">Länge</th><th scope="col">Fahrbereit</th><th scope="col">Preis ab</th></tr></thead>
              <tbody>{liste.map((m) => <tr key={m.slug}><th scope="row"><Link href={`/wohnwagen/${m.slug}`}>{m.name}</Link></th><td>{k.wert(m)}</td><td>{meter(m.hoehe)}</td><td>{meter(m.laenge)}</td><td>{kg(m.fahrbereit)}</td><td>{euro(m.preis)}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="hinweis">Quelle: Herstellerkatalog Modelljahr 2027. Gewichte haben eine Toleranz von 5&nbsp;%. Preise inklusive Mehrwertsteuer in Serienausstattung.</p>
        </div>
      </section>
      <section className="abschnitt">
        <div className="innen zwei">
          <div className="stapel-3"><h2>Was dafür spricht</h2>{k.punkte.map((p) => <div key={p.titel}><h3>{p.titel}</h3><p>{p.text}</p></div>)}</div>
          <div className="stapel-3"><h2>Was du wissen solltest</h2><p className="kurz">{k.ehrlich}</p><div className="aufruf"><h3>Komm vorbei und schau ihn dir an</h3><p>{FIRMA.strasse}, {FIRMA.plz} {FIRMA.ort}. Ruf kurz an, dann sagen wir dir, welches Modell gerade da ist.</p><a className="knopf" href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a></div></div>
        </div>
      </section>
      <section className="abschnitt weiss"><div className="innen"><Faq titel="Häufige Fragen" fragen={k.faq} /></div></section>
      <section className="abschnitt">
        <div className="innen stapel-3">
          <h2>Weitersuchen</h2>
          <ul className="linkliste">
            <li><Link href="/wohnwagen-motorradschiene">Wohnwagen mit Motorradschiene bis 250 kg</Link></li>
            {KAUF.filter((x) => x.slug !== k.slug).map((x) => <li key={x.slug}><Link href={`/wohnwagen-kaufen/${x.slug}`}>{x.h1.replace(" kaufen", "")}</Link></li>)}
            {k.ratgeber.map(artikel).filter((x) => x !== undefined).map((x) => <li key={x.slug}><Link href={`/ratgeber/${x.slug}`}>{x.titel}</Link></li>)}
          </ul>
        </div>
      </section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "ItemList", name: k.h1, url: `${SITE_URL}${pfad}`, numberOfItems: liste.length, itemListElement: liste.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.name, url: `${SITE_URL}/wohnwagen/${m.slug}` })) }} />
    </>
  );
}
