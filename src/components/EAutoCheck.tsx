"use client";

import Link from "next/link";
import { useState } from "react";
import { AUTOS, V2L_KURZ, type Auto } from "@/lib/autos";
import { MODELLE } from "@/lib/modelle";
import { etappe, fuehrerschein, grenzenF2, mehrverbrauch, mehrverbrauchReferenz, passtAnhaengelast } from "@/lib/rechnen";

const n = (x: number) => Math.round(x).toLocaleString("de-DE");
const GEORDNET = [...AUTOS].sort((a, b) => `${a.marke} ${a.modell}`.localeCompare(`${b.marke} ${b.modell}`, "de"));

export function EAutoCheck({ startAuto = "skoda-elroq", startVariante, fest }: { startAuto?: string; startVariante?: number; fest?: boolean }) {
  const start = AUTOS.find((a) => a.slug === startAuto) ?? AUTOS[0];
  const [auto, setAuto] = useState<Auto>(start);
  const [vi, setVi] = useState(startVariante ?? Math.min(1, start.varianten.length - 1));
  const [akku, setAkku] = useState(77);
  const [solo, setSolo] = useState(22);
  const [tempo, setTempo] = useState(90);
  const [f2, setF2] = useState("");

  const v = auto.varianten[vi] ?? auto.varianten[0];
  const zgg = Number(f2);
  const zggOk = zgg >= 1500 && zgg <= 4250;
  const flach = mehrverbrauch({ breite: 2.03, hoehe: 1.98 }, tempo);
  const x4 = mehrverbrauch({ breite: 1.95, hoehe: 2.65 }, tempo);
  const ref = mehrverbrauchReferenz(tempo);
  const km = (m: number) => etappe(akku, solo, m, 0.9);
  const max = km(flach[0]);

  const zeilen = [
    { name: "Mini Freestyle, 1,98 m", von: km(flach[1]), bis: km(flach[0]) },
    { name: "Beauer X4, 2,65 m hoch und 1,95 m schmal", von: km(x4[1]), bis: km(x4[0]) },
    { name: "Üblicher Wohnwagen, 2,59 m", von: km(ref), bis: km(ref), fremd: true },
  ];

  const ergebnis = MODELLE.map((m) => {
    const grund = passtAnhaengelast(v.al, m.zgg, m.fahrbereit);
    const mehr = m.zggMax > m.zgg;
    const voll = mehr ? passtAnhaengelast(v.al, m.zggMax, m.fahrbereit) : grund;
    const nutz = mehr && voll !== "nein" ? m.zggMax : m.zgg;
    const g = grenzenF2(nutz);
    const klasse = nutz <= 750 ? "Klasse B reicht." : zggOk ? `Führerschein bei ${n(nutz)} kg: Klasse ${fuehrerschein(zgg, nutz)}.` : g ? `Führerschein bei ${n(nutz)} kg: B bis F.2 = ${n(g.b)} kg, B96 bis ${n(g.b96)} kg.` : "";
    const gewicht = grund === "bis" ? `Beladen darf er höchstens ${n(v.al)} kg wiegen. ` : mehr && voll === "passt" ? `Auch mit ${n(m.zggMax)} kg Auflastung. ` : mehr && voll === "bis" ? `Aufgelastet darf er beladen höchstens ${n(v.al)} kg wiegen. ` : "";
    return { m, grund, text: grund === "nein" ? `Braucht mindestens ${n(m.zgg)} kg Anhängelast.` : `${gewicht}${klasse}` };
  });
  const gruppen = ergebnis.reduce<{ reihe: string; grund: string; text: string; modelle: typeof MODELLE }[]>((l, e) => {
    const alt = l.find((x) => x.reihe === e.m.reihe && x.grund === e.grund && x.text === e.text);
    if (alt) alt.modelle.push(e.m);
    else l.push({ reihe: e.m.reihe, grund: e.grund, text: e.text, modelle: [e.m] });
    return l;
  }, []);
  const passend = ergebnis.filter((e) => e.grund !== "nein").map((e) => e.m.name);
  const anfrage = `/kontakt?thema=gespann&auto=${encodeURIComponent(`${auto.marke} ${v.name}`)}&notiz=${encodeURIComponent(
    `Mein E-Auto-Check: ${auto.marke} ${v.name}, Anhängelast ${n(v.al)} kg${zggOk ? `, Feld F.2 ${n(zgg)} kg` : ""}. Passend laut Check: ${passend.join(", ") || "noch offen"}.`,
  )}`;

  return (
    <div className="check">
      <div className="check-ein">
        <div className="felder">
          {!fest && (
            <div className="feld">
              <label htmlFor="c-auto">Dein E-Auto</label>
              <select id="c-auto" value={auto.slug} onChange={(e) => { const a = AUTOS.find((x) => x.slug === e.target.value); if (a) { setAuto(a); setF2(""); setVi(Math.min(1, a.varianten.length - 1)); } }}>
                {GEORDNET.map((a) => <option key={a.slug} value={a.slug}>{a.marke} {a.modell}</option>)}
              </select>
            </div>
          )}
          <div className="feld">
            <label htmlFor="c-var">Ausführung</label>
            <select id="c-var" value={vi} onChange={(e) => setVi(+e.target.value)}>
              {auto.varianten.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}
            </select>
          </div>
        </div>
        <dl className="eckdaten zahl">
          <dt>Anhängelast gebremst</dt><dd>{v.al ? `${n(v.al)} kg` : "keine"}</dd>
          <dt>Strom für den Wohnwagen (V2L)</dt><dd>{V2L_KURZ[auto.v2l]}</dd>
        </dl>
        <p className="hinweis">{auto.v2lText} Verbindlich ist Feld O.1 in deinem Fahrzeugschein. Ältere Baujahre dürfen oft weniger ziehen.</p>
        <div className="felder">
          <div className="feld">
            <label htmlFor="c-f2">Feld F.2 im Fahrzeugschein, für den Führerschein</label>
            <input id="c-f2" type="number" inputMode="numeric" min={1500} max={4250} placeholder="Zum Beispiel 2600…" autoComplete="off" value={f2} onChange={(e) => setF2(e.target.value)} aria-describedby="c-f2-h" />
            <small id="c-f2-h">{f2 && !zggOk ? "Bitte die zulässige Gesamtmasse in kg eintragen, also zwischen 1.500 und 4.250." : "Zulässige Gesamtmasse deines Autos in kg."}</small>
          </div>
          <div className="feld">
            <div className="regler-zeile"><label className="beschriftung" htmlFor="c-akku">Nutzbarer Akku</label><output htmlFor="c-akku">{akku} kWh</output></div>
            <input id="c-akku" type="range" min={40} max={120} value={akku} onChange={(e) => setAkku(+e.target.value)} />
          </div>
          <div className="feld">
            <div className="regler-zeile"><label className="beschriftung" htmlFor="c-solo">Verbrauch ohne Wohnwagen</label><output htmlFor="c-solo">{solo} kWh/100 km</output></div>
            <input id="c-solo" type="range" min={14} max={32} value={solo} onChange={(e) => setSolo(+e.target.value)} />
          </div>
          <div className="feld">
            <div className="regler-zeile"><label className="beschriftung" htmlFor="c-tempo">Reisetempo mit Wohnwagen</label><output htmlFor="c-tempo">{tempo} km/h</output></div>
            <input id="c-tempo" type="range" min={80} max={100} step={5} value={tempo} onChange={(e) => setTempo(+e.target.value)} />
          </div>
        </div>
      </div>

      <div className="check-aus dunkel" aria-live="polite">
        <div className="balken zahl">
          <h3>So weit kommst du von 100 auf 10&nbsp;% Akku</h3>
          {zeilen.map((z) => (
            <div className="zeile" key={z.name}>
              <div className="regler-zeile"><span>{z.name}</span><strong>{Math.round(z.von / 5) === Math.round(z.bis / 5) ? n(Math.round(z.bis / 5) * 5) : `${n(Math.round(z.von / 5) * 5)} bis ${n(Math.round(z.bis / 5) * 5)}`} km</strong></div>
              <div className="spur" aria-hidden="true">
                {!z.fremd && <span className="fuellung spanne" style={{ width: `${(z.bis / max) * 100}%` }} />}
                <span className={`fuellung${z.fremd ? "" : " eigen"}`} style={{ width: `${(z.von / max) * 100}%` }} />
              </div>
            </div>
          ))}
          <p className="hinweis">Berechnet aus Messwerten von CARAVANING und promobil, kein Fahrtest. <Link href="/ratgeber/reichweite-mit-wohnwagen">So rechnen wir</Link></p>
        </div>
        <div>
          <h3>{v.al ? "Diese Wohnwagen passen" : "Dieses Auto darf keinen Wohnwagen ziehen"}</h3>
          {!v.al && <p>Für dieses Auto gibt es keine Freigabe für Anhänger. Die Kupplung ist nur für Fahrradträger gedacht.</p>}
          {v.al > 0 && <ul className="ergebnis">
            {gruppen.map((g) => (
              <li key={g.modelle[0].slug}>
                <span className="name">{g.modelle.map((m, i) => <Link key={m.slug} href={`/wohnwagen/${m.slug}`}>{i ? m.kurz : m.name}</Link>)}</span>
                <span className={`urteil ${g.grund}`}>{g.grund === "passt" ? "Passt" : g.grund === "bis" ? "Passt knapp" : "Zu schwer"}</span>
                <p>{g.text}</p>
              </li>
            ))}
          </ul>}
        </div>
        <div className="knoepfe">
          <Link className="knopf" href={anfrage}>{v.al ? "Ergebnis senden und Angebot holen" : "Trotzdem beraten lassen"}</Link>
        </div>
      </div>
    </div>
  );
}
