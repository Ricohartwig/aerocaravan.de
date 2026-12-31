"use client";

import Link from "next/link";
import { useDeferredValue, useState } from "react";

export type Zeile = { slug: string; marke: string; auto: string; name: string; al: number; stuetz?: number; v2l: string; strom: boolean; passt: string };
const n = (x: number) => x.toLocaleString("de-DE");
const STUFEN = [0, 750, 1000, 1200, 1350, 1800];

/** Alle Zeilen stehen im HTML, der Filter blendet nur aus */
export function LastTabelle({ zeilen }: { zeilen: Zeile[] }) {
  const [ab, setAb] = useState(0);
  const [v2l, setV2l] = useState(false);
  const [suche, setSuche] = useState("");
  const s = useDeferredValue(suche.trim().toLowerCase());
  const da = zeilen.filter((z) => z.al >= ab && (!v2l || z.strom) && `${z.marke} ${z.auto} ${z.name}`.toLowerCase().includes(s));
  const max = Math.max(...zeilen.map((z) => z.al));
  return (
    <div className="last">
      <div className="last-filter">
        <div className="feld"><label htmlFor="ls">Auto suchen</label><input id="ls" type="search" autoComplete="off" placeholder="Zum Beispiel Enyaq…" value={suche} onChange={(e) => setSuche(e.target.value)} /></div>
        <div className="stapel" style={{ gap: ".4rem" }}>
          <span className="klein" id="lab">Mindestens ziehen</span>
          <div className="wahl" role="group" aria-labelledby="lab">{STUFEN.map((x) => <button key={x} type="button" aria-pressed={ab === x} onClick={() => setAb(x)}>{x ? `${n(x)}\u00a0kg` : "Alle"}</button>)}</div>
        </div>
        <label className="haken"><input type="checkbox" checked={v2l} onChange={(e) => setV2l(e.target.checked)} /> Nur mit Strom für den Wohnwagen (V2L)</label>
      </div>
      <p className="klein leise" aria-live="polite">{da.length} von {zeilen.length} Ausführungen</p>
      <div className="tabelle" tabIndex={0} role="region" aria-label="Anhängelast von E-Autos, seitlich verschiebbar">
        <table className="last-tabelle">
          <caption className="unsichtbar">Gebremste Anhängelast, Stützlast und V2L von E-Autos</caption>
          <thead><tr><th scope="col">Auto</th><th scope="col">Anhängelast gebremst</th><th scope="col">Stützlast</th><th scope="col">V2L</th><th scope="col">Das ziehst du damit</th></tr></thead>
          <tbody>
            {da.map((z) => (
              <tr key={`${z.slug}-${z.name}`}>
                <th scope="row">{z.al ? <Link href={`/wohnwagen-fuer/${z.slug}`}>{z.marke} {z.name.startsWith(z.marke) ? z.name.slice(z.marke.length + 1) : z.name}</Link> : `${z.marke} ${z.name}`}</th>
                <td className="zahl"><span className="last-balken" style={{ "--w": `${(z.al / max) * 100}%` } as React.CSSProperties}>{z.al ? `${n(z.al)} kg` : "keine"}</span></td>
                <td className="zahl">{z.stuetz ? `${z.stuetz} kg` : "Fahrzeugschein"}</td>
                <td>{z.v2l}</td>
                <td>{z.passt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!da.length && <p>Kein Auto passt zu dieser Auswahl. Senk die Anhängelast oder leere die Suche.</p>}
    </div>
  );
}
