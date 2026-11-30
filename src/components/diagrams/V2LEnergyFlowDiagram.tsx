function Node({ x, y, w, title, sub, tone = 'ink' }: { x: number; y: number; w: number; title: string; sub: string; tone?: 'ink' | 'volt' | 'air' }) {
  const bg = tone === 'volt' ? '#d4ff3a' : tone === 'air' ? '#5ce1e6' : '#0b1215';
  const fg = tone === 'ink' ? '#f5f7f6' : '#0b1215';
  return (
    <g>
      <rect x={x} y={y} width={w} height={64} rx={12} fill={bg} />
      <text x={x + w / 2} y={y + 27} textAnchor="middle" fontSize="13.5" fontWeight={700} fill={fg} fontFamily="var(--font-display)">
        {title}
      </text>
      <text x={x + w / 2} y={y + 46} textAnchor="middle" fontSize="11" fill={fg} opacity={0.8}>
        {sub}
      </text>
    </g>
  );
}

function Arrow({ d, label, lx = 0, ly = 0, dashed }: { d: string; label?: string; lx?: number; ly?: number; dashed?: boolean }) {
  return (
    <g>
      <path d={d} fill="none" stroke="#2a3a42" strokeWidth={2.2} markerEnd="url(#arrow)" strokeDasharray={dashed ? '6 5' : undefined} />
      {label && (
        <text x={lx} y={ly} textAnchor="middle" fontSize="11" fill="#2a3a42" fontFamily="var(--font-mono)">
          {label}
        </text>
      )}
    </g>
  );
}

export function V2LEnergyFlowDiagram() {
  return (
    <figure className="w-full">
      <svg viewBox="0 0 700 330" role="img" aria-labelledby="v2l-title v2l-desc" className="h-auto w-full">
        <title id="v2l-title">Energiefluss V2L-Autarkie im Wohnwagen</title>
        <desc id="v2l-desc">
          Der Fahrakku des Elektroautos speist über V2L eine 230-Volt-Steckdose. Ein galvanisch getrennter AC-DC-Lader im
          Wohnwagen lädt die LiFePO4-Batterie, die 12-Volt-Verbraucher versorgt. Während der Fahrt lädt zusätzlich ein
          DC-DC-Booster über die 13-polige Anhängersteckdose.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#2a3a42" />
          </marker>
        </defs>
        <rect x="8" y="8" width="210" height="314" rx="16" fill="none" stroke="#c9d5d3" strokeDasharray="4 4" />
        <text x="22" y="32" fontSize="11" fontWeight={600} letterSpacing="1.5" fill="#5b6d75">
          ELEKTROAUTO
        </text>
        <rect x="250" y="8" width="442" height="314" rx="16" fill="none" stroke="#c9d5d3" strokeDasharray="4 4" />
        <text x="264" y="32" fontSize="11" fontWeight={600} letterSpacing="1.5" fill="#5b6d75">
          WOHNWAGEN
        </text>

        <Node x={28} y={56} w={170} title="Fahrakku 400/800 V" sub="z. B. 77–110 kWh" tone="air" />
        <Node x={28} y={156} w={170} title="V2L-Ausgang 230 V" sub="max. ca. 3,6 kW, IT-Netz" />
        <Node x={28} y={248} w={170} title="12-V-Bordnetz" sub="13-pol. Pin 9 / 10 / 11" />

        <Node x={290} y={156} w={180} title="AC-DC-Lader 30–50 A" sub="galvanisch getrennt" />
        <Node x={290} y={248} w={180} title="DC-DC-Booster 15–25 A" sub="nur bei Zündung an" />
        <Node x={500} y={200} w={170} title="LiFePO4 100–300 Ah" sub="1,2–3,5 kWh nutzbar" tone="volt" />
        <Node x={500} y={56} w={170} title="12-V-Verbraucher" sub="Kühlbox, Licht, Pumpe" />

        <Arrow d="M 113 120 L 113 152" />
        <Arrow d="M 198 188 L 286 188" label="230 V AC" lx={242} ly={178} />
        <Arrow d="M 198 280 L 286 280" label="12–14 V" lx={242} ly={270} dashed />
        <Arrow d="M 470 188 Q 488 188 496 214" label="~400–660 W" lx={470} ly={150} />
        <Arrow d="M 470 280 Q 488 280 496 250" dashed />
        <Arrow d="M 585 200 L 585 124" label="12 V DC" lx={628} ly={166} />
      </svg>
      <figcaption className="mt-3 text-sm text-slate">
        Durchgezogen: Nachladen am Stellplatz über V2L. Gestrichelt: Laden während der Fahrt über den DC-DC-Booster. Die
        galvanische Trennung im Lader ist der entscheidende Sicherheitsbaustein.
      </figcaption>
    </figure>
  );
}
