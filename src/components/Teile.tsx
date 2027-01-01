import { datei } from "@/lib/bildnamen";
import Image from "next/image";
import Link from "next/link";
import { FIRMA, NAV, SITE_URL } from "@/lib/site";
import { AUTO_SEITEN } from "@/lib/autos";
import { BEISPIELE } from "@/lib/beispiele";
import { BESTAND } from "@/lib/bestand";
import { KAUF } from "@/lib/kauf";
import { MODELLE, type Modell } from "@/lib/modelle";
import { LEISTUNGEN } from "@/lib/werkstatt";
import { kg, meter, euro } from "@/lib/site";

/** Verhindert den Umbruch nach „E-“ in Überschriften */
export function fest(t: string) {
  return t.split(/(E-(?:Autos?|Bikes?)(?:-[A-ZÄÖÜ][a-zäöü]+)?)/).map((x, i) => (i % 2 ? <span className="fest" key={i}>{x}</span> : x));
}

export function JsonLd({ daten }: { daten: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(daten).replace(/</g, "\\u003c") }} />;
}

export function Brot({ pfad }: { pfad: { name: string; href: string }[] }) {
  const alle = [{ name: "Start", href: "/" }, ...pfad];
  return (
    <nav className="innen brot" aria-label="Brotkrumen">
      <ol>
        {alle.map((p, i) => <li key={p.href}>{i === alle.length - 1 ? <span aria-current="page">{p.name}</span> : <Link href={p.href}>{p.name}</Link>}</li>)}
      </ol>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: alle.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, item: `${SITE_URL}${p.href === "/" ? "" : p.href}` })) }} />
    </nav>
  );
}

/** offen: Antworten stehen sichtbar da, das hilft Lesern und Textausschnitten in der Suche */
export function Faq({ titel, fragen, offen }: { titel: string; fragen: { f: string; a: string }[]; offen?: boolean }) {
  return (
    <div className="faq">
      <div className="kopf"><h2>{fest(titel)}</h2></div>
      {offen ? <div className="faq-offen">{fragen.map((x) => <div key={x.f}><h3>{fest(x.f)}</h3><p>{x.a}</p></div>)}</div> : fragen.map((x, i) => (
        <details open={i === 0} key={x.f}>
          <summary><h3>{fest(x.f)}</h3></summary>
          <p>{x.a}</p>
        </details>
      ))}
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: fragen.map((x) => ({ "@type": "Question", name: x.f, acceptedAnswer: { "@type": "Answer", text: x.a } })) }} />
    </div>
  );
}

const zeig = (nr: string, s: string) => ({ src: `/szenen/${datei(`studio-${nr}-${s}`)}-720.avif`, srcSet: `/szenen/${datei(`studio-${nr}-${s}`)}-720.avif 720w, /szenen/${datei(`studio-${nr}-${s}`)}-1440.avif 1440w`, sizes: "(min-width: 60rem) 30rem, 90vw", width: 1440, height: 900, loading: "lazy" as const, decoding: "async" as const });

export function ModellKarte({ m }: { m: Modell }) {
  const x4 = m.reihe === "Beauer";
  return (
    <article className="modell">
      <div className={`modell-bild${x4 ? " foto" : ""}`}>
        {x4 ? <Image src="/bilder/x4-ausgefahren.webp" width={1536} height={931} sizes="(min-width: 60rem) 30rem, 90vw" alt="Beauer X4 ausgefahren auf einer Wiese am Wasser" /> : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...zeig(m.kurz, "0")} alt={`${m.name}, ${meter(m.hoehe)} hoch, 3D-Ansicht`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...zeig(m.kurz, "n")} alt="" className="abends" />
          </>
        )}
      </div>
      <h3><Link href={`/wohnwagen/${m.slug}`}>{m.name}</Link></h3>
      <p>{m.claim}</p>
      <dl className="eckdaten zahl">
        <dt>Höhe beim Fahren</dt><dd>{meter(m.hoehe)}</dd>
        <dt>Fahrbereit</dt><dd>{kg(m.fahrbereit)}</dd>
        <dt>Gesamtgewicht</dt><dd>{m.zggMax > m.zgg ? `${kg(m.zgg)} oder ${kg(m.zggMax)}` : kg(m.zgg)}</dd>
        <dt>Schlafplätze</dt><dd>{m.schlaf}</dd>
      </dl>
      <p className="preis zahl">ab {euro(m.preis)}</p>
    </article>
  );
}

