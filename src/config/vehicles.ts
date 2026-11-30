export type VehicleSlug =
  | 'mini-freestyle-270'
  | 'mini-freestyle-300'
  | 'mini-freestyle-442'
  | 'beauer-x4';

export interface VehicleDimensions {
  totalLengthM: number | null;
  bodyLengthDrivingM: number;
  bodyLengthLivingM: number;
  widthDrivingM: number;
  widthLivingM: number;
  heightDrivingM: number;
  interiorHeightM: number;
  /** Modellierte Stirnflächen-Zunahme delta(cw * A) in m^2 hinter einem typischen E-SUV */
  deltaCwA: number;
  frontalAreaBoxM2: number;
}

export interface VehicleWeights {
  curbWeightKg: number;
  maxWeightKg: number;
  optionalMaxWeightKg?: number;
  payloadKg: number;
  /** Tempo-100-X-Faktor gem. 9. AusnVO zur StVO (0.8 ohne AKS, 1.0 mit AKS 3004 / Stabilisator) */
  tempo100Factor: number;
}

export interface VehiclePackageOption {
  id: string;
  name: string;
  priceEur: number;
  isPriceVisible: boolean;
  weightKg: number;
  isStandard?: boolean;
  description: string;
}

export interface VehicleModel {
  slug: VehicleSlug;
  brand: 'Trigano Mini Freestyle' | 'Beauer';
  name: string;
  shortName: string;
  tagline: string;
  mechanism: 'hubdach' | 'teleskop';
  sleeps: number;
  bedDimensions: string;
  basePriceEur: number;
  isPriceVisible: boolean;
  priceLabelFallback: string;
  dimensions: VehicleDimensions;
  weights: VehicleWeights;
  highlights: string[];
  seriesEquipment: string[];
  manufacturerPackages: VehiclePackageOption[];
  evCompatibilityNote: string;
  heroImage: string;
  drivingStateImage: string;
  livingStateImage: string;
  faqs: { question: string; answer: string }[];
}

