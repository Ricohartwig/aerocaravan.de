import Link from "next/link";
import { Buehne } from "@/components/Buehne";
import { ModellReihe } from "@/components/ModellReihe";
import { Brot, fest, fuerBuehne, ModellKarte } from "@/components/Teile";
import { KAUF } from "@/lib/kauf";
import { FLACH, MODELLE } from "@/lib/modelle";
import { euro, kg, meta, meter, zahl } from "@/lib/site";

export const metadata = meta({
  title: "Flache Wohnwagen für E-Autos im Vergleich",
  description: "Mini Freestyle 270, 290, 320, Silver 380, 442 und Beauer X4: Höhe, Gewicht, Zuladung, Schlafplätze und Preis im direkten Vergleich.",
  path: "/wohnwagen",
  bild: "studio-290-0",
});

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Wohnwagen", href: "/wohnwagen" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s4)" }}>
        <div className="kopf weit">
          <h1>{fest("Flache Wohnwagen für E-Autos im Vergleich")}</h1>
          <p>Fünf unserer sechs Wohnwagen sind beim Fahren höchstens zwei Meter hoch. Der Beauer X4 ist höher, dafür wächst er am Platz auf 4,60&nbsp;m Breite.</p>
        </div>
        <ModellReihe />
        <p className="hinweis">Alle fünf mit derselben Kamera aufgenommen und deshalb im gleichen Maßstab. 3D-Ansichten nach Herstellermaßen, Details können abweichen.</p>
      </section>
      <section className="schau" aria-labelledby="schau"><h2 id="schau" className="unsichtbar">Hubdach öffnen und Licht einschalten</h2><Buehne modelle={FLACH.map(fuerBuehne)} start="mini-freestyle-290" /><div className="innen"><p className="nach-schau"><Link className="textlink" href="/wohnwagen-vergleich">Zwei Modelle direkt vergleichen</Link><Link className="textlink" href="/garagen-check">Passt er in meine Garage?</Link></p></div></section>
      <section className="abschnitt weiss">
        <div className="innen"><div className="kopf"><h2>Die Modelle im Einzelnen</h2></div><div className="modelle">{MODELLE.map((m) => <ModellKarte key={m.slug} m={m} />)}</div></div>
      </section>
      <section className="abschnitt dunst">
        <div className="innen stapel-3"><h2>Was ist dir wichtig?</h2><ul className="linkliste"><li><Link href="/wohnwagen-motorradschiene">Wohnwagen mit Motorradschiene bis 250 kg</Link></li>{KAUF.map((k) => <li key={k.slug}><Link href={`/wohnwagen-kaufen/${k.slug}`}>{k.h1.replace(" kaufen", "")}</Link></li>)}</ul></div>
      </section>
      <section className="abschnitt">
        <div className="innen stapel-3">
          <h2>Alle Daten auf einen Blick</h2>
          <div className="tabelle" tabIndex={0} role="region" aria-label="Vergleichstabelle, seitlich verschiebbar">
            <table>
              <caption className="unsichtbar">Technische Daten der sechs Wohnwagen, Modelljahr 2027</caption>
              <thead><tr><th scope="col">Modell</th><th scope="col">Fahrhöhe</th><th scope="col">Länge gesamt</th><th scope="col">Fahrbereit</th><th scope="col">Gesamtgewicht</th><th scope="col">Zuladung</th><th scope="col">Schlafplätze</th><th scope="col">Preis ab</th></tr></thead>
              <tbody>
                {MODELLE.map((m) => (
                  <tr key={m.slug}>
                    <th scope="row"><Link href={`/wohnwagen/${m.slug}`}>{m.name}</Link></th>
                    <td>{meter(m.hoehe)}</td><td>{meter(m.laenge)}</td><td>{kg(m.fahrbereit)}</td>
                    <td>{m.zggMax > m.zgg ? `${kg(m.zgg)} / ${kg(m.zggMax)}` : kg(m.zgg)}</td>
                    <td>{m.zggMax > m.zgg ? `${zahl(m.zgg - m.fahrbereit)} / ${kg(m.zggMax - m.fahrbereit)}` : kg(m.zgg - m.fahrbereit)}</td>
                    <td>{m.schlaf}</td><td>{euro(m.preis)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="hinweis">Quelle: Herstellerkataloge Modelljahr 2027. Gewichte haben eine Toleranz von 5&nbsp;%. Zweiter Wert jeweils mit Auflastung ab Werk. Preise inklusive Mehrwertsteuer in Serienausstattung.</p>
          <div className="knoepfe"><Link className="knopf" href="/e-auto-check">Passt mein E-Auto?</Link><Link className="knopf knopf-2" href="/konfigurator">Zuladung planen</Link></div>
        </div>
      </section>
    </>
  );
}
