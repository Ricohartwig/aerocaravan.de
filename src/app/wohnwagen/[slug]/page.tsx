import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Brot, Faq, JsonLd, ModellBild } from "@/components/Teile";
import { X4Offen } from "@/components/Zeichnung";
import { AUTOS } from "@/lib/autos";
import { MODELLE, modell } from "@/lib/modelle";
import { PAKETE } from "@/lib/pakete";
import { grenzenF2, mehrverbrauch, mehrverbrauchReferenz } from "@/lib/rechnen";
import { euro, kg, meta, meter, SITE_URL, zahl } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => MODELLE.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: P) {
  const m = modell((await params).slug);
  if (!m) return {};
  return meta({
    title: `${m.name} für E-Autos: Daten, Preis`,
    description: `${m.name} ab ${euro(m.preis)}: ${meter(m.hoehe)} hoch, ${kg(m.fahrbereit)} fahrbereit, ${m.schlaf} Schlafplätze. Welche E-Autos ihn ziehen und was er am Autostrom kann.`,
    path: `/wohnwagen/${m.slug}`,
    bild: m.reihe === "Beauer" ? "/bilder/x4-ausgefahren.webp" : undefined,
  });
}

export default async function Seite({ params }: P) {
  const m = modell((await params).slug);
  if (!m) notFound();
  const x4 = m.reihe === "Beauer";
  const [von, bis] = mehrverbrauch({ breite: m.breite, hoehe: m.hoehe }, 90);
  const passend = AUTOS.flatMap((a) => [...a.varianten].sort((x, y) => x.al - y.al).filter((v) => v.al >= m.zgg).map((v) => ({ a, v })));
  const proAuto = [...new Map(passend.map((x) => [x.a.slug, x])).values()];
  const pakete = PAKETE.filter((p) => p.passt.includes(m.slug));
  const g = grenzenF2(m.zggMax);
  const daten: [string, string][] = [
    ["Gesamtlänge mit Deichsel", meter(m.laenge)],
    ["Breite beim Fahren", meter(m.breite)],
    ["Höhe beim Fahren", meter(m.hoehe)],
    ...(x4 ? ([["Breite ausgefahren", meter(4.6)]] as [string, string][]) : []),
    ...(m.innenhoehe ? ([["Stehhöhe innen", meter(m.innenhoehe)]] as [string, string][]) : []),
    ...(m.innenlaenge ? ([["Innenlänge", meter(m.innenlaenge)]] as [string, string][]) : []),
    [x4 ? "Gewicht ausgestattet" : "Fahrbereites Gewicht", kg(m.fahrbereit)],
    ["Zulässiges Gesamtgewicht", m.zggMax > m.zgg ? `${kg(m.zgg)}, ab Werk bis ${kg(m.zggMax)}` : kg(m.zgg)],
    ["Zuladung", m.zggMax > m.zgg ? `${kg(m.zgg - m.fahrbereit)}, aufgelastet ${kg(m.zggMax - m.fahrbereit)}` : kg(m.zgg - m.fahrbereit)],
    ["Schlafplätze", String(m.schlaf)],
  ];
  const innen: [string, string][] = [["Schlafen", m.bett], ["Küche", m.kueche], ["Bad", m.bad], ["Heizung", m.heizung], ["Strom", m.strom]];

  return (
    <>
      <Brot pfad={[{ name: "Wohnwagen", href: "/wohnwagen" }, { name: m.name, href: `/wohnwagen/${m.slug}` }]} />
      <section className="innen" style={{ paddingBottom: "var(--s5)" }}>
        <div className="zwei mitte">
          <div className="stapel-3">
            <h1>{m.name}</h1>
            <p style={{ fontSize: "1.2em", lineHeight: 1.4 }}>{m.claim}.</p>
            <p className="leise">{m.fuerWen}.</p>
            <p className="zahl" style={{ fontFamily: "var(--schrift-schild)", fontWeight: 780, fontSize: "2.75rem", lineHeight: 1 }}>ab {euro(m.preis)}</p>
            <div className="knoepfe">
              <Link className="knopf" href={`/kontakt?thema=kauf&modell=${m.slug}&notiz=${encodeURIComponent(`Ich interessiere mich für den ${m.name}. Mein E-Auto: `)}`}>Angebot holen</Link>
              <Link className="knopf knopf-2" href={`/konfigurator?modell=${m.slug}`}>Zusammenstellen</Link>
            </div>
            <p className="hinweis">Preis inklusive Mehrwertsteuer in Serienausstattung, Modelljahr 2027. {m.alt}.</p>
          </div>
          {x4 ? (
            <figure className="bild"><Image src="/bilder/x4-ausgefahren.webp" width={1536} height={931} preload sizes="(min-width: 60rem) 55vw, 100vw" alt="Beauer X4 ausgefahren auf einer Wiese am Wasser" /></figure>
          ) : (
            <div className="stapel"><div style={{ background: "var(--dunst)", borderRadius: 4 }}><ModellBild m={m} titel={`${m.name} mit eingeklapptem Hubdach, ${meter(m.hoehe)} hoch`} /></div><div style={{ background: "var(--dunst)", borderRadius: 4 }}><ModellBild m={m} offen titel={`${m.name} mit aufgestelltem Hubdach`} /></div></div>
          )}
        </div>
      </section>

      <section className="abschnitt weiss">
        <div className="innen zwei">
          <div className="stapel-3">
            <h2>{x4 ? "Schmal fahren, groß wohnen" : "Flach fahren, drinnen stehen"}</h2>
            {m.text.map((t) => <p key={t}>{t}</p>)}
            <p className="achtung"><strong>Gut zu wissen:</strong> {m.ehrlich}</p>
          </div>
          <div className="stapel-3">
            {m.staerken.map((s) => <div key={s.titel} className="stapel" style={{ gap: "0.4rem", borderTop: "3px solid var(--tinte)", paddingTop: "0.8rem" }}><h3>{s.titel}</h3><p>{s.text}</p></div>)}
          </div>
        </div>
      </section>

      {x4 && (
        <section className="abschnitt dunst">
          <div className="innen stapel-3">
            <h2>Zwei Module fahren seitlich aus</h2>
            <svg viewBox="-20 -300 560 310" role="img" aria-label="Beauer X4 ausgefahren, 4,60 Meter breit" style={{ width: "100%", maxWidth: "40rem" }}><path d="M-20 0 H540" stroke="#8fa2b5" strokeWidth="4" /><X4Offen x={30} /></svg>
            <div className="bildraster">
              <figure className="bild"><Image src="/bilder/x4-innen.webp" width={1536} height={1024} sizes="(min-width: 48rem) 50vw, 100vw" alt="Wohnraum des Beauer X4 mit Sitzbank, Tisch und Küche" /></figure>
              <figure className="bild"><Image src="/bilder/x4-unterwegs.webp" width={1536} height={1024} sizes="(min-width: 48rem) 50vw, 100vw" alt="Beauer X4 im Fahrzustand auf einer Landstraße" /></figure>
              <figure className="bild" style={{ background: "#fff" }}><Image src="/bilder/x4-grundriss-1.webp" width={1369} height={1707} sizes="(min-width: 48rem) 50vw, 100vw" alt="Grundriss Einrichtung 1 des Beauer X4 mit Maßen" /></figure>
              <figure className="bild" style={{ background: "#fff" }}><Image src="/bilder/x4-grundriss-2.webp" width={1369} height={1707} sizes="(min-width: 48rem) 50vw, 100vw" alt="Grundriss Einrichtung 2 des Beauer X4 mit Maßen" /></figure>
            </div>
          </div>
        </section>
      )}

      <section className="abschnitt">
        <div className="innen zwei">
          <div className="stapel"><h2>Maße und Gewicht</h2><table><tbody>{daten.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody></table></div>
          <div className="stapel"><h2>Ausstattung</h2><table><tbody>{innen.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody></table><p className="hinweis">Quelle: Herstellerkatalog 2027. Gewichte mit 5&nbsp;% Toleranz.</p></div>
        </div>
      </section>

      <section className="abschnitt weiss">
        <div className="innen zwei">
          <div className="stapel-3">
            <h2>Welche <span className="fest">E-Autos</span> den {m.name} ziehen</h2>
            <p>Dein Auto braucht mindestens {kg(m.zgg)} gebremste Anhängelast. {g ? `Beim Führerschein reicht Klasse B bis Feld F.2 = ${kg(g.b)}, B96 bis ${kg(g.b96)}, gerechnet mit ${kg(m.zggMax)} Gesamtgewicht.` : ""}{m.zgg <= 750 ? " Mit 750 kg Gesamtgewicht reicht Klasse B immer." : ""}</p>
            <p>Bei Tempo 90 rechnen wir mit {zahl(von)} bis {zahl(bis)}&nbsp;kWh Mehrverbrauch je 100&nbsp;km. Ein üblicher, 2,59&nbsp;m hoher Wohnwagen liegt bei rund {zahl(mehrverbrauchReferenz(90))}&nbsp;kWh.</p>
            <div className="knoepfe"><Link className="knopf" href="/e-auto-check">Mein E-Auto prüfen</Link></div>
          </div>
          <ul className="linkliste" style={{ gridTemplateColumns: "1fr" }}>
            {proAuto.slice(0, 10).map(({ a, v }) => (
              <li key={a.slug}><Link href={a.seite ? `/wohnwagen-fuer/${a.slug}` : "/e-auto-check"}>{a.marke} {v.name}<span className="zahl">{kg(v.al)}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="abschnitt dunkel">
        <div className="innen kabel">
          <div className="kopf"><h2>{m.name} am Autostrom</h2><p>{m.strom}. Mit dem passenden Umbau kochst, heizt und kühlst du ohne Gas.</p></div>
          <div className="pakete">
            {pakete.map((p) => (
              <article className="paket" key={p.slug}><h3>{p.name}</h3><p>{p.ziel}</p><p className="leise">{p.kg > 0 ? `${p.kg} kg mehr` : `${-p.kg} kg weniger`}, Preis auf Anfrage.</p><p><Link className="textlink" href={`/umbau/${p.slug}`}>Inhalt von {p.name}</Link></p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="abschnitt"><div className="innen"><Faq titel={`Fragen zum ${m.name}`} fragen={m.faq} /></div></section>

      <JsonLd daten={{
        "@context": "https://schema.org", "@type": "Product", name: m.name, alternateName: m.alt, category: "Wohnwagen",
        description: `${m.claim}. ${m.text[0]}`,
        brand: { "@type": "Brand", name: x4 ? "Beauer" : m.reihe },
        image: [`${SITE_URL}${x4 ? "/bilder/x4-ausgefahren.webp" : "/og.png"}`],
        url: `${SITE_URL}/wohnwagen/${m.slug}`,
        weight: { "@type": "QuantitativeValue", value: m.fahrbereit, unitCode: "KGM" },
        height: { "@type": "QuantitativeValue", value: m.hoehe, unitCode: "MTR" },
        width: { "@type": "QuantitativeValue", value: m.breite, unitCode: "MTR" },
        depth: { "@type": "QuantitativeValue", value: m.laenge, unitCode: "MTR" },
        offers: { "@type": "Offer", price: m.preis, priceCurrency: "EUR", itemCondition: "https://schema.org/NewCondition", url: `${SITE_URL}/wohnwagen/${m.slug}`, seller: { "@id": `${SITE_URL}/#carwo` } },
        additionalProperty: [
          { "@type": "PropertyValue", name: "Zulässiges Gesamtgewicht", value: m.zgg, unitCode: "KGM" },
          { "@type": "PropertyValue", name: "Schlafplätze", value: m.schlaf },
        ],
      }} />
    </>
  );
}
