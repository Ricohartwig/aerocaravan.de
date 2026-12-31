/**
 * Maßstäbliche Zeichnungen: 100 Einheiten = 1 Meter, Boden bei y = 0, nach oben negativ.
 * Alle Fahrzeuge zeigen nach rechts, der Ursprung liegt am Heck.
 */
import { Fragment } from "react";

const K = "#10233d";

export function Rad({ x, r = 33 }: { x: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={-r} r={r} fill="#1b2a3f" />
      <circle cx={x} cy={-r} r={r * 0.62} fill="#aebccb" />
      <circle cx={x} cy={-r} r={r * 0.17} fill="#1b2a3f" />
      {[0, 72, 144, 216, 288].map((w) => (
        <line key={w} x1={x} y1={-r} x2={x + Math.round(Math.sin((w * Math.PI) / 180) * r * 58) / 100} y2={-r - Math.round(Math.cos((w * Math.PI) / 180) * r * 58) / 100} stroke="#7c8ea3" strokeWidth={r * 0.14} />
      ))}
    </g>
  );
}

/** E-SUV ohne Marke, 4,70 × 1,63 m */
export function Auto({ x = 0, farbe = "#2f6690", licht = false }: { x?: number; farbe?: string; licht?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M10-40 L5-70 Q4-96 20-106 L62-150 Q72-162 96-163 L228-163 Q262-162 290-143 L343-109 L425-96 Q460-89 467-64 L468-42 Q466-29 452-28 L24-28 Q12-29 10-40Z" fill={farbe} />
      <path d="M52-110 L84-146 Q90-153 102-153 L146-153 L146-110Z M155-153 L226-153 L238-110 L155-110Z M236-152 Q258-150 278-137 L320-110 L248-110Z" fill="#1a2c44" />
      <path d="M52-110 L84-146 Q90-153 102-153 L118-153 L74-110Z M170-153 L190-153 L176-110 L158-110Z" fill="#fff" opacity=".13" />
      <path d="M10-52 L466-52 L468-42 Q466-29 452-28 L24-28 Q12-29 10-40Z" fill="#1b2a3f" opacity=".55" />
      <path d="M20-88 L438-84" stroke="#fff" strokeWidth="2" opacity=".3" fill="none" />
      <path d="M150-108 L150-52 M241-108 L248-52" stroke="#10233d" strokeWidth="2" opacity=".45" fill="none" />
      <path d="M176-92 h22 M262-90 h22" stroke="#10233d" strokeWidth="4" opacity=".5" strokeLinecap="round" />
      <path d="M430-92 Q452-87 461-72 L434-78Z" fill={licht ? "#fff3cf" : "#eef4f9"} />
      <path d="M6-92 L20-103 L26-86 L6-78Z" fill={licht ? "#ff5a3c" : "#b3261e"} />
      <path d="M52-28 a46 46 0 0 1 92 0Z M327-28 a46 46 0 0 1 92 0Z" fill="#0d1828" />
      <Rad x={98} r={35} />
      <Rad x={373} r={35} />
    </g>
  );
}

type FlachProps = {
  x?: number; aufbau: number; laenge: number; hoehe: number;
  offen?: boolean; licht?: boolean; fenster?: number; tuer?: boolean;
};

