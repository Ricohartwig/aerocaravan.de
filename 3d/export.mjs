// PNG aus dem 3D-Programm -> AVIF/WebP in festen Breiten + Maße für den Code
import { createRequire } from "node:module";
import fs from "node:fs";
const sharp = createRequire(import.meta.url)("sharp");
const Q = new URL("./aus/", import.meta.url).pathname, Z = new URL("../public/szenen/", import.meta.url).pathname;
fs.mkdirSync(Z, { recursive: true });
const plan = [];
for (const [f, n, b, q] of [["held", "held", [1200, 1800, 2400], 72], ["held_m", "held-hoch", [600, 1000], 70], ...["a", "b", "c", "d"].flatMap((s) => [[`camp_${s}`, `platz-${s}`, [1200, 2080], 70], [`camp_m_${s}`, `platz-hoch-${s}`, [600, 960], 70]]), ["technik", "technik", [900, 1800], 70], ["w_auto", "wind-auto", [1470], 72], ["w_flach", "wind-flach", [1440], 72], ["w_hoch", "wind-hoch", [1680], 72], ["technik_leer", "technik-leer", [900, 1800], 70], ["front_320", "front-320", [624], 72], ["front_442", "front-442", [624], 72], ...[["270", 3.95], ["290", 4.42], ["320", 4.59], ["380", 5.31], ["442", 5.91]].map(([n, l]) => [`seite_${n}`, `seite-${n}`, [Math.round((l + 0.3) * 240)], 72])]) plan.push([f, n, b, q]);
for (const nr of ["270", "290", "320", "380", "442"]) for (const s of ["0", "1", "2", "3", "4", "5", "n"]) plan.push([`st_${nr}_${s}`, `studio-${nr}-${s}`, [720, 1440], 68]);
const mf = new URL("../src/lib/szenen.json", import.meta.url).pathname;
const maße = fs.existsSync(mf) ? JSON.parse(fs.readFileSync(mf)) : {};
for (let [f, n, b, q] of plan) {
  if (!fs.existsSync(Q + f + ".png")) { if (!fs.existsSync(Q + f + "_t.png")) continue; f += "_t"; console.log("ENTWURF", f); }
  const m = await sharp(Q + f + ".png").metadata(), ziel = `${Z}${n}-${b.at(-1)}.avif`;
  const breiten = b.map((x) => Math.min(x, m.width));
  maße[n] = { b: m.width, h: m.height, w: b };
  if (fs.existsSync(ziel) && fs.statSync(ziel).mtimeMs > fs.statSync(Q + f + ".png").mtimeMs) continue;
  for (const [i, x] of breiten.entries()) await sharp(Q + f + ".png").resize(x).avif({ quality: q, effort: 6, chromaSubsampling: "4:4:4" }).toFile(`${Z}${n}-${b[i]}.avif`);
  await sharp(Q + f + ".png").resize(breiten[0]).webp({ quality: 72 }).toFile(`${Z}${n}.webp`);
  console.log(n, breiten.map((_, i) => Math.round(fs.statSync(`${Z}${n}-${b[i]}.avif`).size / 1024) + "k").join(" "));
}
// Freigestellte Bilder für die Modellreihe (gleiche Kamera = gleicher Maßstab) und Vorschaubilder
for (const nr of ["270", "290", "320", "380", "442"]) {
  const p = `${Q}st_${nr}_0.png`; if (!fs.existsSync(p)) continue;
  const { data, info } = await sharp(p).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width, x1 = 0;
  for (let y = 0; y < info.height * 0.6; y++) for (let x = 0; x < info.width; x++) if (data[(y * info.width + x) * 4 + 3] > 200) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
  const l = Math.max(0, x0 - 40), r = Math.min(info.width, Math.round(x1 + (info.width / 1440) * 190)), o = Math.round(info.height * 0.24), u = Math.round(info.height * 0.86);
  await sharp(p).extract({ left: l, top: o, width: r - l, height: u - o }).avif({ quality: 55 }).toFile(`${Z}reihe-${nr}.avif`);
  maße[`reihe-${nr}`] = { b: r - l, h: u - o, w: [r - l] };
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#dfe7ee" } }).composite([{ input: await sharp(p).resize(1200).extract({ left: 0, top: 70, width: 1200, height: 630 }).toBuffer() }]).jpeg({ quality: 84 }).toFile(`${Z}og-${nr}.jpg`);
}
fs.writeFileSync(mf, JSON.stringify(maße));