/** Kurzfassung für den Vorführraum im Browser */
export const fuerBuehne = (m: Modell) => ({ slug: m.slug, name: m.name, kurz: m.kurz, claim: m.claim, hoehe: meter(m.hoehe), stehhoehe: meter(m.innenhoehe ?? 0), laenge: meter(m.laenge), gewicht: kg(m.fahrbereit), schlaf: m.schlaf, preis: euro(m.preis) });

export function Fuss() {
  return (
    <footer className="fuss dunkel">
      <div className="innen">
        <div className="spalten">
          <div className="stapel">
            <Image src="/carwo-logo-weiss.png" width={120} height={31} alt="CarWo" />
            <address style={{ fontStyle: "normal" }}>
              {FIRMA.strasse}<br />{FIRMA.plz} {FIRMA.ort}<br />
              <a href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a><br />
              <a href={`mailto:${FIRMA.mail}`}>{FIRMA.mail}</a>
            </address>
            <p>Mo bis Fr 9 bis 18 Uhr<br />Sa 9 bis 13 Uhr<br />Termine nach Vereinbarung</p>
          </div>
          <nav aria-label="Wohnwagen"><h2>Wohnwagen</h2><ul>{MODELLE.map((m) => <li key={m.slug}><Link href={`/wohnwagen/${m.slug}`}>{m.name}</Link></li>)}{BESTAND.length > 0 && <li><Link href="/wohnwagen-sofort-verfuegbar">Sofort verfügbar</Link></li>}<li><Link href="/wohnwagen-motorradschiene">Mit Motorradschiene</Link></li>{KAUF.map((k) => <li key={k.slug}><Link href={`/wohnwagen-kaufen/${k.slug}`}>{k.name}</Link></li>)}</ul></nav>
          <nav aria-label="E-Autos"><h2>Wohnwagen für dein E-Auto</h2><ul>{AUTO_SEITEN.slice(0, 7).map((a) => <li key={a.slug}><Link href={`/wohnwagen-fuer/${a.slug}`}>{a.marke} {a.modell}</Link></li>)}<li><Link href="/wohnwagen-fuer">Alle E-Autos</Link></li></ul></nav>
          <nav aria-label="Umbau"><h2>Umbau und Werkstatt</h2><ul>{LEISTUNGEN.map((l) => <li key={l.slug}><Link href={`/umbau/${l.slug}`}>{l.name}</Link></li>)}{BEISPIELE.length > 0 && <li><Link href="/umbau-beispiele">Umbau-Beispiele</Link></li>}<li><Link href="/werkstatt-dresden">Werkstatt Dresden</Link></li></ul></nav>
          <nav aria-label="Mehr"><h2>Planen und wissen</h2><ul>{[...NAV, { href: "/v2l", label: "V2L und Akku-Simulator" }, { href: "/wohnwagen-vergleich", label: "Modellvergleich" }, { href: "/garagen-check", label: "Garagen-Check" }, { href: "/e-auto-anhaengelast", label: "Anhängelast-Tabelle" }, { href: "/lexikon", label: "Lexikon" }, { href: "/ueber-uns", label: "Über CarWo" }, { href: "/kontakt", label: "Kontakt" }].map((x) => <li key={x.href}><Link href={x.href}>{x.label}</Link></li>)}</ul></nav>
        </div>
        <div className="ende">
          <span>© 2027 CarWo Dresden</span>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <span>CarWo verkauft die hier gezeigten Wohnwagen.</span>
        </div>
      </div>
    </footer>
  );
}
