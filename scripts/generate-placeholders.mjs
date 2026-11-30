// Erzeugt WebP-Platzhalter mit festen Maßen für public/images/vehicles/.
// Aufruf: node scripts/generate-placeholders.mjs  (überschreibt vorhandene Platzhalter)
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT = path.join(process.cwd(), 'public/images/vehicles');

const MODELS = [
  { slug: 'mini-freestyle-270', name: 'Mini Freestyle 270', lengthM: 2.99, heightM: 1.98, mech: 'hubdach' },
  { slug: 'mini-freestyle-300', name: 'Mini Freestyle 300', lengthM: 3.47, heightM: 1.98, mech: 'hubdach' },
  { slug: 'mini-freestyle-442', name: 'Mini Freestyle Exclusive Line 442', lengthM: 4.88, heightM: 2.0, mech: 'hubdach' },
  { slug: 'beauer-x4', name: 'Beauer X4', lengthM: 3.85, heightM: 1.95, mech: 'teleskop', livingLengthM: 4.6 },
];

const VARIANTS = [
  { key: 'hero', w: 1600, h: 900, label: 'Außenansicht' },
  { key: 'driving', w: 1200, h: 800, label: 'Fahrzustand' },
  { key: 'living', w: 1200, h: 800, label: 'Wohnzustand' },
];

function caravanSvg(m, v) {
  const { w, h } = v;
  const ground = h * 0.74;
  const s = (w * 0.11);
  const living = v.key === 'living';
  const len = (living && m.livingLengthM ? m.livingLengthM : m.lengthM) * s;
  const bodyH = (m.heightM - 0.35) * s;
  const x = w * 0.52 - len / 2;
  const y = ground - 0.35 * s - bodyH;
  const roofLift = living && m.mech === 'hubdach' ? 0.55 * s : 0;
  const wheelR = 0.3 * s;
  const tent = roofLift
    ? `<path d="M ${x + 18} ${y} L ${x + 30} ${y - roofLift} L ${x + len - 30} ${y - roofLift} L ${x + len - 18} ${y} Z" fill="#e7edeb" opacity="0.85"/>
       <rect x="${x + 6}" y="${y - roofLift - 16}" width="${len - 12}" height="22" rx="10" fill="#f5f7f6"/>`
    : '';
  const teleskopModule = living && m.mech === 'teleskop'
    ? `<rect x="${x + len - 0.75 * s}" y="${y + 6}" width="${0.75 * s}" height="${bodyH - 12}" rx="10" fill="#c9d5d3"/>`
    : '';
  const hitch = `<path d="M ${x} ${ground - 0.5 * s} L ${x - 0.9 * s} ${ground - 0.42 * s}" stroke="#2a3a42" stroke-width="${s * 0.06}" stroke-linecap="round"/>`;
  const lines = Array.from({ length: 6 }, (_, i) => {
    const ly = y - 40 + i * (bodyH / 4);
    return `<path d="M 0 ${ly} C ${w * 0.25} ${ly - 30}, ${w * 0.45} ${ly - 30}, ${x - 10} ${ly}" fill="none" stroke="#5ce1e6" stroke-width="2" opacity="${0.18 + i * 0.05}"/>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1215"/><stop offset="0.65" stop-color="#1d3038"/><stop offset="1" stop-color="#142026"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.78" cy="0.25" r="0.6">
      <stop offset="0" stop-color="#5ce1e6" stop-opacity="0.35"/><stop offset="1" stop-color="#5ce1e6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#sky)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <path d="M 0 ${ground - 60} L ${w * 0.2} ${ground - 120} L ${w * 0.38} ${ground - 70} L ${w * 0.6} ${ground - 140} L ${w * 0.8} ${ground - 80} L ${w} ${ground - 110} L ${w} ${ground} L 0 ${ground} Z" fill="#142026"/>
  <rect y="${ground}" width="${w}" height="${h - ground}" fill="#0b1215"/>
  ${lines}
  ${tent}
  ${hitch}
  <rect x="${x}" y="${y}" width="${len}" height="${bodyH}" rx="${s * 0.22}" fill="#f5f7f6"/>
  ${teleskopModule}
  <rect x="${x}" y="${y + bodyH * 0.62}" width="${len}" height="${bodyH * 0.07}" fill="#d4ff3a"/>
  <rect x="${x + len * 0.18}" y="${y + bodyH * 0.18}" width="${len * 0.26}" height="${bodyH * 0.3}" rx="12" fill="#2a3a42"/>
  <circle cx="${x + len * 0.55}" cy="${ground - wheelR}" r="${wheelR}" fill="#0b1215" stroke="#5b6d75" stroke-width="6"/>
  <text x="${w * 0.06}" y="${h * 0.14}" font-family="Arial, sans-serif" font-size="${w * 0.03}" font-weight="700" fill="#f5f7f6">${m.name}</text>
  <text x="${w * 0.06}" y="${h * 0.14 + w * 0.032}" font-family="Arial, sans-serif" font-size="${w * 0.017}" fill="#d4ff3a" letter-spacing="3">${v.label.toUpperCase()} · PLATZHALTER – FOTO FOLGT</text>
  <text x="${w * 0.94}" y="${h * 0.93}" text-anchor="end" font-family="Arial, sans-serif" font-size="${w * 0.014}" fill="#5b6d75">${w} × ${h} px · CarWo Dresden</text>
</svg>`;
}

await mkdir(OUT, { recursive: true });
for (const m of MODELS) {
  for (const v of VARIANTS) {
    const file = path.join(OUT, `${m.slug}-${v.key}.webp`);
    await sharp(Buffer.from(caravanSvg(m, v))).webp({ quality: 72 }).toFile(file);
    console.log('✓', path.relative(process.cwd(), file));
  }
}
