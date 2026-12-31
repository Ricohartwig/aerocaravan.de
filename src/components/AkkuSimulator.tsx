"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { akkuDauer, akkuZustand, V2L_WATT, type Geraet } from "@/lib/rechnen";

const AKKUS = [100, 150, 180, 200];
const GERAETE: Record<string, Geraet & { name: string }> = {
  klein: { name: "Victron MultiPlus 12/1600", ladestrom: 70, dauer: 1300 },
  gross: { name: "Victron MultiPlus-II 12/3000", ladestrom: 120, dauer: 2400 },
};
const LASTEN = [
  { id: "kuehl", name: "Kompressorkühlschrank", watt: 50, an: true },
  { id: "licht", name: "Licht und Ladegeräte", watt: 60, an: true },
  { id: "heiz", name: "Truma Eezy, kleine Stufe", watt: 450, an: false },
  { id: "kaffee", name: "Kaffeemaschine", watt: 1000, an: false },
  { id: "koch", name: "Induktionsplatte", watt: 1200, an: false },
];
const n = (x: number, s = 0) => x.toLocaleString("de-DE", { minimumFractionDigits: s, maximumFractionDigits: s });
function dauer(h: number) {
  if (!isFinite(h)) return "–";
  if (h >= 48) return `${n(h / 24, 1)} Tage`;
  const min = Math.max(1, Math.round(h * 60));
  return min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
}
const MINUTEN_JE_TAKT = 2;

type S = { soc: number; v2l: boolean; minuten: number; autoWh: number; voll: boolean };

