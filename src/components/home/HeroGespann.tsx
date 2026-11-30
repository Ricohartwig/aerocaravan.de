const FLOW = [
  'M -40 170 C 120 150, 220 120, 330 118 S 520 96, 640 96 S 820 104, 960 120',
  'M -40 205 C 120 190, 230 150, 340 146 S 520 128, 640 128 S 820 132, 960 146',
  'M -40 240 C 140 232, 250 196, 360 192 S 520 176, 640 176 S 820 178, 960 186',
  'M -40 130 C 140 112, 260 88, 380 80 S 560 66, 680 70 S 840 82, 960 92',
  'M -40 280 C 160 276, 300 262, 420 262 S 640 262, 760 262 S 880 262, 960 262',
];

export function HeroGespann() {
  return (
    <svg viewBox="0 0 920 340" className="h-auto w-full" role="img" aria-labelledby="hero-svg-title">
      <title id="hero-svg-title">Elektro-SUV mit Mini Freestyle Hubdach-Caravan im Windkanal-Profil</title>
      <defs>
        <linearGradient id="evBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3a42" />
          <stop offset="1" stopColor="#142026" />
        </linearGradient>
        <linearGradient id="cvBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5f7f6" />
          <stop offset="1" stopColor="#c9d5d3" />
        </linearGradient>
      </defs>

      <line x1="0" x2="920" y1="300" y2="300" stroke="#2a3a42" strokeWidth="2" />

      {/* Caravan: Mini Freestyle 300 im Fahrzustand */}
      <g>
        <path d="M 470 286 L 380 276" stroke="#5b6d75" strokeWidth="7" strokeLinecap="round" />
        <rect x="470" y="140" width="330" height="140" rx="30" fill="url(#cvBody)" />
        <rect x="470" y="226" width="330" height="9" fill="#d4ff3a" />
        <rect x="520" y="166" width="96" height="44" rx="10" fill="#142026" />
        <rect x="738" y="160" width="40" height="64" rx="8" fill="#142026" opacity="0.5" />
        <circle cx="650" cy="282" r="22" fill="#0b1215" stroke="#5b6d75" strokeWidth="6" />
      </g>

      {/* E-SUV */}
      <g>
        <path
          d="M 40 286 L 40 214 Q 44 196 70 190 L 140 180 Q 176 140 210 128 L 300 124 Q 336 126 358 160 L 372 196 Q 386 202 388 222 L 388 286 Z"
          fill="url(#evBody)"
          stroke="#5ce1e6"
          strokeWidth="1.5"
        />
        <path d="M 162 182 Q 190 146 214 140 L 254 138 L 254 182 Z" fill="#0b1215" opacity="0.85" />
        <path d="M 266 138 L 300 138 Q 326 140 344 182 L 266 182 Z" fill="#0b1215" opacity="0.85" />
        <rect x="372" y="206" width="14" height="8" rx="3" fill="#ff6b35" />
        <rect x="42" y="204" width="20" height="6" rx="3" fill="#f5f7f6" />
        <circle cx="110" cy="284" r="28" fill="#0b1215" stroke="#5b6d75" strokeWidth="7" />
        <circle cx="318" cy="284" r="28" fill="#0b1215" stroke="#5b6d75" strokeWidth="7" />
      </g>

      {FLOW.map((d, i) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={i === 1 ? '#d4ff3a' : '#5ce1e6'}
          strokeWidth={i === 1 ? 2.4 : 1.6}
          strokeLinecap="round"
          opacity={0.75}
          className="airflow-line"
          style={{ animationDelay: `${i * -1.3}s`, animationDuration: `${6 + i * 0.7}s` }}
        />
      ))}

      <g fontFamily="var(--font-mono)" fontSize="12" fill="#c9d5d3">
        <line x1="820" x2="820" y1="140" y2="300" stroke="#5b6d75" strokeDasharray="3 4" />
        <text x="828" y="224">1,98 m</text>
        <line x1="400" x2="400" y1="124" y2="300" stroke="#5b6d75" strokeDasharray="3 4" />
        <text x="404" y="118">1,65 m</text>
      </g>
    </svg>
  );
}
