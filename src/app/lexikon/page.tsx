import Link from "next/link";
import { Brot, JsonLd } from "@/components/Teile";
import { LEXIKON } from "@/lib/lexikon";
import { meta, SITE_URL } from "@/lib/site";

export const metadata = meta({
  title: "Wohnwagen-Lexikon: V2L, zGG, Stützlast",
  description: `${LEXIKON.length} Begriffe rund um Wohnwagen und E-Auto kurz erklärt: von Anhängelast und Auflastung über B96 und V2L bis Zuladung.`,
  path: "/lexikon",
  bild: "technik",
});
const LISTE = [...LEXIKON].sort((a, b) => a.name.localeCompare(b.name, "de"));

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Lexikon", href: "/lexikon" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="kopf weit"><h1>Wohnwagen-Lexikon für <span className="fest">E-Auto-Fahrer</span></h1><p>Was die Begriffe im Fahrzeugschein, im Katalog und am Stellplatz bedeuten, in zwei bis drei Sätzen.</p></div>
        <nav className="lexikon-sprung" aria-label="Begriffe">{LISTE.map((b) => <a key={b.id} href={`#${b.id}`}>{b.name}</a>)}</nav>
        <dl className="lexikon">
          {LISTE.map((b) => <div key={b.id} id={b.id}><dt>{b.name}</dt><dd><p>{b.text}</p>{b.mehr && <p><Link className="textlink" href={b.mehr.href}>{b.mehr.label}</Link></p>}</dd></div>)}
        </dl>
      </section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "DefinedTermSet", "@id": `${SITE_URL}/lexikon`, name: "Wohnwagen-Lexikon für E-Auto-Fahrer", inLanguage: "de-DE", hasDefinedTerm: LISTE.map((b) => ({ "@type": "DefinedTerm", "@id": `${SITE_URL}/lexikon#${b.id}`, name: b.name, description: b.text, url: `${SITE_URL}/lexikon#${b.id}` })) }} />
    </>
  );
}
