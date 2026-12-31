import Link from "next/link";
import { notFound } from "next/navigation";
import { EAutoCheck } from "@/components/EAutoCheck";
import { Buehne } from "@/components/Buehne";
import { Brot, Faq, fuerBuehne, ModellKarte } from "@/components/Teile";
import { AUTO_SEITEN, autoSeite, V2L_KURZ } from "@/lib/autos";
import { modell, MODELLE } from "@/lib/modelle";
import { passtAnhaengelast } from "@/lib/rechnen";
import { meta, zahl } from "@/lib/site";

type P = { params: Promise<{ auto: string }> };
/** Abweichend vom Rechenweg, passend zum eigenen Tipp auf der Seite */
const VORSCHLAG: Record<string, string> = { "tesla-model-3": "mini-freestyle-270", "kia-ev3": "mini-freestyle-270", "bmw-ix3": "silver-442", "audi-a6-e-tron": "silver-380" };
export const dynamicParams = false;
export const generateStaticParams = () => AUTO_SEITEN.map((a) => ({ auto: a.slug }));
export async function generateMetadata({ params }: P) {
  const a = autoSeite((await params).auto);
  if (!a) return {};
  const max = Math.max(...a.varianten.map((v) => v.al));
  return meta({ title: `Wohnwagen für ${a.marke} ${a.modell}`, description: `${a.marke} ${a.modell} mit Wohnwagen: bis ${zahl(max)} kg Anhängelast, V2L, Reichweite und Führerschein. Diese flachen Wohnwagen passen.`, path: `/wohnwagen-fuer/${a.slug}` });
}

export default async function Seite({ params }: P) {
  const a = autoSeite((await params).auto);
  if (!a) notFound();
  const name = `${a.marke} ${a.modell}`;
  const max = Math.max(...a.varianten.map((v) => v.al));
  const besteVariante = a.varianten.findIndex((v) => v.al === max);
  const passend = MODELLE.filter((m) => passtAnhaengelast(max, m.zgg, m.fahrbereit) !== "nein");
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
      <section className="abschnitt"><div className="innen"><div className="kopf"><h2>Diese Wohnwagen darf er ziehen</h2><p>Gerechnet mit der stärksten Ausführung, {zahl(max)} kg Anhängelast.</p></div><div className="modelle">{passend.map((m) => <ModellKarte key={m.slug} m={m} />)}</div></div></section>
      <section className="abschnitt weiss">
        <div className="innen zwei">
          <Faq titel={`Fragen zum ${a.modell} mit Wohnwagen`} fragen={fragen} />
          <div className="aufruf"><h3>Unsicher bei deiner Ausführung?</h3><p>Schick uns Feld O.1 und F.2 aus dem Fahrzeugschein. Wir sagen dir, welcher Wohnwagen passt.</p><Link className="knopf" href={`/kontakt?thema=gespann&auto=${encodeURIComponent(name)}`}>Gespann prüfen lassen</Link></div>
        </div>
      </section>
    </>
  );
}
