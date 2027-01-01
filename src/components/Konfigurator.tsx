"use client";

import { datei } from "@/lib/bildnamen";
import Link from "next/link";
import { useMemo, useState } from "react";
import { MODELLE } from "@/lib/modelle";
import { EXTRAS, PAKETE } from "@/lib/pakete";
import { gewicht, grenzenF2 } from "@/lib/rechnen";

const n = (x: number) => Math.round(x).toLocaleString("de-DE");

export function Konfigurator({ start = "mini-freestyle-320" }: { start?: string }) {
  const [slug, setSlug] = useState(start);
  const [auflast, setAuflast] = useState(true);
  const [paket, setPaket] = useState("");
  const [extras, setExtras] = useState<string[]>([]);
  const [gepaeck, setGepaeck] = useState(100);

  const m = MODELLE.find((x) => x.slug === slug) ?? MODELLE[0];
  const x4 = m.reihe === "Beauer";
  const pakete = PAKETE.filter((p) => p.passt.includes(m.slug));
  const p = pakete.find((x) => x.slug === paket);
  const moegliche = EXTRAS.filter((e) => e.nur === (x4 ? "x4" : "flach") && (!e.modelle || e.modelle.includes(m.slug)));
  const gewaehlt = moegliche.filter((e) => extras.includes(e.id));
  const kannAuflast = m.zggMax > m.zgg;
  const zgg = kannAuflast && auflast ? m.zggMax : m.zgg;

  const g = useMemo(
    () => gewicht(m.fahrbereit, [p?.kg ?? 0, ...gewaehlt.map((e) => e.kg ?? 0)], gepaeck, zgg),
    [m, p, gewaehlt, gepaeck, zgg],
  );
  const ohneGewicht = gewaehlt.filter((e) => e.kg === undefined);
  const summe = m.preis + gewaehlt.reduce((s, e) => s + (e.preis ?? 0), 0);
  const aufAnfrage = [kannAuflast && auflast ? `Auflastung auf ${n(m.zggMax)} kg` : "", p ? `Umbau ${p.name}` : "", ...gewaehlt.filter((e) => !e.preis).map((e) => e.name)].filter(Boolean);
  const grenze = grenzenF2(zgg);

  const waehle = (s: string) => {
    setSlug(s);
    setPaket("");
    setExtras([]);
  };
  const notiz = `Meine Wunschkonfiguration: ${m.name}, ${n(zgg)} kg zulässiges Gesamtgewicht${p ? `, Umbau ${p.name}` : ""}${gewaehlt.length ? `, Extras: ${gewaehlt.map((e) => e.name).join(", ")}` : ""}. Berechnetes Reisegewicht: ${n(g.gesamt)} kg.`;

  return (
    <div className="zwei breit-links">
      <form className="stapel-3" onSubmit={(e) => e.preventDefault()} style={{ gap: "var(--s4)" }}>
        <fieldset>
          <legend>Modell</legend>
          {MODELLE.map((x) => (
            <label className="option" key={x.slug}>
              <input type="radio" name="modell" checked={slug === x.slug} onChange={() => waehle(x.slug)} />
              <strong>{x.name}</strong><span className="wert zahl">ab {n(x.preis)}&nbsp;€</span>
              <small>{x.claim}</small>
            </label>
          ))}
        </fieldset>
        {kannAuflast && (
          <fieldset>
            <legend>Gesamtgewicht</legend>
            {[true, false].map((a) => (
              <label className="option" key={String(a)}>
                <input type="radio" name="auflast" checked={auflast === a} onChange={() => setAuflast(a)} />
                <strong>{n(a ? m.zggMax : m.zgg)} kg</strong><span className="wert">{a ? "auf Anfrage" : "Serie"}</span>
                <small>{a ? `Auflastung ab Werk, ${n(m.zggMax - m.fahrbereit)} kg Zuladung.` : `${n(m.zgg - m.fahrbereit)} kg Zuladung.${m.zgg <= 750 ? " Klasse B reicht hinter jedem Auto." : ""}`}</small>
              </label>
            ))}
          </fieldset>
        )}
        <fieldset>
          <legend>Umbau für Autostrom</legend>
          <label className="option"><input type="radio" name="paket" checked={paket === ""} onChange={() => setPaket("")} /><strong>Ohne Umbau</strong><span className="wert">Serie</span></label>
          {pakete.map((x) => (
            <label className="option" key={x.slug}>
              <input type="radio" name="paket" checked={paket === x.slug} onChange={() => setPaket(x.slug)} />
              <strong>{x.name}</strong><span className="wert zahl">{x.kg > 0 ? "+" : "−"}{Math.abs(x.kg)} kg</span>
              <small>{x.kurz}. Preis auf Anfrage.</small>
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Extras</legend>
          {moegliche.map((e) => (
            <label className="option" key={e.id}>
              <input type="checkbox" checked={extras.includes(e.id)} onChange={(ev) => setExtras((a) => (ev.target.checked ? [...a, e.id] : a.filter((i) => i !== e.id)))} />
              <strong>{e.name}</strong>
              <span className="wert zahl">{e.preis ? `${n(e.preis)} €` : "auf Anfrage"}{e.kg ? `, ${e.kg} kg` : ""}</span>
            </label>
          ))}
        </fieldset>
        <div className="feld">
          <div className="regler-zeile"><label className="beschriftung" htmlFor="k-gep">Gepäck, Wasser, Räder und Vorräte</label><output htmlFor="k-gep">{gepaeck} kg</output></div>
          <input id="k-gep" type="range" min={0} max={400} step={10} value={gepaeck} onChange={(e) => setGepaeck(+e.target.value)} />
        </div>
      </form>

      <aside className="werkzeug klebt stapel-3" aria-label="Deine Zusammenstellung">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className="modell-bild konfig-bild"><img key={m.slug} src={x4 ? "/bilder/x4-ausgefahren.webp" : `/szenen/${datei(`studio-${m.kurz}-${p ? "n" : "0"}`)}-720.avif`} className={p && !x4 ? "nachts" : undefined} width={720} height={450} alt="" /></div>
        <h2 style={{ fontSize: "2.75rem" }}>{m.name}</h2>
        <div className="stapel zahl" style={{ gap: "0.5rem" }}>
          <div className="regler-zeile"><span>Reisegewicht</span><strong>{n(g.gesamt)} von {n(zgg)} kg</strong></div>
          <div className={`waage${g.frei < 0 ? " voll" : ""}`} aria-hidden="true"><i style={{ width: `${Math.min(100, g.anteil * 100)}%` }} /></div>
          <p aria-live="polite" className={g.frei < 0 ? "fehler" : "klein"}>
            {g.frei < 0
              ? `${n(-g.frei)} kg zu schwer.${kannAuflast && !auflast ? ` Mit ${n(m.zggMax)} kg Auflastung passt es.` : " Nimm Gepäck ins Auto oder lass ein Extra weg."}`
              : `Noch ${n(g.frei)} kg frei.`}
          </p>
          {ohneGewicht.length > 0 && <p className="hinweis">Ohne Gewicht gerechnet: {ohneGewicht.map((e) => e.name).join(", ")}. Dafür liegt uns kein Herstellerwert vor.</p>}
        </div>
        <dl className="eckdaten zahl">
          <dt>Nötige Anhängelast</dt><dd>{g.frei > 0 ? `${n(g.gesamt)} kg, voll beladen ${n(zgg)} kg` : `${n(zgg)} kg`}</dd>
          <dt>Führerschein</dt><dd>{grenze ? `B bis F.2 = ${n(grenze.b)} kg, B96 bis ${n(grenze.b96)} kg` : "Klasse B"}</dd>
        </dl>
        <div>
          <p className="zahl" style={{ fontFamily: "var(--schrift-schild)", fontWeight: 780, fontSize: "2.5rem", lineHeight: 1.1 }}>ab {n(summe)}&nbsp;€</p>
          <p className="hinweis">Inklusive Mehrwertsteuer.{aufAnfrage.length ? ` Dazu auf Anfrage: ${aufAnfrage.join(", ")}.` : ""} Unverbindlich, kein Kaufangebot.</p>
        </div>
        <Link className="knopf" href={`/kontakt?thema=kauf&modell=${m.slug}&notiz=${encodeURIComponent(notiz)}`}>Angebot für diese Kombination holen</Link>
      </aside>
    </div>
  );
}
