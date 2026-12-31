import Link from "next/link";
import { Brot } from "@/components/Teile";
import { AUTO_SEITEN } from "@/lib/autos";
import { meta, zahl } from "@/lib/site";

export const metadata = meta({
  title: "Wohnwagen für dein E-Auto: alle Modelle",
  description: "Von Audi A6 e-tron bis VW ID. Buzz: Anhängelast, V2L und passende Wohnwagen für die wichtigsten Elektroautos in Deutschland.",
  path: "/wohnwagen-fuer",
});

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Wohnwagen für dein E-Auto", href: "/wohnwagen-fuer" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="kopf"><h1>Welcher Wohnwagen passt zu deinem <span className="fest">E-Auto?</span></h1><p>Such dein Auto heraus. Auf jeder Seite stehen Anhängelast, V2L und die Wohnwagen, die wir dazu empfehlen.</p></div>
        <ul className="linkliste">
          {AUTO_SEITEN.map((a) => {
            const w = a.varianten.map((v) => v.al), min = Math.min(...w), max = Math.max(...w);
            return <li key={a.slug}><Link href={`/wohnwagen-fuer/${a.slug}`}>{a.marke} {a.modell}<span className="zahl">{min === max ? zahl(max) : `${zahl(min)} bis ${zahl(max)}`} kg</span></Link></li>;
          })}
        </ul>
        <p style={{ marginTop: "2rem" }}>Dein Auto fehlt? Im <Link href="/e-auto-check">E-Auto-Check</Link> findest du weitere Modelle.</p>
      </section>
    </>
  );
}
