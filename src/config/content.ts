export interface RatgeberMeta {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  kicker: string;
  dateModified: string;
  readingMinutes: number;
}

export const RATGEBER: RatgeberMeta[] = [
  {
    slug: 'aerodynamik-langstrecke',
    title: 'Aerodynamik auf der Langstrecke: Warum die Stirnfläche über die E-Auto-Reichweite entscheidet',
    shortTitle: 'Aerodynamik & Langstrecke',
    description:
      'Physik verständlich: Wie Luftwiderstand, Stirnfläche und Tempo den Verbrauch eines E-Auto-Gespanns bestimmen – mit Rechenbeispiel, Diagramm und Praxistipps für 80, 90 und 100 km/h.',
    kicker: 'Physik & Reichweite',
    dateModified: '2026-11-30',
    readingMinutes: 9,
  },
  {
    slug: 'v2l-technik-camping',
    title: 'V2L-Technik beim Camping: Wohnwagen sicher aus dem Elektroauto versorgen',
    shortTitle: 'V2L-Technik beim Camping',
    description:
      'Vehicle-to-Load erklärt: Leistungsgrenzen, IT-Netz und Schutztrennung, warum ein galvanisch getrennter Lader Pflicht ist und wie V2L, V2H und V2G sich unterscheiden.',
    kicker: 'Elektrik & Sicherheit',
    dateModified: '2026-11-30',
    readingMinutes: 8,
  },
  {
    slug: 'wohnwagen-autarkie-ladebooster',
    title: 'Wohnwagen-Autarkie mit LiFePO4 und Ladebooster: So planen Sie Ihr Energiebudget',
    shortTitle: 'Autarkie & Ladebooster',
    description:
      'Von der Verbraucherliste zur Batteriegröße: LiFePO4-Dimensionierung, DC-DC-Ladebooster an der 13-poligen Steckdose, V2L-Nachladen und der gasfreie Wohnwagen ohne G-607-Prüfung.',
    kicker: 'Energie & Planung',
    dateModified: '2026-11-30',
    readingMinutes: 8,
  },
  {
    slug: 'e-autos-anhaengelasten',
    title: 'Elektroautos mit mindestens 1.800 kg Anhängelast: Marktübersicht Ende 2026',
    shortTitle: 'E-Autos ab 1.800 kg Anhängelast',
    description:
      'Welche Elektroautos ziehen 1.800 bis 3.500 kg? Filterbare Tabelle mit Akku, Verbrauch, V2L/V2H/V2G-Status, BiDi-Ökosysteme in Deutschland und vier Prüfschritte vor dem Kauf.',
    kicker: 'Marktübersicht',
    dateModified: '2026-11-30',
    readingMinutes: 10,
  },
];

export const RATGEBER_BY_SLUG: Record<string, RatgeberMeta> = Object.fromEntries(
  RATGEBER.map((r) => [r.slug, r])
);

export const RECHNER = [
  {
    href: '/rechner/reichweite',
    title: 'Reichweitenrechner',
    description: 'Verbrauch und Etappenlänge Ihres E-Auto-Gespanns bei 80, 90 oder 100 km/h.',
  },
  {
    href: '/rechner/autarkie-v2l',
    title: 'Autarkie- & V2L-Rechner',
    description: 'Wie viele Tage reicht der LiFePO4-Speicher – und wie schnell lädt V2L nach?',
  },
  {
    href: '/rechner/wohnwagen-finder',
    title: 'Wohnwagen-Finder',
    description: 'Fünf Fragen, eine Empfehlung: passender Caravan und Autarkie-Paket für Ihr E-Auto.',
  },
] as const;

export const MAIN_NAV = [
  { href: '/wohnwagen', label: 'Wohnwagen' },
  { href: '/rechner/reichweite', label: 'Rechner' },
  { href: '/ratgeber', label: 'Ratgeber' },
  { href: '/ratgeber/e-autos-anhaengelasten', label: 'E-Autos ≥ 1.800 kg' },
] as const;