/** Hubdach-Wohnwagen mit echten Maßen in Metern */
export function Flach({ x = 0, aufbau, laenge, hoehe, offen, licht, tuer = true }: FlachProps) {
  const A = aufbau * 100, L = laenge * 100, H = hoehe * 100;
  const rad = A * 0.44;
  const glas = licht ? "#ffd98a" : "#23384f";
  const dach = H - 14;
  const fensterB = Math.min(92, A * 0.25);
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M${A - 40}-46 L${L - 22}-44 M${A - 40}-60 L${L - 40}-46`} stroke="#54677d" strokeWidth="8" fill="none" />
      <path d={`M${L - 32}-54 h28 a7 7 0 0 1 0 14 h-28z`} fill="#33465c" />
      <path d={`M${L - 52}-46 v32`} stroke="#54677d" strokeWidth="6" />
      <circle cx={L - 52} cy={-9} r={9} fill="#1b2a3f" />
      {offen && (
        <>
          <path d={`M30-${dach} L30-${H + 26} L${A - 46}-${H + 26} L${A - 46}-${dach}Z`} fill={licht ? "#f7c25a" : "#c3cfda"} />
          <path d={`M${30 + (A - 76) / 4}-${dach} V-${H + 26} M${30 + (A - 76) / 2}-${dach} V-${H + 26} M${30 + ((A - 76) * 3) / 4}-${dach} V-${H + 26}`} stroke={K} opacity=".18" strokeWidth="2" />
          <path d={`M16-${H + 24} Q16-${H + 35} 30-${H + 35} L${A - 50}-${H + 35} Q${A - 30}-${H + 35} ${A - 28}-${H + 24}Z`} fill="#e9eef3" stroke={K} strokeWidth="2" />
        </>
      )}
      <path d={`M6-42 L0-64 L0-${dach - 16} Q0-${dach} 18-${dach} L${A - 58}-${dach} Q${A - 24}-${dach} ${A - 15}-${dach - 24} L${A}-112 Q${A + 2}-62 ${A - 20}-42Z`} fill="#fbfcfd" stroke={K} strokeWidth="2.5" />
      {!offen && <path d={`M14-${dach} Q16-${H} 34-${H} L${A - 70}-${H} Q${A - 46}-${H} ${A - 38}-${dach}Z`} fill="#dfe7ee" stroke={K} strokeWidth="2.5" />}
      <path d={`M1-76 L${A - 1}-76 Q${A - 4}-54 ${A - 20}-42 L6-42 L0-64Z`} fill="#8fa2b5" />
      <path d={`M1-80 H${A}`} stroke="#ffc947" strokeWidth="4" />
      {tuer && (
        <g>
          <rect x={A * 0.6} y={-(dach - 10)} width="58" height={dach - 58} rx="5" fill="#f1f5f8" stroke={K} strokeWidth="2" />
          <rect x={A * 0.6 + 11} y={-(dach - 22)} width="36" height="42" rx="6" fill={glas} />
          <circle cx={A * 0.6 + 8} cy={-98} r="3" fill={K} />
        </g>
      )}
      <rect x={A * 0.08} y={-(dach - 18)} width={fensterB} height="46" rx="8" fill={glas} stroke={K} strokeWidth="2" />
      {A > 400 && <rect x={A * 0.36} y={-(dach - 18)} width={fensterB * 0.9} height="46" rx="8" fill={glas} stroke={K} strokeWidth="2" />}
      <path d={`M${rad - 42}-42 a42 42 0 0 1 84 0Z`} fill="#0d1828" />
      <Rad x={rad} r={31} />
      <path d="M3-84 h11 v-22 h-13z" fill={licht ? "#ff5a3c" : "#b3261e"} />
    </g>
  );
}

/** Wohnwagen üblicher Bauart, ohne Marke */
export function Hoch({ x = 0, aufbau = 4.0, laenge = 5.2, hoehe = 2.6 }: { x?: number; aufbau?: number; laenge?: number; hoehe?: number }) {
  const A = aufbau * 100, L = laenge * 100, H = hoehe * 100;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M${A - 30}-46 L${L - 22}-44`} stroke="#6d7f92" strokeWidth="9" />
      <path d={`M${L - 32}-54 h28 a7 7 0 0 1 0 14 h-28z`} fill="#465a70" />
      <path d={`M${L - 60}-46 v32`} stroke="#6d7f92" strokeWidth="6" /><circle cx={L - 60} cy={-9} r={9} fill="#1b2a3f" />
      <path d={`M6-42 L0-60 L0-${H - 22} Q0-${H} 22-${H} L${A - 44}-${H} Q${A - 16}-${H} ${A - 12}-${H - 30} L${A}-96 Q${A}-50 ${A - 22}-42Z`} fill="#dde3e9" stroke="#56687c" strokeWidth="2.5" />
      <path d={`M1-74 H${A} Q${A - 4}-50 ${A - 22}-42 L6-42 L0-60Z`} fill="#a9b5c1" />
      <rect x="34" y={-(H - 38)} width="100" height="56" rx="8" fill="#4a5d72" />
      <rect x={A * 0.42} y={-(H - 38)} width="74" height="56" rx="8" fill="#4a5d72" />
      <rect x={A * 0.68} y={-(H - 26)} width="62" height={H - 76} rx="5" fill="#cfd7df" stroke="#56687c" strokeWidth="2" />
      <path d="M150-42 a42 42 0 0 1 84 0Z" fill="#0d1828" />
      <Rad x={192} r={31} />
    </g>
  );
}

