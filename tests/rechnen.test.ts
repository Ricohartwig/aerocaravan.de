import test from "node:test";
import assert from "node:assert/strict";
import { garagenLuft, verbrauchSolo,
  mehrverbrauch, mehrverbrauchReferenz, REFERENZ, fuehrerschein, passtAnhaengelast,
  energieProTag, spitze, gewicht, etappe, ladung } from "../src/lib/rechnen.ts";

test("Modell trifft die Messwerte aus Boxberg", () => {
  const solo = (v: number) => 24.3 + ((32.1 - 24.3) / 6900) * (v ** 2 - 10000);
  assert.ok(Math.abs(solo(80) + mehrverbrauchReferenz(80) - 39.0) < 0.01);
  assert.ok(Math.abs(solo(100) + mehrverbrauchReferenz(100) - 53.3) < 0.01);
});
test("Referenzwohnwagen liefert keine Spanne", () => {
  const [a, b] = mehrverbrauch(REFERENZ, 90);
  assert.ok(Math.abs(a - b) < 1e-9);
});
test("flacher Wohnwagen braucht weniger, X4 liegt nahe am hohen", () => {
  const flach = mehrverbrauch({ breite: 2.03, hoehe: 1.98 }, 90);
  const x4 = mehrverbrauch({ breite: 1.95, hoehe: 2.65 }, 90);
  assert.ok(flach[1] < x4[0]);
  assert.ok(x4[1] < mehrverbrauchReferenz(90));
  assert.deepEqual(flach.map((n) => Math.round(n)), [9, 16]);
});
test("Führerschein an den Grenzen", () => {
  assert.equal(fuehrerschein(3000, 750), "B");
  assert.equal(fuehrerschein(2300, 1200), "B");
  assert.equal(fuehrerschein(2301, 1200), "B96");
  assert.equal(fuehrerschein(2900, 1350), "B96");
  assert.equal(fuehrerschein(2901, 1350), "BE");
});
test("Anhängelast", () => {
  assert.equal(passtAnhaengelast(1200, 1350, 1200), "nein");
  assert.equal(passtAnhaengelast(1350, 1350, 1200), "passt");
  assert.equal(passtAnhaengelast(1000, 1200, 692), "bis");
  assert.equal(passtAnhaengelast(0, 750, 594), "nein");
});
test("Strom, Gewicht, Etappe", () => {
  const l = [{ watt: 1000, stunden: 0.5, an: true }, { watt: 50, stunden: 8, an: true }, { watt: 900, stunden: 8, an: false }];
  assert.equal(energieProTag(l), 0.9);
  assert.equal(spitze(l), 1050);
  assert.deepEqual(gewicht(692, [-16, 24], 50, 750), { gesamt: 750, frei: 0, anteil: 1 });
  assert.equal(etappe(80, 20, 20, 0.5), 100);
});
import { akkuZustand, akkuDauer, grenzenF2 } from "../src/lib/rechnen.ts";
const gross = { ladestrom: 120, dauer: 2400 }, klein = { ladestrom: 70, dauer: 1300 };
test("Akku laden: Batterie oder Ladegerät begrenzt", () => {
  assert.equal(akkuDauer(akkuZustand({ ah: 200, geraet: gross, soc: 0, v2l: true, last: 0 }), 0), 2);
  assert.ok(Math.abs(akkuDauer(akkuZustand({ ah: 200, geraet: klein, soc: 0, v2l: true, last: 0 }), 0) - 2.857) < 0.01);
  assert.equal(akkuZustand({ ah: 100, geraet: gross, soc: 0, v2l: true, last: 0 }).netto, 640);
});
test("große Last nimmt dem Akku Ladeleistung, 3.600 W sind die Grenze", () => {
  const z = akkuZustand({ ah: 200, geraet: gross, soc: 50, v2l: true, last: 3000 });
  assert.ok(Math.abs(z.auto - 3600) < 1e-6);
  assert.equal(akkuZustand({ ah: 200, geraet: gross, soc: 50, v2l: true, last: 3700 }).zuViel, true);
});
test("Entladen und Wechselrichtergrenze", () => {
  const z = akkuZustand({ ah: 200, geraet: klein, soc: 100, v2l: false, last: 110 });
  assert.ok(Math.abs(akkuDauer(z, 100) - 21.64) < 0.01);
  assert.equal(akkuZustand({ ah: 200, geraet: klein, soc: 100, v2l: false, last: 1301 }).zuViel, true);
  assert.equal(akkuDauer(akkuZustand({ ah: 200, geraet: klein, soc: 100, v2l: false, last: 0 }), 100), Infinity);
});
test("Führerscheingrenzen", () => {
  assert.equal(grenzenF2(750), null);
  assert.deepEqual(grenzenF2(1200), { b: 2300, b96: 3050 });
});

test("Garagen-Check: 2,10 x 2,40 x 5,20 m passt für den Mini Freestyle 290, zu niedrig fällt durch", () => {
  const w = { hoehe: 1.98, breite: 2.03, laenge: 4.42 };
  assert.deepEqual(garagenLuft({ hoehe: 2.1, breite: 2.4, laenge: 5.2 }, w), { oben: 12, seite: 18, hinten: 78, urteil: "passt" });
  assert.equal(garagenLuft({ hoehe: 1.95, breite: 2.4, laenge: 5.2 }, w).urteil, "nein");
  assert.equal(garagenLuft({ hoehe: 2.0, breite: 2.4, laenge: 5.2 }, w).urteil, "knapp");
});

test("Testauto ohne Wohnwagen: 24,3 kWh bei Tempo 100", () => {
  assert.ok(Math.abs(verbrauchSolo(100) - 24.3) < 1e-9);
});

test("Zuladung hängt an Anhängelast und Auflastung", () => {
  const w = { fahrbereit: 692, zggMax: 1200 };
  assert.equal(ladung(1800, w), 508);
  assert.equal(ladung(1000, w), 308);
  assert.ok(ladung(500, w) < 0);
});
