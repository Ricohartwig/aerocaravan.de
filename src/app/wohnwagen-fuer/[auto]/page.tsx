import Link from "next/link";
import { notFound } from "next/navigation";
import { EAutoCheck } from "@/components/EAutoCheck";
import { Buehne } from "@/components/Buehne";
import { Brot, Faq, fuerBuehne } from "@/components/Teile";
import { AUTO_SEITEN, autoSeite, hoechstlast, umfeld, V2L_KURZ } from "@/lib/autos";
import { modell, MODELLE } from "@/lib/modelle";
import { ladung } from "@/lib/rechnen";
import { kg, meta, zahl } from "@/lib/site";

type P = { params: Promise<{ auto: string }> };
/** Abweichend vom Rechenweg, passend zum eigenen Tipp auf der Seite */
const VORSCHLAG: Record<string, string> = { "tesla-model-3": "mini-freestyle-270", "kia-ev3": "mini-freestyle-270", "bmw-ix3": "silver-442", "audi-a6-e-tron": "silver-380" };
export const dynamicParams = false;
export const generateStaticParams = () => AUTO_SEITEN.map((a) => ({ auto: a.slug }));
export async function generateMetadata({ params }: P) {
  const a = autoSeite((await params).auto);
  if (!a) return {};
  const max = Math.max(...a.varianten.map((v) => v.al));
  const name = `${a.marke} ${a.modell}`, lasten = a.varianten.map((v) => v.al), min = Math.min(...lasten);
  const spanne = min === max ? `${zahl(max)} kg` : `je nach Ausführung ${zahl(min)} bis ${zahl(max)} kg`;
  return {
    ...meta({ title: `Wohnwagen für ${name}${name.length < 19 ? `: bis ${zahl(max)} kg` : ""}`, description: `${name} mit Wohnwagen: ${spanne} gebremst. Welche Modelle passen, wie viel Gepäck hineindarf und wie weit du kommst.`, path: `/wohnwagen-fuer/${a.slug}` }),
    ...(a.index ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function Seite({ params }: P) {
  const a = autoSeite((await params).auto);
  if (!a) notFound();
  const name = `${a.marke} ${a.modell}`;
  const max = Math.max(...a.varianten.map((v) => v.al));
  const besteVariante = a.varianten.findIndex((v) => v.al === max);
  const { platz, von, aehnlich } = umfeld(a.slug);
  const frei270 = ladung(max, MODELLE[0]), frei320 = ladung(max, MODELLE[2]);
  const stuetz = a.stuetzlast ? Math.round(a.stuetzlast / 0.07 / 10) * 10 : 0;
  // Vorführung: das Modell aus dem Tipp, bei knapper Anhängelast der leichteste
  const tipp = modell(VORSCHLAG[a.slug]) ?? modell(max >= 1200 ? "mini-freestyle-320" : max >= 1000 ? "mini-freestyle-290" : "mini-freestyle-270") ?? MODELLE[0];
  const fragen = [
    a.seite.frage,
    { f: `Welche Anhängelast hat der ${name}?`, a: `${a.varianten.map((v) => `${v.name}: ${zahl(v.al)} kg`).join(", ")}, jeweils gebremst.${a.stuetzlast ? ` Die Stützlast liegt bei ${a.stuetzlast} kg.` : ""} Verbindlich ist Feld O.1 im Fahrzeugschein.` },
    { f: `Hat der ${name} V2L?`, a: a.v2lText },
  ].filter((x, i, l) => l.findIndex((y) => y.f === x.f) === i);
  return (
    <>
      <Brot pfad={[{ name: "Wohnwagen für dein E-Auto", href: "/wohnwagen-fuer" }, { name, href: `/wohnwagen-fuer/${a.slug}` }]} />
      <section className="innen" style={{ paddingBottom: "var(--s5)" }}>
        <h1 className="mit-luft">Wohnwagen für den {name}</h1>
        <div className="zwei">
          <div className="stapel-3">
            {a.seite.intro.map((t) => <p key={t}>{t}</p>)}
            <p className="kurz">{a.seite.tipp}</p>
          </div>
          <div className="stapel">
            <h2 style={{ fontSize: "2rem" }}>Was dein Auto darf</h2>
            <table><tbody>
              {a.varianten.map((v) => <tr key={v.name}><th scope="row">{v.name}</th><td>{zahl(v.al)} kg gebremst</td></tr>)}
              {a.stuetzlast && <tr><th scope="row">Stützlast</th><td>{a.stuetzlast} kg</td></tr>}
              <tr><th scope="row">V2L</th><td>{V2L_KURZ[a.v2l]}</td></tr>
            </tbody></table>
            <p className="hinweis">Aktuelle Modelle, Stand Oktober 2026. Gebrauchte Autos dürfen oft weniger ziehen, schau in Feld O.1 im Fahrzeugschein.</p>
          </div>
        </div>
      </section>
      <section className="schau" aria-labelledby="tipp">
        <div className="innen"><div className="kopf weit" style={{ marginBottom: 0 }}><h2 id="tipp">{tipp.name}: unser Vorschlag für den {a.modell}</h2><p>{tipp.fuerWen}. Öffne das Hubdach oder schalte das Licht ein.</p></div></div>
        <Buehne modelle={[fuerBuehne(tipp)]} einzeln />
        <div className="innen"><p className="nach-schau"><Link className="textlink" href={`/wohnwagen/${tipp.slug}`}>{tipp.name} ansehen</Link><Link className="textlink" href="/wohnwagen-vergleich">Mit anderen Modellen vergleichen</Link></p></div>
      </section>
      <section className="abschnitt dunst">
        <div className="innen"><div className="kopf weit"><h2>Reichweite und Führerschein mit dem {a.modell}</h2><p>Stell Akku, Verbrauch und Tempo auf deine Werte.</p></div><EAutoCheck startAuto={a.slug} startVariante={besteVariante} fest /></div>
      </section>
      <section className="abschnitt">
        <div className="innen stapel-3">
          <div className="kopf weit"><h2>So viel darfst du beim {a.modell} einladen</h2><p>Gepäck, Wasser und Zubehör in Kilogramm, mit Auflastung ab Werk. Es zählt der kleinere Wert aus Anhängelast und zulässigem Gewicht.</p></div>
          <div className="tabelle" tabIndex={0} role="region" aria-label={`Zuladung je Wohnwagen hinter dem ${name}`}>
            <table>
              <thead><tr><th scope="col">Wohnwagen</th>{a.varianten.map((v) => <th scope="col" key={v.name}>{v.name}</th>)}</tr></thead>
              <tbody>{MODELLE.map((m) => <tr key={m.slug}><th scope="row"><Link href={`/wohnwagen/${m.slug}`}>{m.name}</Link></th>{a.varianten.map((v) => { const f = ladung(v.al, m); return <td key={v.name}>{f < 0 ? "zu schwer" : f < 100 ? `${zahl(f)} kg, knapp` : `${zahl(f)} kg`}</td>; })}</tr>)}</tbody>
            </table>
          </div>
          <ul className="punkte">
            {frei320 > 0 && <li>Im Mini Freestyle 320 bleiben hinter dem stärksten {a.modell} {kg(frei320)} für Gepäck und Umbau.</li>}
            <li>{frei270 >= 300 ? <>Mit <Link href="/wohnwagen-motorradschiene">Motorradschiene</Link> nimmt der Mini Freestyle 270 auch ein 250 kg schweres Motorrad mit. Danach sind noch {kg(frei270 - 250)} frei, abzüglich der Schiene.</> : <>Für ein schweres Motorrad im Wohnwagen reicht die Anhängelast nicht. Zwei Fahrräder gehen im Mini Freestyle 270 problemlos, dort bleiben {kg(Math.max(0, frei270))} frei.</>}</li>
            {a.stuetzlast && <li>Die erlaubte Stützlast von {a.stuetzlast} kg passt nach der Faustregel (7 % vom Wohnwagengewicht) bis rund {zahl(stuetz)} kg. {stuetz < 1300 ? "Darüber belädst du etwas weiter hinten und misst nach." : "Das reicht für alle unsere flachen Wohnwagen."}</li>}
            <li>Mit {kg(max)} liegt der {name} in <Link href="/e-auto-anhaengelast">unserer Anhängelast-Tabelle</Link> auf Platz {platz} von {von}.</li>
          </ul>
        </div>
      </section>
      <section className="abschnitt dunst"><div className="innen stapel-3"><h2>E-Autos mit ähnlicher Anhängelast</h2><ul className="linkliste">{aehnlich.map((x) => <li key={x.slug}><Link href={`/wohnwagen-fuer/${x.slug}`}>{x.marke} {x.modell}<span className="zahl">{kg(hoechstlast(x))}</span></Link></li>)}</ul></div></section>
      <section className="abschnitt weiss">
        <div className="innen zwei">
          <Faq titel={`Fragen zum ${a.modell} mit Wohnwagen`} fragen={fragen} />
          <div className="aufruf"><h3>Unsicher bei deiner Ausführung?</h3><p>Schick uns Feld O.1 und F.2 aus dem Fahrzeugschein. Wir sagen dir, welcher Wohnwagen passt.</p><Link className="knopf" href={`/kontakt?thema=gespann&auto=${encodeURIComponent(name)}`}>Gespann prüfen lassen</Link></div>
        </div>
      </section>
    </>
  );
}