/** Beauer X4 im Fahrzustand: 3,85 m lang, 2,65 m hoch */
export function X4Fahrt({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M210-46 L363-44" stroke="#54677d" strokeWidth="9" />
      <path d="M353-54 h28 a7 7 0 0 1 0 14 h-28z" fill="#33465c" />
      <path d="M326-46 v32" stroke="#54677d" strokeWidth="6" /><circle cx="326" cy="-9" r="9" fill="#1b2a3f" />
      <path d="M36-52 A130 130 0 1 1 224-52Z" fill="#b9c4ce" stroke={K} strokeWidth="6" />
      <path d="M48-56 A117 117 0 1 1 212-56Z" fill="#dfe5ea" />
      <rect x="66" y="-196" width="116" height="60" rx="12" fill="#23384f" stroke={K} strokeWidth="3" />
      <circle cx="130" cy="-234" r="7" fill="#23384f" />
      <path d="M20-42 H238 L228-62 H172 A44 44 0 0 0 88-62 H32Z" fill="#33465c" />
      <Rad x={130} r={28} />
    </g>
  );
}

/** Beauer X4 ausgefahren, Blick von vorn: 4,60 m breit */
export function X4Offen({ x = 0, licht = true }: { x?: number; licht?: boolean }) {
  const glas = licht ? "#ffd98a" : "#23384f";
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M12-44 V0 M448-44 V0" stroke="#54677d" strokeWidth="7" />
      <rect x="0" y="-250" width="140" height="206" rx="3" fill="#c7d1da" stroke={K} strokeWidth="2.5" />
      <rect x="138" y="-257" width="138" height="215" rx="3" fill="#dfe5ea" stroke={K} strokeWidth="2.5" />
      <rect x="274" y="-265" width="186" height="223" rx="3" fill="#b9c4ce" stroke={K} strokeWidth="2.5" />
      <rect x="26" y="-196" width="92" height="50" rx="10" fill={glas} stroke={K} strokeWidth="2.5" />
      <rect x="166" y="-228" width="68" height="186" rx="4" fill={licht ? "#ffe7b3" : "#8fa2b5"} stroke={K} strokeWidth="2.5" />
      <path d="M166-150 h68 M200-228 v78 M166-104 h34 v62" stroke={K} strokeWidth="2" opacity=".5" fill="none" />
      <rect x="140" y="-44" width="180" height="14" fill="#33465c" />
      <rect x="146" y="-34" width="22" height="34" rx="5" fill="#1b2a3f" /><rect x="292" y="-34" width="22" height="34" rx="5" fill="#1b2a3f" />
    </g>
  );
}

/** Maßlinie mit Endstrichen */
export function Mass({ x1, y1, x2, y2, text, farbe = K, groesse = 30, versatz = 0 }: { x1: number; y1: number; x2: number; y2: number; text: string; farbe?: string; groesse?: number; versatz?: number }) {
  const senkrecht = x1 === x2;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return (
    <g stroke={farbe} strokeWidth="2.5" fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {senkrecht ? <path d={`M${x1 - 9} ${y1}h18 M${x1 - 9} ${y2}h18`} /> : <path d={`M${x1} ${y1 - 9}v18 M${x2} ${y1 - 9}v18`} />}
      <text x={senkrecht ? mx + 14 + versatz : mx + versatz} y={senkrecht ? my + groesse * 0.35 : my + groesse + 6} textAnchor={senkrecht ? "start" : "middle"} stroke="none" fill={farbe} style={{ fontFamily: "var(--schrift-schild)", fontWeight: 780, fontSize: groesse }}>
        {text}
      </text>
    </g>
  );
}

export function Baum({ x, h = 200, ton = "#9db4c4" }: { x: number; h?: number; ton?: string }) {
  return (
    <g fill={ton}>
      <rect x={x - 5} y={-h * 0.4} width="10" height={h * 0.4} />
      <ellipse cx={x} cy={-h * 0.66} rx={h * 0.23} ry={h * 0.36} />
    </g>
  );
}
export function Tanne({ x, h = 260, ton = "#1b3a57" }: { x: number; h?: number; ton?: string }) {
  return (
    <g fill={ton}>
      {[0, 1, 2].map((i) => (
        <Fragment key={i}>
          <path d={`M${x}-${h - i * h * 0.24} l${h * (0.12 + i * 0.05)} ${h * 0.34} h-${h * (0.24 + i * 0.1)}z`} />
        </Fragment>
      ))}
      <rect x={x - 5} y={-h * 0.2} width="10" height={h * 0.2} />
    </g>
  );
}