export function AkkuSimulator() {
  const [ah, setAh] = useState(200);
  const [geraet, setGeraet] = useState("gross");
  const [lasten, setLasten] = useState(LASTEN);
  const [laeuft, setLaeuft] = useState(false);
  const [s, setS] = useState<S>({ soc: 20, v2l: true, minuten: 0, autoWh: 0, voll: false });

  const last = useMemo(() => lasten.reduce((a, l) => a + (l.an ? l.watt : 0), 0), [lasten]);
  const g = GERAETE[geraet];
  const z = akkuZustand({ ah, geraet: g, soc: s.soc, v2l: s.v2l, last });
  const steht = z.zuViel || (!s.v2l && (s.soc <= 0 || last === 0));

  useEffect(() => {
    if (!laeuft || steht) return;
    const id = setInterval(() => {
      setS((a) => {
        const y = akkuZustand({ ah, geraet: g, soc: a.soc, v2l: a.v2l, last });
        const h = MINUTEN_JE_TAKT / 60;
        const soc = Math.min(100, Math.max(0, a.soc + ((y.netto * h) / y.kapazitaet) * 100));
        const fertig = a.v2l && soc >= 100;
        return { soc, v2l: fertig ? false : a.v2l, voll: fertig || (a.voll && !a.v2l), minuten: a.minuten + MINUTEN_JE_TAKT, autoWh: a.autoWh + y.auto * h };
      });
    }, 100);
    return () => clearInterval(id);
  }, [laeuft, steht, ah, g, last]);

  const zeit = akkuDauer(z, s.soc);
  const meldung = z.zuViel
    ? s.v2l
      ? `Zu viel auf einmal: Dein Auto gibt höchstens ${n(V2L_WATT)} Watt ab.`
      : `Zu viel auf einmal: Dieser Wechselrichter schafft dauerhaft ${n(z.grenze)} Watt. Schalte ein Gerät aus oder V2L ein.`
    : s.v2l
      ? "V2L ist an. Dein Auto lädt den Akku und versorgt die Geräte."
      : s.soc <= 0
        ? "Der Akku ist leer. Schalte V2L wieder ein."
        : s.voll
          ? "Akku voll, V2L ist aus. Ab jetzt läuft alles aus dem Akku im Wohnwagen."
          : "V2L ist aus. Alles läuft aus dem Akku im Wohnwagen.";

  const anfrage = `/kontakt?thema=umbau&notiz=${encodeURIComponent(`Mein Ergebnis aus dem Akku-Simulator: ${ah} Ah Lithium, ${g.name}, Geräte: ${lasten.filter((l) => l.an).map((l) => `${l.name} ${l.watt} W`).join(", ") || "keine"}.`)}`;
  const empfehlung = geraet === "gross" ? { slug: "e-pro", name: "E-Pro" } : { slug: "e-autark", name: "E-Autark" };

  return (
    <div className="zwei">
      <div className="stapel-3">
        <div className="felder paar">
          <div className="feld">
            <label htmlFor="sim-ah">Lithium-Akku im Wohnwagen</label>
            <select id="sim-ah" value={ah} onChange={(e) => setAh(+e.target.value)}>
              {AKKUS.map((a) => <option key={a} value={a}>{a} Ah, {n((a * 12.8) / 1000, 1)} kWh</option>)}
            </select>
          </div>
          <div className="feld">
            <label htmlFor="sim-geraet">Ladegerät und Wechselrichter</label>
            <select id="sim-geraet" value={geraet} onChange={(e) => setGeraet(e.target.value)}>
              {Object.entries(GERAETE).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
            </select>
          </div>
        </div>

        <div className="sim-akku" role="img" aria-label={`Akku im Wohnwagen: ${n(s.soc)} Prozent`}>
          <div className={`stand${s.soc < 15 ? " leer" : ""}`} style={{ width: `${s.soc}%` }} />
          <div className="wert zahl"><span>{n(s.soc)}&nbsp;%</span></div>
        </div>

        <div className="feld">
          <label htmlFor="sim-soc">Ladestand setzen</label>
          <input id="sim-soc" type="range" min={0} max={100} value={Math.round(s.soc)} onChange={(e) => setS((a) => ({ ...a, soc: +e.target.value, voll: false }))} />
        </div>

        <div className="knoepfe">
          <button type="button" className="knopf" aria-pressed={s.v2l} onClick={() => setS((a) => ({ ...a, v2l: !a.v2l, voll: false }))}>
            {s.v2l ? "V2L ausschalten" : "V2L einschalten"}
          </button>
          <button type="button" className="knopf knopf-2" onClick={() => setLaeuft(!laeuft)}>
            {laeuft && !steht ? "Zeit anhalten" : "Zeit laufen lassen"}
          </button>
        </div>
        <p aria-live="polite" className={z.zuViel || (!s.v2l && s.soc <= 0) ? "fehler" : ""}>{meldung}</p>

        <dl className="werte zahl">
          <div><dt>{s.v2l ? "Akku voll in" : "Akku reicht noch"}</dt><dd>{s.v2l && s.soc >= 100 ? "voll" : dauer(zeit)}</dd></div>
          <div><dt>{s.v2l ? "Fließt in den Akku" : "Kommt aus dem Akku"}</dt><dd>{n(Math.abs(z.netto))}&nbsp;W</dd></div>
          <div><dt>Aus dem Auto geholt</dt><dd>{n(s.autoWh / 1000, 2)}&nbsp;kWh</dd></div>
          <div><dt>Vergangene Zeit</dt><dd>{Math.floor(s.minuten / 60)} h {s.minuten % 60} min</dd></div>
        </dl>
      </div>

      <div className="stapel-3">
        <div>
          <h3>Geräte im Wohnwagen</h3>
          <p className="hinweis">Beispielwerte. Trag die Watt vom Typenschild deiner Geräte ein.</p>
        </div>
        <ul className="geraete">
          {lasten.map((l) => (
            <li key={l.id}>
              <input id={`g-${l.id}`} type="checkbox" checked={l.an} onChange={(e) => setLasten((a) => a.map((x) => (x.id === l.id ? { ...x, an: e.target.checked } : x)))} />
              <label htmlFor={`g-${l.id}`}>{l.name}</label>
              <span>
                <label className="unsichtbar" htmlFor={`w-${l.id}`}>Watt für {l.name}</label>
                <input id={`w-${l.id}`} type="number" inputMode="numeric" min={0} max={5000} step={10} value={l.watt} onChange={(e) => setLasten((a) => a.map((x) => (x.id === l.id ? { ...x, watt: Math.min(5000, Math.max(0, Math.round(+e.target.value || 0))) } : x)))} />
              </span>
            </li>
          ))}
        </ul>
        <p className="zahl"><strong>Zusammen {n(last)} Watt</strong></p>
        <p className="hinweis">
          Gerechnet mit dem empfohlenen Ladestrom für LiFePO4 (halbe Kapazität in Ampere), dem Ladestrom des Geräts laut Victron-Datenblatt und 93&nbsp;% Wirkungsgrad. Kälte und Alter des Akkus verändern die Zeiten.
        </p>
        <div className="knoepfe">
          <Link className="knopf" href={anfrage}>Mit diesem Ergebnis anfragen</Link>
          <Link className="textlink" href={`/umbau/${empfehlung.slug}`}>Passendes Paket: {empfehlung.name}</Link>
        </div>
      </div>
    </div>
  );
}
