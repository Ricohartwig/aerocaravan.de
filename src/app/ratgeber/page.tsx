import Link from "next/link";
import { Szene } from "@/components/Szene";
import { Brot, fest } from "@/components/Teile";
import { ARTIKEL, type Artikel } from "@/lib/ratgeber";
import { meta } from "@/lib/site";

export const metadata = meta({
  title: "Ratgeber: E-Auto, Wohnwagen und V2L",
  description: "Reichweite, V2L, Führerschein, Gewicht und Campingplatzstrom: Antworten für alle, die mit E-Auto und Wohnwagen verreisen.",
  path: "/ratgeber",
});
const THEMEN: { thema: Artikel["thema"]; bild: string }[] = [{ thema: "Reichweite", bild: "held" }, { thema: "V2L & Strom", bild: "platz-b" }, { thema: "Kauf & Recht", bild: "studio-442-0" }, { thema: "Camping-Praxis", bild: "platz-a" }];

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Ratgeber", href: "/ratgeber" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="kopf weit"><h1>Ratgeber für <span className="fest">E-Auto</span> und Wohnwagen</h1><p>Kurze Antworten zuerst, danach die Details mit Quellen. Geschrieben von <Link href="/ueber-uns">CarWo</Link>, wir verkaufen Wohnwagen und bauen sie um. Begriffe schlägst du im <Link href="/lexikon">Lexikon</Link> nach.</p></div>
        {THEMEN.map(({ thema, bild }, i) => (
          <section key={thema} className="thema">
            <Szene name={bild} eilig={i === 0} alt="" sizes="(min-width: 60rem) 45vw, 100vw" className={bild.startsWith("studio") ? "frei" : undefined} />
            <div>
              <h2>{thema}</h2>
              <ul>{ARTIKEL.filter((a) => a.thema === thema).map((a) => <li key={a.slug}><h3><Link href={`/ratgeber/${a.slug}`}>{fest(a.titel)}</Link></h3><p className="leise">{a.beschreibung}</p></li>)}</ul>
            </div>
          </section>
        ))}
      </section>
    </>
  );
}
