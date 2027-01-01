/**
 * Alle Rechenregeln der Seite an einer Stelle.
 *
 * Verbrauchsmodell: abgeleitet aus dem Verbrauchstest von CARAVANING / promobil
 * (März 2026, Bosch-Prüfzentrum Boxberg, Tesla Model Y Performance):
 *   solo:                              24,3 kWh/100 km bei 100 km/h, 32,1 bei 130 km/h
 *   mit 1.000-kg-Wohnwagen, 2,59 m hoch, 2,19 m breit: 39,0 bei 80, 53,3 bei 100 km/h
 * Daraus folgt der Mehrverbrauch eines normal hohen Wohnwagens:
 *   mehr(v) = ROLL + LUFT * v²
 * Für andere Aufbauten wird nur der Luftanteil skaliert – einmal vorsichtig nach der
 * gesamten Stirnfläche, einmal günstig nach der Fläche, die über das Auto hinausragt.
 * Das Ergebnis ist deshalb immer eine Spanne und keine Messung.
 */
const SOLO_LUFT = (32.1 - 24.3) / (130 ** 2 - 100 ** 2);
const SOLO_ROLL = 24.3 - SOLO_LUFT * 100 ** 2;
const GESPANN_LUFT = (53.3 - 39.0) / (100 ** 2 - 80 ** 2);
const GESPANN_ROLL = 39.0 - GESPANN_LUFT * 80 ** 2;

/** Verbrauch des Testautos ohne Wohnwagen */
export const verbrauchSolo = (tempo: number) => SOLO_ROLL + SOLO_LUFT * tempo ** 2;

export const LUFT = GESPANN_LUFT - SOLO_LUFT;
export const ROLL = GESPANN_ROLL - SOLO_ROLL;

const BODENFREIHEIT = 0.35;
const AUTO = { breite: 1.9, hoehe: 1.63 };
export const REFERENZ = { breite: 2.19, hoehe: 2.59 };

export type Mass = { breite: number; hoehe: number };

export const stirnflaeche = (m: Mass) => m.breite * (m.hoehe - BODENFREIHEIT);
export const freieFlaeche = (m: Mass) =>
  Math.max(0, stirnflaeche(m) - AUTO.breite * (AUTO.hoehe - BODENFREIHEIT));

/** Mehrverbrauch in kWh/100 km als [günstig, vorsichtig] */
export function mehrverbrauch(m: Mass, tempo: number): [number, number] {
  const luft = LUFT * tempo ** 2;
  const a = ROLL + luft * (freieFlaeche(m) / freieFlaeche(REFERENZ));
  const b = ROLL + luft * (stirnflaeche(m) / stirnflaeche(REFERENZ));
  return [Math.min(a, b), Math.max(a, b)];
}

export const mehrverbrauchReferenz = (tempo: number) => ROLL + LUFT * tempo ** 2;

/** Reichweite in km für einen Akkuanteil (0,9 = von 100 auf 10 %) */
export const etappe = (akku: number, solo: number, mehr: number, anteil: number) =>
  (akku * anteil * 100) / (solo + mehr);

export type Klasse = "B" | "B96" | "BE";

/** Führerscheinklasse nach zulässigen Gesamtmassen (Feld F.2 Auto, zGG Wohnwagen) */
export function fuehrerschein(autoZgg: number, wohnwagenZgg: number): Klasse {
  if (wohnwagenZgg <= 750) return "B";
  const summe = autoZgg + wohnwagenZgg;
  if (summe <= 3500) return "B";
  if (summe <= 4250) return "B96";
  return "BE";
}

export type Urteil = "passt" | "bis" | "nein";

/**
 * Anhängelast (Feld O.1) begrenzt das tatsächliche Gewicht des Wohnwagens.
 * passt: auch voll beladen erlaubt · bis: nur bis zur Anhängelast beladen · nein: schon leer zu knapp
 */
export function passtAnhaengelast(al: number, zgg: number, fahrbereit: number): Urteil {
  if (al >= zgg) return "passt";
  if (al >= fahrbereit + 150) return "bis";
  return "nein";
}

export type Last = { watt: number; stunden: number; an: boolean };

