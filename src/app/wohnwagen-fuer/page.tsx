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
        <div className="kopf weit"><h1>Welcher Wohnwagen passt zu deinem <span className="fest">E-Auto?</span></h1><p>Such dein Auto heraus. Auf jeder Seite stehen Anhängelast, V2L und die Wohnwagen, die wir dazu empfehlen.</p></div>
        <ul className="linkliste">
          {AUTO_SEITEN.map((a) => {
            const w = a.varianten.map((v) => v.al), min = Math.min(...w), max = Math.max(...w);
            return <li key={a.slug}><Link href={`/wohnwagen-fuer/${a.slug}`}>{a.marke} {a.modell}<span className="zahl">{min === max ? zahl(max) : `${zahl(min)} bis ${zahl(max)}`} kg</span></Link></li>;
          })}
        </ul>
        <p style={{ marginTop: "2rem" }}>Dein Auto fehlt? Im <Link href="/e-auto-check">E-Auto-Check</Link> findest du weitere Modelle.</p>
      </section>
      <section className="abschnitt weiss">
        <div className="innen">
          <div className="kopf"><h2>Drei Werte entscheiden</h2></div>
          <div className="einwaende">
            <div><h3>Anhängelast</h3><p>Sie steht in Feld O.1 im Fahrzeugschein und gilt für gebremste Anhänger. Für sie zählt, was dein Wohnwagen beladen wirklich wiegt. Innerhalb eines Modells gibt es große Unterschiede: Allradversionen dürfen oft deutlich mehr ziehen als das Basismodell.</p></div>
            <div><h3>Gesamtgewicht</h3><p>Für den Führerschein zählt, was in den Papieren steht. Mit Klasse B dürfen Auto und Wohnwagen zusammen 3.500&nbsp;kg haben, mit B96 4.250&nbsp;kg. Bis 750&nbsp;kg Gesamtgewicht des Wohnwagens reicht Klasse B immer. <Link className="textlink" href="/ratgeber/fuehrerschein-b96-elektroauto">Führerschein genau erklärt</Link></p></div>
            <div><h3>Höhe</h3><p>Sie entscheidet mit darüber, wie weit du kommst. Fünf unserer Wohnwagen sind beim Fahren höchstens zwei Meter hoch und stehen deshalb kaum über das Autodach hinaus. <Link className="textlink" href="/ratgeber/reichweite-mit-wohnwagen">So rechnen wir die Reichweite</Link></p></div>
          </div>
        </div>
      </section>
    </>
  );
}
