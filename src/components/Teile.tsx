import Image from "next/image";
import Link from "next/link";
import { FIRMA, NAV, SITE_URL } from "@/lib/site";
import { AUTO_SEITEN } from "@/lib/autos";
import { MODELLE, type Modell } from "@/lib/modelle";
import { kg, meter, euro } from "@/lib/site";
import { Flach, X4Fahrt } from "./Zeichnung";

/** Verhindert den Umbruch nach „E-“ in Überschriften */
export function fest(t: string) {
  return t.split(/(E-Autos?)/).map((x, i) => (i % 2 ? <span className="fest" key={i}>{x}</span> : x));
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

export function Faq({ titel, fragen }: { titel: string; fragen: { f: string; a: string }[] }) {
  return (
    <div className="faq">
      <div className="kopf"><h2>{fest(titel)}</h2></div>
      {fragen.map((x) => (
        <details key={x.f}>
          <summary><h3>{fest(x.f)}</h3></summary>
          <p>{x.a}</p>
        </details>
      ))}
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: fragen.map((x) => ({ "@type": "Question", name: x.f, acceptedAnswer: { "@type": "Answer", text: x.a } })) }} />
    </div>
  );
}

export function ModellBild({ m, offen, titel }: { m: Modell; offen?: boolean; titel?: string }) {
  const L = m.laenge * 100;
  return (
    <svg viewBox="0 -300 660 330" role="img" aria-label={titel ?? `Maßstäbliche Zeichnung ${m.name}, ${meter(m.hoehe)} hoch`}>
      <path d="M0 0 H660" stroke="#8fa2b5" strokeWidth="4" />
      <path d="M0-200 H660" stroke="#10233d" strokeWidth="2.5" strokeDasharray="12 9" />
      <text x="646" y="-210" textAnchor="end" fill="#10233d" style={{ fontFamily: "var(--schrift-schild)", fontWeight: 780, fontSize: 27 }}>2 m</text>
      {m.reihe === "Beauer" ? <X4Fahrt x={(660 - L) / 2} /> : <Flach x={(660 - L) / 2} aufbau={m.aufbau} laenge={m.laenge} hoehe={m.hoehe} offen={offen} licht={offen} tuer={m.slug !== "mini-freestyle-270"} />}
    </svg>
  );
}

export function ModellKarte({ m }: { m: Modell }) {
  return (
    <article className="modell">
      <ModellBild m={m} />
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
          <nav aria-label="Wohnwagen"><h2>Wohnwagen</h2><ul>{MODELLE.map((m) => <li key={m.slug}><Link href={`/wohnwagen/${m.slug}`}>{m.name}</Link></li>)}</ul></nav>
          <nav aria-label="E-Autos"><h2>Wohnwagen für dein E-Auto</h2><ul>{AUTO_SEITEN.slice(0, 8).map((a) => <li key={a.slug}><Link href={`/wohnwagen-fuer/${a.slug}`}>{a.marke} {a.modell}</Link></li>)}<li><Link href="/wohnwagen-fuer">Alle E-Autos</Link></li></ul></nav>
          <nav aria-label="Mehr"><h2>Planen und wissen</h2><ul>{[...NAV, { href: "/v2l", label: "V2L und Akku-Simulator" }, { href: "/kontakt", label: "Kontakt" }].map((x) => <li key={x.href}><Link href={x.href}>{x.label}</Link></li>)}</ul></nav>
        </div>
        <div className="ende">
          <span>© 2026 CarWo Dresden</span>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <span>CarWo verkauft die hier gezeigten Wohnwagen.</span>
        </div>
      </div>
    </footer>
  );
}
