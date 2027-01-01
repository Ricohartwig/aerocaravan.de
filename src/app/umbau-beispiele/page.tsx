import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Brot } from "@/components/Teile";
import { BEISPIELE } from "@/lib/beispiele";
import { meta } from "@/lib/site";

export const metadata = meta({ title: "Wohnwagen-Umbauten: Beispiele mit Fotos", description: "Umgebaute Wohnwagen aus der CarWo-Werkstatt in Dresden: vorher und nachher, mit Gewicht, Technik und Messwerten.", path: "/umbau-beispiele", bild: "technik" });

export default function Seite() {
  if (!BEISPIELE.length) notFound();
  return (
    <>
      <Brot pfad={[{ name: "V2L-Umbau", href: "/umbau" }, { name: "Beispiele", href: "/umbau-beispiele" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="kopf weit"><h1>Umbauten aus unserer Werkstatt</h1><p>Vorher, nachher und was sich am Gewicht geändert hat.</p></div>
        {BEISPIELE.map((b) => (
          <article key={b.id} id={b.id} className="stapel-3" style={{ marginBottom: "var(--s5)" }}>
            <h2>{b.titel}</h2>
            <div className="zwei">
              <figure className="bild"><Image src={b.vorher} width={1200} height={800} sizes="(min-width: 48rem) 50vw, 100vw" alt={`${b.wohnwagen} vor dem Umbau`} /></figure>
              <figure className="bild"><Image src={b.nachher} width={1200} height={800} sizes="(min-width: 48rem) 50vw, 100vw" alt={`${b.wohnwagen} nach dem Umbau mit ${b.paket}`} /></figure>
            </div>
            <p>{b.text}</p>
            <table><tbody>{b.werte.map(([a, w]) => <tr key={a}><th scope="row">{a}</th><td>{w}</td></tr>)}</tbody></table>
          </article>
        ))}
        <div className="knoepfe"><Link className="knopf" href="/kontakt?thema=umbau">Meinen Umbau anfragen</Link></div>
      </section>
    </>
  );
}
