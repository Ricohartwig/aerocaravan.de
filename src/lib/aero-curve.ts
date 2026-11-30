const RHO = 1.225;
const G = 9.81;
const C_R = 0.012;
const ETA = 0.85;

/** Klassischer 2,30 m breiter, 2,60 m hoher Wohnwagen – identisch zur Vergleichsbasis in physics.ts */
export const STANDARD_CARAVAN = { deltaCwA: 1.28, massKg: 1500 } as const;

/**
 * Solo-Verbrauch als a + b·v², kalibriert auf die Tempo-Faktoren aus physics.ts
 * (80 km/h = 0,885 · Wert90, 100 km/h ≈ 1,13 · Wert90).
 */
export function soloKwhAt(speedKmh: number, soloKwhAt90: number) {
  const b = (soloKwhAt90 * (1 - 0.885)) / (90 * 90 - 80 * 80);
  const a = soloKwhAt90 - b * 90 * 90;
  return a + b * speedKmh * speedKmh;
}

export function trailerDeltaKwh(speedKmh: number, deltaCwA: number, massKg: number) {
  const v = speedKmh / 3.6;
  const aero = (0.5 * RHO * deltaCwA * v * v) / (36 * ETA);
  const roll = (massKg * G * C_R) / (36 * ETA);
  return { aero, roll, total: aero + roll };
}
