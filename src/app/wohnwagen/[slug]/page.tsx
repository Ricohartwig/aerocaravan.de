import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Buehne } from "@/components/Buehne";
import { GaragenCheck } from "@/components/GaragenCheck";
import { Brot, Faq, fuerBuehne, JsonLd } from "@/components/Teile";
import { Schiene } from "@/components/Schiene";
import { LADE_MODELLE } from "@/lib/laden";
import { artikelbilder } from "@/lib/vorschau";
import { kaufFuer } from "@/lib/kauf";
import { artikel } from "@/lib/ratgeber";
import { AUTOS } from "@/lib/autos";
import { MODELLE, modell } from "@/lib/modelle";
import { PAKETE } from "@/lib/pakete";
import { grenzenF2, mehrverbrauch, mehrverbrauchReferenz } from "@/lib/rechnen";
import { euro, kg, meta, meter, SITE_URL, zahl } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => MODELLE.map((m) => ({ slug: m.slug }));

/** Titel mit dem Namen, unter dem gesucht wird, und dem Merkmal, das den Wohnwagen ausmacht */
const TITEL: Record<string, string> = {
  "mini-freestyle-270": "Trigano Mini Freestyle 270 kaufen: nur 594 kg", "mini-freestyle-290": "Trigano Mini Freestyle 290 kaufen: klein mit WC", "mini-freestyle-320": "Trigano Mini Freestyle 320 kaufen: Einzelbetten",
  "silver-380": "Trigano Silver 380 kaufen: Hubdach, Bett, Bad", "silver-442": "Trigano Silver 442 kaufen: feste Einzelbetten", "beauer-x4": "Beauer X4 kaufen: ausfahrbarer Wohnwagen",
};
const hersteller = (m: { reihe: string }) => (m.reihe === "Beauer" ? "" : "Trigano ");