export const VEHICLES: Record<VehicleSlug, VehicleModel> = {
  'mini-freestyle-270': {
    slug: 'mini-freestyle-270',
    brand: 'Trigano Mini Freestyle',
    name: 'Mini Freestyle 270',
    shortName: 'Freestyle 270',
    tagline: 'Ultraleichter Hubdach-Caravan für kompakte E-Autos ab 750 kg Anhängelast',
    mechanism: 'hubdach',
    sleeps: 2,
    bedDimensions: '140 × 190 cm (umbaubare Sitzgruppe)',
    basePriceEur: 14990,
    isPriceVisible: true,
    priceLabelFallback: 'Preis auf Anfrage',
    dimensions: {
      totalLengthM: 3.95,
      bodyLengthDrivingM: 2.99,
      bodyLengthLivingM: 2.99,
      widthDrivingM: 2.03,
      widthLivingM: 2.03,
      heightDrivingM: 1.98,
      interiorHeightM: 1.87,
      deltaCwA: 0.48,
      frontalAreaBoxM2: 3.41,
    },
    weights: {
      curbWeightKg: 566,
      maxWeightKg: 750,
      optionalMaxWeightKg: 1200,
      payloadKg: 184,
      tempo100Factor: 0.8,
    },
    highlights: [
      'Unter 2,00 m Fahrhöhe (DIN-Garagenmaß & reduzierte Mautkosten in Frankreich)',
      'Ab 750 kg zGG – auch für E-Autos mit geringer Anhängelast legal ziehbar',
      'Nur 566 kg Leergewicht bei hagelfestem GfK-Polyesterdach und XPS-Dämmung',
      '7 Jahre Dichtigkeitsgarantie über CarWo Dresden',
    ],
    seriesEquipment: [
      '85-Liter-Kühlschrank (3-Wege 12V / 230V / Gas)',
      '2-flammiger Edelstahlkocher & Spülbecken',
      'Große Hecktür (ca. 120 × 94 cm) für leichten Zugang',
      'Drehstabfeder-Einzelradaufhängung mit Stoßdämpfern & Rückfahrautomatik',
      'LED-Innenbeleuchtung und 230V-Steckdosen',
    ],
    manufacturerPackages: [
      {
        id: 'safety-270',
        name: 'Safety Paket (AKS 3004 Antischlingerkupplung + Ersatzrad)',
        priceEur: 1500,
        isPriceVisible: true,
        weightKg: 31,
        description: 'Verbessert die Fahrstabilität und ermöglicht Faktor 1,0 für Tempo 100.',
      },
      {
        id: 'shower-270',
        name: 'Shower Paket (45L Frischwasser, 30L Abwasser, Warmwasser, Außendusche)',
        priceEur: 2000,
        isPriceVisible: true,
        weightKg: 23,
        description: 'Komplette Nass- und Warmwasserversorgung inklusive Handdusche.',
      },
      {
        id: 'cosy-270',
        name: 'Cosy Paket (Serviceklappe 75×30 cm, Fliegengittertür, Batteriekasten)',
        priceEur: 3000,
        isPriceVisible: true,
        weightKg: 25,
        description: 'Optimale Vorbereitung für unseren LiFePO4- und V2L-Autarkie-Ausbau.',
      },
      {
        id: 'arctic-270',
        name: 'Arctic Paket (Isolieraufsatz & Gasheizung 2200)',
        priceEur: 1500,
        isPriceVisible: true,
        weightKg: 17,
        description: 'Wärmedämmung und Heizung für kühle Jahreszeiten.',
      },
    ],
    evCompatibilityNote:
      'Ideal für E-Autos mit 750–1.000 kg Anhängelast sowie Klasse-B-Führerschein ohne B96 (750-kg-Anhängerregelung).',
    heroImage: '/images/vehicles/mini-freestyle-270-hero.webp',
    drivingStateImage: '/images/vehicles/mini-freestyle-270-driving.webp',
    livingStateImage: '/images/vehicles/mini-freestyle-270-living.webp',
    faqs: [
      {
        question: 'Darf ich den Mini Freestyle 270 mit einem E-Auto mit nur 750 kg Anhängelast ziehen?',
        answer:
          'Ja. In der 750-kg-Ausführung wiegt der Mini Freestyle 270 leer nur 566 kg und passt zu Elektroautos mit 750 kg gebremster Anhängelast.',
      },
      {
        question: 'Brauche ich für den Mini Freestyle 270 den B96-Führerschein?',
        answer:
          'Nein. Anhänger bis 750 kg zulässiges Gesamtgewicht dürfen mit der normalen Fahrerlaubnis Klasse B gezogen werden, solange das Zugfahrzeug maximal 3,5 Tonnen zGG hat.',
      },
    ],
  },

  'mini-freestyle-300': {
    slug: 'mini-freestyle-300',
    brand: 'Trigano Mini Freestyle',
    name: 'Mini Freestyle 300',
    shortName: 'Freestyle 300',
    tagline: 'Der aerodynamische Allrounder mit elektrischem Hubdach & optionalem Bike-Transport',
    mechanism: 'hubdach',
    sleeps: 2,
    bedDimensions: '190 × 186 cm (oder zwei getrennte Einzelbetten)',
    basePriceEur: 16990,
    isPriceVisible: true,
    priceLabelFallback: 'Preis auf Anfrage',
    dimensions: {
      totalLengthM: 4.42,
      bodyLengthDrivingM: 3.47,
      bodyLengthLivingM: 3.47,
      widthDrivingM: 2.03,
      widthLivingM: 2.03,
      heightDrivingM: 1.98,
      interiorHeightM: 1.92,
      deltaCwA: 0.50,
      frontalAreaBoxM2: 3.41,
    },
    weights: {
      curbWeightKg: 659,
      maxWeightKg: 750,
      optionalMaxWeightKg: 1200,
      payloadKg: 91,
      tempo100Factor: 0.8,
    },
    highlights: [
      'Ca. 1,98 m Fahrhöhe & 2,03 m Breite – niedriger Windwiderstand hinter E-SUVs',
      'Elektrische Dachaufstellhilfe EASY TOP serienmäßig',
      'Als 750-kg-Leichtgewicht oder bis 1.200 kg zGG (Sport Edition 21.990 €) konfigurierbar',
      'Große Liegefläche (190 × 186 cm) bzw. Einzelbett-Option plus breite Hecktür',
    ],
    seriesEquipment: [
      'Elektrische Dachaufstellhilfe EASY TOP',
      '85-Liter-3-Wege-Kühlschrank, 2-Flammen-Kocher & Spüle',
      'Flexible LED-Leselampen mit integriertem USB-Anschluss',
      'GFK-Polyesterwände & -Dach, Kombirollos',
      'Verstärkte Deichsel & Einzelradaufhängung mit Stoßdämpfern',
    ],
    manufacturerPackages: [
      {
        id: 'safety-300',
        name: 'Safety Paket (AKS 3004 + Ersatzrad)',
        priceEur: 1500,
        isPriceVisible: true,
        weightKg: 31,
        description: 'Bei Sport Edition 300 serienmäßig; ermöglicht Tempo-100-Faktor 1,0.',
      },
      {
        id: 'shower-300',
        name: 'Shower Paket (Warmwasser, Dusche, 45L/30L Tanks)',
        priceEur: 2000,
        isPriceVisible: true,
        weightKg: 23,
        description: 'Vollwertige Sanitär- und Warmwasserausstattung.',
      },
      {
        id: 'cosy-300',
        name: 'Cosy Paket (Serviceklappe, Fliegengittertür, Batteriekasten)',
        priceEur: 3000,
        isPriceVisible: true,
        weightKg: 25,
        description: 'Vorbereitung für unseren CarWo-Autarkie- und V2L-Umbau.',
      },
      {
        id: 'bike-rail-300',
        name: 'Fahrrad- oder Motorradtransportschiene (innen)',
        priceEur: 0,
        isPriceVisible: false,
        weightKg: 17,
        description: 'Transport von Fahrrädern im windgeschützten Innenraum (16–18 kg).',
      },
    ],
    evCompatibilityNote:
      'Praxistipp für E-Auto-Fahrer: Der optionale Fahrradtransport im Innenraum vermeidet Luftverwirbelungen am Heckträger und spart Energie auf der Autobahn.',
    heroImage: '/images/vehicles/mini-freestyle-300-hero.webp',
    drivingStateImage: '/images/vehicles/mini-freestyle-300-driving.webp',
    livingStateImage: '/images/vehicles/mini-freestyle-300-living.webp',
    faqs: [
      {
        question: 'Welchen Vorteil bietet der Mini Freestyle 300 für E-Bikes gegenüber Heckträgern?',
        answer:
          'Optionale Transportschienen erlauben die Mitnahme im windgeschützten Innenraum. Da laut ADAC-Messungen bereits ein Heckfahrradträger am E-Auto rund 8 % Mehrverbrauch erzeugt, hält der Innentransport die Aerodynamik sauber.',
      },
      {
        question: 'Wie viel Zuladung bleibt bei 750 kg gegenüber 1.200 kg zGG?',
        answer:
          'Bei 750 kg zGG und 659 kg Leergewicht bleiben 91 kg Zuladung; wer größere Autarkie-Pakete, Wasser und Fahrräder mitnimmt, wählt die Sport Edition bis 1.200 kg zGG.',
      },
    ],
  },

  'mini-freestyle-442': {
    slug: 'mini-freestyle-442',
    brand: 'Trigano Mini Freestyle',
    name: 'Mini Freestyle Exclusive Line 442',
    shortName: 'Exclusive Line 442',
    tagline: 'Das aerodynamische Raumwunder mit festen Einzelbetten & Kingsize-Option',
    mechanism: 'hubdach',
    sleeps: 3,
    bedDimensions: '2 feste Einzelbetten (umbaubar zum Kingsize-Bett) + 1 Sitzgruppen-Bett',
    basePriceEur: 24990,
    isPriceVisible: true,
    priceLabelFallback: 'Preis auf Anfrage',
    dimensions: {
      totalLengthM: 5.91,
      bodyLengthDrivingM: 4.88,
      bodyLengthLivingM: 4.88,
      widthDrivingM: 2.03,
      widthLivingM: 2.03,
      heightDrivingM: 2.00,
      interiorHeightM: 1.92,
      deltaCwA: 0.56,
      frontalAreaBoxM2: 3.45,
    },
    weights: {
      curbWeightKg: 925,
      maxWeightKg: 1050,
      payloadKg: 125,
      tempo100Factor: 1.0,
    },
    highlights: [
      'Trotz 5,91 m Gesamtlänge nur ca. 2,00 m Fahrhöhe & 2,03 m Breite',
      'Nur 1.050 kg zGG – passend für VW ID.4/ID.7, Tesla Model Y, Škoda Enyaq & Ioniq 5 (84 kWh)',
      'Safety Paket (AKS 3004) und Shower Paket (Warmwasser & Dusche) bereits serienmäßig',
      'Feste Einzelbetten im Bug ohne täglichen Bettenumbau',
    ],
    seriesEquipment: [
      'Safety Paket Serie: AKS 3004 Antischlingerkupplung & Ersatzrad',
      'Shower Paket Serie: Warmwasser, Duscheinrichtung, 45L Frisch- & 30L Abwasser, Außendusche',
      'Elektrische Dachaufstellhilfe EASY TOP',
      '3-Flammen-Edelstahlkocher & 85-L-Kühlschrank',
      'Verstärktes GfK-Polyesterdach & Einzelradaufhängung',
    ],
    manufacturerPackages: [
      {
        id: 'safety-442',
        name: 'Safety Paket (AKS 3004 + Ersatzrad)',
        priceEur: 0,
        isPriceVisible: true,
        weightKg: 31,
        isStandard: true,
        description: 'Bereits ab Werk in der Exclusive Line 442 enthalten.',
      },
      {
        id: 'shower-442',
        name: 'Shower Paket (Warmwasser, Dusche, 45L/30L Tanks)',
        priceEur: 0,
        isPriceVisible: true,
        weightKg: 23,
        isStandard: true,
        description: 'Bereits ab Werk in der Exclusive Line 442 enthalten.',
      },
      {
        id: 'cosy-442',
        name: 'Cosy Paket (Serviceklappe 75×30 cm, Fliegengittertür, Batteriekasten, TV-Halter)',
        priceEur: 3000,
        isPriceVisible: true,
        weightKg: 25,
        description: 'Empfohlene Basis für 200-Ah-LiFePO4-Autarkiesysteme.',
      },
    ],
    evCompatibilityNote:
      'Mit 1.050 kg zGG bleibt der 442 innerhalb der 1.200–1.800 kg Anhängelast vieler Mittelklasse-E-Autos und profitiert von der schmalen 2,03-m-Stirnfläche.',
    heroImage: '/images/vehicles/mini-freestyle-442-hero.webp',
    drivingStateImage: '/images/vehicles/mini-freestyle-442-driving.webp',
    livingStateImage: '/images/vehicles/mini-freestyle-442-living.webp',
    faqs: [
      {
        question: 'Warum verbraucht der längere Mini Freestyle 442 kaum mehr Strom als kompaktere Modelle?',
        answer:
          'Auf der Autobahn dominiert die Stirnfläche (2,03 × 2,00 m) den Luftwiderstand, nicht die Aufbaulänge. Eine schmale, niedrige Silhouette verhindert den Bremsfallschirm-Effekt klassischer 2,60 m hoher Wohnwagen.',
      },
    ],
  },

  'beauer-x4': {
    slug: 'beauer-x4',
    brand: 'Beauer',
    name: 'Beauer X4 Teleskop-Wohnwagen',
    shortName: 'Beauer X4',
    tagline: 'Die Teleskop-Innovation: Ultrakompakt im Fahrbetrieb, dreifache Wohnfläche per Knopfdruck',
    mechanism: 'teleskop',
    sleeps: 4,
    bedDimensions: 'Separates Schlafzimmer (140 × 200 cm, opt. 160 × 200 cm) + Sitzbankbett (130 × 220 cm)',
    basePriceEur: 39990,
    isPriceVisible: true,
    priceLabelFallback: 'Preis auf Anfrage',
    dimensions: {
      totalLengthM: null,
      bodyLengthDrivingM: 3.85,
      bodyLengthLivingM: 4.60,
      widthDrivingM: 2.00,
      widthLivingM: 2.65,
      heightDrivingM: 1.95,
      interiorHeightM: 1.95,
      deltaCwA: 0.52,
      frontalAreaBoxM2: 3.30,
    },
    weights: {
      curbWeightKg: 1200,
      maxWeightKg: 1350,
      payloadKg: 150,
      tempo100Factor: 1.0,
    },
    highlights: [
      'Geschlossen nur 3,85 m lang, 2,00 m breit und 1,95 m hoch – so schmal wie ein Pkw',
      'Fährt per Knopfdruck elektrisch in 60 Sekunden auf 4,60 × 2,65 m aus (dreifache Wohnfläche)',
      '100-Ah-Lithium-Batterie & 12V/220V-Kompressorkühlschrank (91/130 L) serienmäßig',
      'Preisträger des Concours Lépine in Paris – vollwertige 4-Personen-Aufteilung mit Bad',
    ],
    seriesEquipment: [
      'AL-KO-Fahrgestell mit AL-KO-Stabilisator & Stoßdämpfern',
      '100-Ah-Lithium-Batterie & Multifunktions-Bedienfeld ab Werk',
      'Elektrisches Teleskop-System (2 Module, 60 Sek. Ausfahrzeit)',
      'Kompressorkühlschrank 12V/220V (130 L bzw. 91 L), 6L Warmwasserbereiter (12V/220V)',
      '55-L-Wassertank, Kassettentoilette, Dusche (70×70 cm bzw. Kabine 70×120 cm), Außendusche',
    ],
    manufacturerPackages: [
      {
        id: 'dometic-ac-x4',
        name: 'Dometic Umkehrklimaanlage (Heizen & Kühlen, im Fahrgestell integriert)',
        priceEur: 0,
        isPriceVisible: false,
        weightKg: 28,
        description: 'Kann auf Reisen flexibel über Landstrom oder ein geeignetes V2L-Setup betrieben werden.',
      },
      {
        id: 'mover-x4',
        name: 'Ferngesteuerter Doppel-Mover',
        priceEur: 0,
        isPriceVisible: false,
        weightKg: 32,
        description: 'Komfortables Rangieren bei 1.350 kg zGG.',
      },
      {
        id: 'solar-x4',
        name: 'Flexibles Solarmodul 100 W & Set für verstärkte Isolierung',
        priceEur: 0,
        isPriceVisible: false,
        weightKg: 12,
        description: 'Erhöht Autarkie und Dämmung durch aufblasbare Dichtung.',
      },
    ],
    evCompatibilityNote:
      'Für Familien mit 1.500–1.800 kg E-Auto-Anhängelast (z. B. Ioniq 5 84 kWh, Kia EV6, Tesla Model Y, ID.7 AWD): im Fahrbetrieb 1,95 m niedrig, am Ziel 2,65 m breit.',
    heroImage: '/images/vehicles/beauer-x4-hero.webp',
    drivingStateImage: '/images/vehicles/beauer-x4-driving.webp',
    livingStateImage: '/images/vehicles/beauer-x4-living.webp',
    faqs: [
      {
        question: 'Wie funktioniert der Beauer X4 beim Camping am Zielort?',
        answer:
          'Im Fahrbetrieb misst der Aufbau 3,85 × 2,00 × 1,95 m. Am Stellplatz halten Sie den Bedienknopf an der Rückseite 60 Sekunden gedrückt – elektrische Zylinder fahren die zwei Module auf 4,60 × 2,65 m aus.',
      },
      {
        question: 'Reicht die Anhängelast meines E-Autos für den Beauer X4?',
        answer:
          'Mit 1.350 kg zulässigem Gesamtgewicht passt der Beauer X4 hinter gängige Langstrecken-E-Autos wie Tesla Model Y (1.600 kg), Hyundai Ioniq 5 mit großer Batterie (1.600 kg) oder Kia EV6 (bis 1.800 kg).',
      },
    ],
  },
};

export const VEHICLE_LIST: VehicleModel[] = Object.values(VEHICLES);
