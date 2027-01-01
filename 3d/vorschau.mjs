import fs from "node:fs"; import { createRequire } from "node:module";
import { datei } from "/home/claude/aerocaravan.de/src/lib/bildnamen.ts"; import { VORSCHAU } from "/home/claude/pruef/v.ts";
const sharp = createRequire("/home/claude/aerocaravan.de/package.json")("sharp"); const Q = "/home/claude/render/aus/", Z = "/home/claude/aerocaravan.de/public/vorschau/"; fs.mkdirSync(Z, { recursive: true });
const quelle = (n) => ({ held: "held", technik: "technik", "motorrad-schiene": "teaser" })[n] ?? n.replace("platz-", "camp_").replace(/studio-(\d+)-(\w)/, "st_$1_$2");
for (const n of Object.keys(VORSCHAU)) {
  const f = `${Q}${quelle(n)}.png`, m = await sharp(f).metadata(), frei = n.startsWith("studio") || n === "technik";
  const grund = { r: 226, g: 234, b: 241 }; const b = await sharp(f).flatten({ background: n === "technik" ? { r: 20, g: 41, b: 77 } : grund }).toBuffer();
  for (const [name, w, h] of [["1200x630", 1200, 630], ["16x9", 1600, 900], ["4x3", 1200, 900], ["1x1", 1200, 1200]]) {
    let p = sharp(b); const k = Math.min(1, m.height / h, n === "motorrad-schiene" ? 1 : 9), W = Math.round(w * k), H = Math.round(h * k);
    if (frei) p = p.resize(w, h, { fit: "contain", background: n === "technik" ? { r: 20, g: 41, b: 77 } : grund });
    else if (n === "motorrad-schiene") p = p.extract({ left: Math.max(0, Math.min(m.width - W, 1160 - Math.round(W / 2))), top: 0, width: Math.min(W, m.width), height: m.height });
    else p = p.resize(w, h, { fit: "cover", position: n === "held" ? "centre" : "centre" });
    if (name === "1200x630") p = sharp(await p.png().toBuffer()).resize(1200, 630, { fit: "cover" });
    await p.jpeg({ quality: 82, mozjpeg: true }).toFile(`${Z}${datei(n)}-${name}.jpg`);
  }
}
console.log(fs.readdirSync(Z).length, "Vorschaubilder", Math.round(fs.readdirSync(Z).reduce((s, f) => s + fs.statSync(Z + f).size, 0) / 1024), "KB");