export async function generateMetadata({ params }: P) {
  const m = modell((await params).slug);
  if (!m) return {};
  return meta({
    title: TITEL[m.slug] ?? m.name,
    description: `${hersteller(m)}${m.name} ab ${euro(m.preis)}: ${meter(m.hoehe)} hoch, ${kg(m.fahrbereit)} fahrbereit, ${m.schlaf} Schlafplätze. Maße, Zuladung, passende E-Autos und Umbau bei CarWo in Dresden.`,
    path: `/wohnwagen/${m.slug}`,
    bild: m.reihe === "Beauer" ? "/bilder/x4-ausgefahren.webp" : `studio-${m.kurz}-0`,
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
      <section className="modellkopf" aria-label={m.name}>
        <div className="innen modellkopf-text">
          <h1>{m.name}</h1>
          <div className="stapel">
            <p style={{ fontSize: "1.25em", lineHeight: 1.35 }}>{m.claim}.</p>
            <p className="leise">{m.fuerWen}.</p>
          </div>
          <div className="stapel">
            <p className="grosspreis zahl">ab {euro(m.preis)}</p>
            <div className="knoepfe">
              <Link className="knopf" href={`/kontakt?thema=kauf&modell=${m.slug}&notiz=${encodeURIComponent(`Ich interessiere mich für den ${m.name}. Mein E-Auto: `)}`}>Angebot holen</Link>
              <Link className="knopf knopf-2" href={`/konfigurator?modell=${m.slug}`}>Zusammenstellen</Link>
            </div>
          </div>
        </div>
        {x4 ? <Image className="modellkopf-foto" src="/bilder/x4-ausgefahren.webp" width={1536} height={931} preload sizes="100vw" alt="Beauer X4 ausgefahren auf einer Wiese am Wasser" /> : <Buehne modelle={[fuerBuehne(m)]} einzeln />}
        <div className="innen"><p className="hinweis">Preis inklusive Mehrwertsteuer in Serienausstattung, Modelljahr 2027. {m.alt}.</p></div>
      </section>

      <section className="abschnitt weiss">
        <div className="innen zwei">
          <div className="stapel-3">
            <h2>{x4 ? "Schmal fahren, groß wohnen" : "Flach fahren, drinnen stehen"}</h2>
            {m.text.map((t) => <p key={t}>{t}</p>)}
            <p className="achtung"><strong>Gut zu wissen:</strong> {m.ehrlich}</p>
          </div>
          <div className="stapel-3 staerken">
            {m.staerken.map((s) => <div key={s.titel}><h3>{s.titel}</h3><p>{s.text}</p></div>)}
          </div>
        </div>
      </section>

      {LADE_MODELLE.some((x) => x.slug === m.slug) && <Schiene modell={m.name} />}

      {x4 && (
        <section className="abschnitt dunst">
          <div className="innen stapel-3">
            <h2>Zwei Module fahren seitlich aus</h2>
            <div className="breiter" role="img" aria-label="Breite beim Fahren 1,95 Meter, ausgefahren 4,60 Meter"><span className="fahrt">1,95&nbsp;m beim Fahren</span><span className="platz">4,60&nbsp;m am Platz</span></div>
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
              <li key={a.slug}><Link href={`/wohnwagen-fuer/${a.slug}`}>{a.marke} {v.name}<span className="zahl">{kg(v.al)}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="abschnitt dunkel">
        <div className="innen">
          <div className="kopf"><h2>{m.name} am Autostrom</h2><p>{m.strom}. Mit dem passenden Umbau kochst, heizt und kühlst du ohne Gas.</p></div>
          <div className="pakete">
            {pakete.map((p) => (
              <article className="paket" key={p.slug}><h3>{p.name}</h3><p>{p.ziel}</p><p className="leise">{p.kg > 0 ? `${p.kg} kg mehr` : `${-p.kg} kg weniger`}, Preis auf Anfrage.</p><p><Link className="textlink" href={`/umbau/${p.slug}`}>Inhalt von {p.name}</Link></p></article>
            ))}
          </div>
        </div>
      </section>

      {!x4 && (
        <section className="abschnitt weiss">
          <div className="innen">
            <div className="kopf weit"><h2>Passt der {m.name} in deine Garage?</h2><p>{meter(m.hoehe)} hoch, {meter(m.breite)} breit, {meter(m.laenge)} lang. Stell deine Garagenmaße ein.</p></div>
            <GaragenCheck modelle={[{ slug: m.slug, name: m.name, kurz: m.kurz, hoehe: m.hoehe, breite: m.breite, laenge: m.laenge }]} einzeln />
          </div>
        </section>
      )}
      <section className="abschnitt"><div className="innen"><Faq titel={`Fragen zum ${m.name}`} fragen={m.faq} /></div></section>
      {!x4 && (
        <section className="abschnitt dunst">
          <div className="innen stapel-3"><h2>Mehr zum Thema</h2><ul className="linkliste">
            {kaufFuer(m.slug).slice(0, 3).map((k) => <li key={k.slug}><Link href={`/wohnwagen-kaufen/${k.slug}`}>{k.h1.replace(" kaufen", "")}</Link></li>)}
            {["tempo-100-wohnwagen-elektroauto", "stuetzlast-elektroauto-wohnwagen", "wohnwagen-garage-masse"].map(artikel).filter((x) => x !== undefined).map((x) => <li key={x.slug}><Link href={`/ratgeber/${x.slug}`}>{x.titel}</Link></li>)}
          </ul></div>
        </section>
      )}

      <JsonLd daten={{
        "@context": "https://schema.org", "@type": "Product", name: m.name, alternateName: [`${hersteller(m)}${m.name}`, m.alt].filter((x, i, l) => l.indexOf(x) === i), category: "Wohnwagen",
        description: `${m.claim}. ${m.text[0]}`,
        brand: { "@type": "Brand", name: x4 ? "Beauer" : m.reihe },
        manufacturer: { "@type": "Organization", name: x4 ? "Beauer" : "Trigano" },
        sku: m.slug,
        image: (x4 ? ["/bilder/x4-ausgefahren.webp", "/bilder/x4-innen.webp", "/bilder/x4-unterwegs.webp"] : artikelbilder(`studio-${m.kurz}-0`)).map((b) => `${SITE_URL}${b}`),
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
