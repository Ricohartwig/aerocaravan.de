import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Brot, JsonLd } from "@/components/Teile";
import { BESTAND } from "@/lib/bestand";
import { modell } from "@/lib/modelle";
import { euro, FIRMA, kg, meta, meter, SITE_URL } from "@/lib/site";

export const metadata = meta({ title: "Mini Freestyle sofort verfügbar in Dresden", description: "Diese Wohnwagen stehen bei CarWo in Dresden bereit: mit echten Fotos, Ausstattung, Preis und Abholtermin.", path: "/wohnwagen-sofort-verfuegbar", bild: "studio-290-0" });

export default function Seite() {
  if (!BESTAND.length) notFound();
  return (
    <>
      <Brot pfad={[{ name: "Wohnwagen", href: "/wohnwagen" }, { name: "Sofort verfügbar", href: "/wohnwagen-sofort-verfuegbar" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="kopf weit"><h1>Sofort verfügbare Wohnwagen in Dresden</h1><p>Diese Fahrzeuge stehen bei uns am Galgenberg. Ruf kurz an, bevor du losfährst: <a href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a>.</p></div>
        <div className="modelle">
          {BESTAND.map((f) => { const m = modell(f.modell); return (
            <article className="modell" key={f.id} id={f.id}>
              {f.fotos[0] && <Image src={f.fotos[0]} width={1200} height={800} sizes="(min-width: 60rem) 30rem, 90vw" alt={`${m?.name ?? "Wohnwagen"}, ${f.zustand}, Baujahr ${f.baujahr}, Foto vom Fahrzeug`} />}
              <h2>{m?.name}</h2>
              <p>{f.zustand === "neu" ? "Neufahrzeug" : "Gebraucht"}, Baujahr {f.baujahr}, Lieferung: {f.lieferung}.{f.text ? ` ${f.text}` : ""}</p>
              {m && <p className="leise">{meter(m.hoehe)} hoch, {kg(m.fahrbereit)} fahrbereit ab Werk</p>}
              <ul className="punkte">{f.extras.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="grosspreis zahl">{euro(f.preis)}</p>
              <Link className="knopf" href={`/kontakt?thema=kauf&modell=${f.modell}&notiz=${encodeURIComponent(`Ich interessiere mich für euer Fahrzeug ${f.id}.`)}`}>Dieses Fahrzeug anfragen</Link>
            </article>); })}
        </div>
      </section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: BESTAND.map((f, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Product", name: modell(f.modell)?.name, sku: f.id, image: f.fotos.map((b) => `${SITE_URL}${b}`), offers: { "@type": "Offer", price: f.preis, priceCurrency: "EUR", availability: "https://schema.org/InStoreOnly", itemCondition: `https://schema.org/${f.zustand === "neu" ? "New" : "Used"}Condition`, url: `${SITE_URL}/wohnwagen-sofort-verfuegbar#${f.id}`, seller: { "@id": `${SITE_URL}/#carwo` } } } })) }} />
    </>
  );
}
