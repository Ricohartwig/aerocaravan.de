import Link from "next/link";
import { Brot } from "@/components/Teile";
import { ARTIKEL, type Artikel } from "@/lib/ratgeber";
import { meta } from "@/lib/site";

export const metadata = meta({
  title: "Ratgeber: E-Auto, Wohnwagen und V2L",
  description: "Reichweite, V2L, Führerschein, Gewicht und Campingplatzstrom: Antworten für alle, die mit E-Auto und Wohnwagen verreisen.",
  path: "/ratgeber",
});
const THEMEN: Artikel["thema"][] = ["Reichweite", "V2L & Strom", "Kauf & Recht", "Camping-Praxis"];

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Ratgeber", href: "/ratgeber" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="kopf"><h1>Ratgeber für <span className="fest">E-Auto</span> und Wohnwagen</h1><p>Kurze Antworten zuerst, danach die Details mit Quellen. Geschrieben von CarWo, wir verkaufen Wohnwagen und bauen sie um.</p></div>
        <div className="stapel" style={{ gap: "var(--s5)" }}>
          {THEMEN.map((t) => (
            <section key={t} className="stapel-3">
              <h2>{t}</h2>
              <div className="modelle">{ARTIKEL.filter((a) => a.thema === t).map((a) => <article className="modell" key={a.slug}><h3><Link href={`/ratgeber/${a.slug}`}>{a.titel}</Link></h3><p className="leise">{a.beschreibung}</p></article>)}</div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