export const energieProTag = (l: Last[]) =>
  l.reduce((s, x) => s + (x.an ? (x.watt * x.stunden) / 1000 : 0), 0);
export const spitze = (l: Last[]) => l.reduce((s, x) => s + (x.an ? x.watt : 0), 0);

export type Gewicht = { gesamt: number; frei: number; anteil: number };
export function gewicht(fahrbereit: number, zuschlaege: number[], gepaeck: number, zgg: number): Gewicht {
  const gesamt = Math.round(fahrbereit + zuschlaege.reduce((a, b) => a + b, 0) + gepaeck);
  return { gesamt, frei: zgg - gesamt, anteil: gesamt / zgg };
}

/* ---------- Akku-Simulator ---------- */

export const V2L_WATT = 3600;
export const VOLT = 12.8;
/** Höchster Wirkungsgrad der MultiPlus-Geräte bei 12 V laut Datenblatt */
export const WIRKUNGSGRAD = 0.93;

export type Geraet = { ladestrom: number; dauer: number };
export type Zustand = {
  /** Wh des Akkus */
  kapazitaet: number;
  /** W, positiv = lädt, negativ = entlädt */
  netto: number;
  /** W, die das Auto liefert */
  auto: number;
  zuViel: boolean;
  grenze: number;
};

export function akkuZustand(o: { ah: number; geraet: Geraet; soc: number; v2l: boolean; last: number }): Zustand {
  const kapazitaet = o.ah * VOLT;
  if (o.v2l) {
    const zuViel = o.last > V2L_WATT;
    // Hersteller empfehlen für LiFePO4 höchstens die halbe Kapazität als Ladestrom
    const wunsch = o.soc >= 100 ? 0 : Math.min(o.geraet.ladestrom, o.ah / 2) * VOLT;
    const netto = zuViel ? 0 : Math.min(wunsch, (V2L_WATT - o.last) * WIRKUNGSGRAD);
    return { kapazitaet, netto, auto: zuViel ? 0 : o.last + netto / WIRKUNGSGRAD, zuViel, grenze: V2L_WATT };
  }
  const zuViel = o.last > o.geraet.dauer;
  return { kapazitaet, netto: zuViel ? 0 : -o.last / WIRKUNGSGRAD, auto: 0, zuViel, grenze: o.geraet.dauer };
}

/** Stunden bis voll (V2L an) oder leer (V2L aus) */
export function akkuDauer(z: Zustand, soc: number): number {
  if (z.netto > 0) return ((100 - soc) / 100) * z.kapazitaet / z.netto;
  if (z.netto < 0) return (soc / 100) * z.kapazitaet / -z.netto;
  return Infinity;
}

/** Höchstes Feld F.2 des Autos, mit dem B bzw. B96 noch reicht */
export const grenzenF2 = (wohnwagenZgg: number) =>
  wohnwagenZgg <= 750 ? null : { b: 3500 - wohnwagenZgg, b96: 4250 - wohnwagenZgg };

/* ---------- Garagen-Check ---------- */

export type Garage = { hoehe: number; breite: number; laenge: number };
export type Luft = { oben: number; seite: number; hinten: number; urteil: "passt" | "knapp" | "nein" };
/** Freiraum in cm: über dem Dach, je Seite, in der Länge. Knapp heißt unter 5 cm oben oder unter 10 cm seitlich oder hinten. */
export function garagenLuft(g: Garage, w: { hoehe: number; breite: number; laenge: number }): Luft {
  const cm = (x: number) => Math.round(x * 100);
  const oben = cm(g.hoehe - w.hoehe), seite = Math.floor(cm(g.breite - w.breite) / 2), hinten = cm(g.laenge - w.laenge);
  const urteil = oben <= 0 || seite <= 0 || hinten <= 0 ? "nein" : oben < 5 || seite < 10 || hinten < 10 ? "knapp" : "passt";
  return { oben, seite, hinten, urteil };
}

/* ---------- Zuladung je E-Auto ---------- */

/** Was im Wohnwagen an Gepäck erlaubt ist: begrenzt durch Anhängelast und Auflastung. Negativ heißt schon leer zu schwer. */
export const ladung = (al: number, w: { fahrbereit: number; zggMax: number }) => Math.min(al, w.zggMax) - w.fahrbereit;
