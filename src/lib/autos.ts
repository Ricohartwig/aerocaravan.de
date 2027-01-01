export type V2L = "ja" | "mj27" | "nein" | "pruefen";
export type Variante = { name: string; al: number };
export type Auto = {
  slug: string;
  marke: string;
  modell: string;
  varianten: Variante[];
  stuetzlast?: number;
  v2l: V2L;
  v2lText: string;
  /** Eigene Landingpage */
  seite?: { intro: string[]; tipp: string; frage: { f: string; a: string } };
};

const KIA_V2L = "Bis 3,6 kW über den V2L-Adapter am Ladeanschluss.";
const VW_V2L = "Ab Modelljahr 2027 mit ID. Software 6.0 bis 3,6 kW. Für ältere Fahrzeuge ist kein Update bestätigt.";
const SKODA_V2L = "Bei neueren Fahrzeugen rund 3,6 kW, abhängig von Modelljahr und Software.";
const CHECK = "Je nach Ausstattung und Modelljahr verschieden. Frag dein Autohaus oder schick uns die Fahrgestellnummer.";

/**
 * Gebremste Anhängelasten: ADAC Autokatalog, Stand Oktober 2026 (zusammengestellt von
 * ecampinglotse.de), ergänzt um GoingElectric (Škoda) und electrive (Kia EV5 FWD).
 * Akkugröße und Feld F.2 trägt der Besucher selbst ein, sie hängen am einzelnen Fahrzeug.
 */
export const AUTOS: Auto[] = [
  {
    slug: "skoda-elroq", marke: "Škoda", modell: "Elroq", stuetzlast: 75, v2l: "mj27", v2lText: SKODA_V2L,
    varianten: [
      { name: "Elroq 60", al: 1000 },
      { name: "Elroq 85", al: 1800 },
      { name: "Elroq 85x", al: 1800 },
    ],
    seite: {
      intro: [
        "Beim Elroq entscheidet der Akku über den Wohnwagen: Der 60er zieht gebremst 1.000 kg, der 85er 1.800 kg. Mit dem 85er steht dir unser ganzes Programm offen, vom Mini Freestyle bis zum Beauer X4.",
        "Der Elroq ist rund 1,63 m hoch. Ein Mini Freestyle mit 1,98 m ragt nur gut 30 cm darüber hinaus, ein üblicher Wohnwagen fast einen Meter.",
      ],
      tipp: "Mit dem Elroq 60 nimmst du den Mini Freestyle 270, 290 oder 320 und bleibst beim tatsächlichen Gewicht unter 1.000 kg. Mit dem Elroq 85 lohnt sich der 320 mit 1.200 kg Auflastung.",
      frage: { f: "Darf der Škoda Elroq 60 einen Wohnwagen ziehen?", a: "Ja, gebremst bis 1.000 kg. Mini Freestyle 270, 290 und 320 passen, der Beauer X4 mit 1.350 kg nicht." },
    },
  },
  {
    slug: "skoda-enyaq", marke: "Škoda", modell: "Enyaq", stuetzlast: 88, v2l: "mj27", v2lText: SKODA_V2L,
    varianten: [
      { name: "Enyaq 60", al: 1000 },
      { name: "Enyaq 85x", al: 2000 },
      { name: "Enyaq RS", al: 2200 },
      { name: "Enyaq iV 80 (bis 2024)", al: 1000 },
    ],
    seite: {
      intro: [
        "Beim Enyaq ist die Spanne besonders groß. Aktuelle Allradmodelle dürfen bis zu 2.000 kg ziehen, der RS sogar 2.200 kg.",
        "Vorsicht bei gebrauchten Enyaq: Viele iV 60 und iV 80 sind nur für 1.000 bis 1.200 kg freigegeben. Der Wert steht im Fahrzeugschein unter O.1.",
      ],
      tipp: "Für Enyaq 85x und RS ist die Anhängelast kein Thema mehr, die Reichweite schon. Hier spielt ein flacher Wohnwagen seinen Vorteil am stärksten aus.",
      frage: { f: "Wie viel darf ein älterer Škoda Enyaq iV 80 ziehen?", a: "Je nach Antrieb und Baujahr meist 1.000 bis 1.200 kg gebremst. Dafür passen Mini Freestyle 270, 290 und 320." },
    },
  },
  {
    slug: "tesla-model-y", marke: "Tesla", modell: "Model Y", stuetzlast: 100, v2l: "nein",
    v2lText: "Die in Europa verkauften Model Y geben laut Marktübersicht vom Dezember 2026 keinen 230-V-Strom ab.",
    varianten: [
      { name: "Model Y Standard, Hinterradantrieb", al: 1600 },
      { name: "Model Y Premium", al: 1600 },
    ],
    seite: {
      intro: [
        "Das Model Y zieht 1.600 kg und ist damit für jeden Wohnwagen in unserem Programm geeignet. Es ist auch das Auto, mit dem CARAVANING und promobil im März 2026 gemessen haben, wie stark Höhe und Form den Verbrauch treiben.",
        "Mit einem 2,59 m hohen Wohnwagen brauchte es dort 39,0 kWh je 100 km bei Tempo 80 und 53,3 kWh bei Tempo 100. Fahren mit Tempo 85 bis 90 und ein flacher Aufbau sind deshalb die zwei besten Mittel für lange Etappen.",
      ],
      tipp: "Weil das Model Y keinen Strom nach außen abgibt, bringt dein Wohnwagen seine Energie selbst mit. E-Autark mit 200 Ah Lithium und Solar ist dafür das passende Paket.",
      frage: { f: "Kann ich meinen Wohnwagen am Tesla Model Y mit Strom versorgen?", a: "Nicht mit 230 Volt aus dem Auto, denn europäische Model Y haben kein V2L. Ein eigener Lithium-Akku mit Wechselrichter und Solar im Wohnwagen löst das." },
    },
  },
  {
    slug: "tesla-model-3", marke: "Tesla", modell: "Model 3", stuetzlast: 100, v2l: "nein",
    v2lText: "Die in Europa verkauften Model 3 geben laut Marktübersicht vom Dezember 2026 keinen 230-V-Strom ab.",
    varianten: [
      { name: "Model 3 Hinterradantrieb", al: 1000 },
      { name: "Model 3 Long Range", al: 1000 },
    ],
    seite: {
      intro: [
        "Das Model 3 darf 1.000 kg ziehen. Das reicht für jeden Mini Freestyle, solange er gepackt unter dieser Grenze bleibt.",
        "Die flache Limousine deckt vom Wohnwagen weniger ab als ein SUV. Umso mehr zählt, dass der Wohnwagen selbst niedrig bleibt.",
      ],
      tipp: "Der Mini Freestyle 270 ist hier unser Favorit. 594 kg fahrbereit lassen reichlich Abstand zu den 1.000 kg.",
      frage: { f: "Welcher Wohnwagen passt zum Tesla Model 3?", a: "Mini Freestyle 270, 290 und 320 passen. Silver 380 geht mit 1.000 kg Gesamtgewicht gerade noch, der Beauer X4 ist zu schwer." },
    },
  },
  {
    slug: "vw-id4", marke: "VW", modell: "ID.4 / ID.5", stuetzlast: 75, v2l: "mj27", v2lText: VW_V2L,
    varianten: [
      { name: "ID.4 mit Heckantrieb", al: 1000 },
      { name: "ID.4 4MOTION / GTX", al: 1800 },
    ],
    seite: {
      intro: [
        "Beim ID.4 trennt der Allradantrieb die Welten: 4MOTION und GTX ziehen bei aktuellen Modellen bis zu 1.800 kg, Hecktriebler je nach Motor 1.000 bis 1.200 kg.",
        "Ab Modelljahr 2027 kann der ID.4 mit der Software 6.0 auch Strom abgeben, bis zu 3,6 kW. Für ältere ID.4 hat VW kein Update bestätigt.",
      ],
      tipp: "Mit Heckantrieb sind die Mini Freestyle deine Klasse. Mit Allrad gehen auch Silver 442 und Beauer X4.",
      frage: { f: "Hat der VW ID.4 V2L?", a: "Ab Modelljahr 2027 mit ID. Software 6.0, bis zu 3,6 kW. Bei älteren Fahrzeugen versorgst du den Wohnwagen über Akku, Solar oder Landstrom." },
    },
  },
  {
    slug: "vw-id7-tourer", marke: "VW", modell: "ID.7 / ID.7 Tourer", stuetzlast: 75, v2l: "mj27", v2lText: VW_V2L,
    varianten: [
      { name: "ID.7 Pro", al: 1000 },
      { name: "ID.7 GTX 4MOTION", al: 1800 },
    ],
    seite: {
      intro: [
        "Der ID.7 Tourer ist ein Kombi für die lange Strecke. Als Pro zieht er ab 1.000 kg, als GTX mit Allrad 1.800 kg.",
        "Ein Kombi deckt vom Wohnwagen weniger ab als ein SUV. Deshalb lohnt sich hier ein Aufbau, der selbst niedrig bleibt.",
      ],
      tipp: "Ein ID.7 Pro und ein Mini Freestyle 320 unter 1.000 kg Ist-Gewicht: leicht, flach und trotzdem mit Einzelbetten.",
      frage: { f: "Wie viel darf der VW ID.7 Tourer ziehen?", a: "Laut ADAC Autokatalog je nach Variante 1.000 bis 1.800 kg gebremst. Der GTX mit Allrad hat den höchsten Wert." },
    },
  },
  {
    slug: "vw-id-buzz", marke: "VW", modell: "ID. Buzz", stuetzlast: 75, v2l: "ja",
    v2lText: "Ja, laut Marktübersicht mit rund 2 kW Dauerleistung und damit weniger als die anderen ID.-Modelle.",
    varianten: [
      { name: "ID. Buzz mit Heckantrieb", al: 1000 },
      { name: "ID. Buzz 4MOTION", al: 1800 },
    ],
    seite: {
      intro: [
        "Der ID. Buzz ist deutlich höher als ein SUV. Hinter ihm steht ein flacher Mini Freestyle besonders gut im Windschatten.",
        "Als Hecktriebler zieht er 1.000 kg, als 4MOTION bis 1.800 kg. Prüfe die Klasse B96, denn der Bus bringt viel eigenes Gewicht mit.",
      ],
      tipp: "Kinder im Buzz, Eltern im Wohnwagen: Mit Mini Freestyle 290 oder 320 wird aus dem Bus ein Zwei-Zimmer-Urlaub.",
      frage: { f: "Welchen Führerschein brauche ich für ID. Buzz und Wohnwagen?", a: "Mit einem 750-kg-Mini-Freestyle reicht Klasse B. Mit 1.200 kg Auflastung brauchst du meist B96, je nach Feld F.2 auch BE." },
    },
  },
  {
    slug: "hyundai-ioniq-5", marke: "Hyundai", modell: "Ioniq 5", stuetzlast: 100, v2l: "ja", v2lText: KIA_V2L,
    varianten: [
      { name: "Ioniq 5, 63 kWh", al: 750 },
      { name: "Ioniq 5, 84 kWh", al: 1600 },
    ],
    seite: {
      intro: [
        "Der Ioniq 5 ist der Klassiker unter den Strom-Lieferanten: Über V2L gibt er bis zu 3,6 kW ab, genug für Induktion, Kühlschrank und Kaffee nacheinander.",
        "Beim Ziehen zählt der Akku: Mit 63 kWh sind 750 kg erlaubt, mit 84 kWh 1.600 kg. Schau vor der Bestellung auf die Batterie, nicht nur auf die Ausstattung.",
      ],
      tipp: "Ioniq 5 mit großem Akku, Mini Freestyle 320 mit Auflastung und das Paket E-Ready: So kochst du abends auf Strom, den das Auto mittags geladen hat.",
      frage: { f: "Kann der Hyundai Ioniq 5 einen Wohnwagen mit Strom versorgen?", a: "Ja, über V2L mit bis zu 3,6 kW. Weil dieses Netz nicht geerdet ist, gehört ein geeigneter Schutzschalter wie ein PRCD-K dazwischen." },
    },
  },
  {
    slug: "kia-ev6", marke: "Kia", modell: "EV6", stuetzlast: 100, v2l: "ja", v2lText: KIA_V2L,
    varianten: [
      { name: "EV6, 63 kWh", al: 750 },
      { name: "EV6, 84 kWh", al: 1800 },
    ],
    seite: {
      intro: [
        "Mit 84-kWh-Akku zieht der EV6 bis zu 1.800 kg und liefert am Stellplatz 3,6 kW über V2L. Zugkraft und Strom in einem Auto.",
        "Der EV6 ist flacher als ein klassisches SUV. Ein hoher Wohnwagen steht hinter ihm weitgehend ungeschützt im Wind, ein Mini Freestyle deutlich weniger.",
      ],
      tipp: "Mit 63 kWh ist der Mini Freestyle 270 die Wahl. Mit 84 kWh kannst du bis zum Beauer X4 frei wählen.",
      frage: { f: "Wie viel zieht der Kia EV6?", a: "750 kg mit 63-kWh-Akku und 1.800 kg mit 84-kWh-Akku, jeweils gebremst." },
    },
  },
  {
    slug: "kia-ev5", marke: "Kia", modell: "EV5", v2l: "ja", v2lText: KIA_V2L,
    varianten: [{ name: "EV5 Frontantrieb, 81 kWh", al: 1200 }],
    seite: {
      intro: [
        "Mit dem EV5 gibt es einen schönen Praxisbeleg für flache Wohnwagen: electrive fuhr im Sommer 2026 mit einem niedrigen 750-kg-Caravan an die Ostsee und kam auf 404 km mit im Schnitt 24,4 kWh je 100 km laut Bordcomputer aus.",
        "Der Fronttriebler zieht gebremst 1.200 kg und liefert bis zu 3,6 kW über V2L.",
      ],
      tipp: "1.200 kg Anhängelast und ein Mini Freestyle 320 mit 1.200 kg Auflastung passen genau zusammen.",
      frage: { f: "Darf der Kia EV5 den Beauer X4 ziehen?", a: "Der EV5 mit Frontantrieb nicht. Er ist für 1.200 kg freigegeben, der X4 hat 1.350 kg Gesamtgewicht und wiegt schon ausgestattet rund 1.200 kg." },
    },
  },
  {
    slug: "kia-ev3", marke: "Kia", modell: "EV3", stuetzlast: 100, v2l: "ja", v2lText: KIA_V2L,
    varianten: [
      { name: "EV3 mit kleinem Akku", al: 500 },
      { name: "EV3, 81 kWh, Frontantrieb", al: 1000 },
      { name: "EV3, 81 kWh, Allrad", al: 1500 },
    ],
    seite: {
      intro: [
        "Der EV3 ist kompakt und gibt trotzdem bis zu 3,6 kW Strom ab. Mit 81 kWh zieht er 1.000 kg, als Allradler 1.500 kg.",
        "Beim kleinen Akku ist Vorsicht geboten: Er ist nur für 500 kg freigegeben und damit für einen Wohnwagen nicht geeignet.",
      ],
      tipp: "EV3 mit großem Akku und Mini Freestyle 270: Der Wohnwagen misst mit Deichsel nur 3,95 m. Ein kurzes Gespann findet an der Ladesäule leichter Platz.",
      frage: { f: "Welcher EV3 darf einen Wohnwagen ziehen?", a: "Die Versionen mit 81-kWh-Akku: 1.000 kg mit Frontantrieb und 1.500 kg mit Allrad. Der EV3 mit kleinem Akku darf nur 500 kg ziehen." },
    },
  },
  {
    slug: "bmw-ix1", marke: "BMW", modell: "iX1", stuetzlast: 75, v2l: "pruefen", v2lText: CHECK,
    varianten: [
      { name: "iX1 eDrive20", al: 750 },
      { name: "iX1 xDrive30", al: 1200 },
    ],
    seite: {
      intro: [
        "Beim iX1 entscheidet der Antrieb. Als eDrive20 zieht er 750 kg, als xDrive30 1.200 kg.",
        "Je kleiner der Akku, desto mehr bringt dir ein flacher Wohnwagen, weil jede gesparte Kilowattstunde einen größeren Teil deiner Etappe ausmacht.",
      ],
      tipp: "Für den eDrive20 nimmst du den Mini Freestyle 270. Für den xDrive30 passt der 320 mit 1.200 kg Auflastung genau.",
      frage: { f: "Kann der BMW iX1 eDrive20 einen Wohnwagen ziehen?", a: "Ja, bis 750 kg. Mit 156 kg Zuladung ist der Mini Freestyle 270 dafür am besten geeignet." },
    },
  },
  {
    slug: "bmw-ix3", marke: "BMW", modell: "iX3", stuetzlast: 80, v2l: "ja",
    v2lText: "Ja. Im ADAC-Vergleich hielt der iX3 kurzzeitig sogar mehr als die üblichen 3,7 kW.",
    varianten: [{ name: "iX3 50 xDrive", al: 2000 }],
    seite: {
      intro: [
        "Der neue iX3 zieht 2.000 kg und gibt über V2L Strom ab. Damit passt er zu jedem Wohnwagen in unserem Programm.",
        "Offen bleibt nur, wie weit du kommst. Unser E-Auto-Check rechnet dir den Unterschied zwischen flach und hoch für deinen eigenen Verbrauch aus.",
      ],
      tipp: "Beim iX3 entscheidet dein Geschmack: Reichweite mit dem Silver 442 oder Raumwunder mit dem Beauer X4.",
      frage: { f: "Welcher Wohnwagen passt zum BMW iX3?", a: "Mit 2.000 kg Anhängelast alle aus unserem Programm. Achte bei schweren Gespannen auf die Führerscheinklasse B96 oder BE." },
    },
  },
  {
    slug: "audi-a6-e-tron", marke: "Audi", modell: "A6 Avant e-tron", stuetzlast: 100, v2l: "pruefen", v2lText: CHECK,
    varianten: [{ name: "A6 Avant e-tron", al: 2100 }],
    seite: {
      intro: [
        "Mit 2.100 kg Anhängelast zieht der A6 Avant e-tron jeden Wohnwagen aus unserem Programm.",
        "Weil ein Kombi flacher ist als ein SUV, ragt jeder Wohnwagen darüber hinaus. Mit 1,98 oder 2,00 m Höhe hältst du diese Fläche klein.",
      ],
      tipp: "Silver 380 oder 442 mit 1.300 kg Auflastung nutzen die Anhängelast aus, ohne in den Wind zu wachsen.",
      frage: { f: "Reicht für A6 e-tron und Wohnwagen der normale Führerschein?", a: "Mit einem 750-kg-Wohnwagen ja. Darüber brauchst du B96, bei sehr schweren Kombinationen BE. Maßgeblich ist Feld F.2 im Fahrzeugschein." },
    },
  },
  { slug: "audi-q4-e-tron", marke: "Audi", modell: "Q4 e-tron", stuetzlast: 75, v2l: "mj27", v2lText: "Bei neueren Fahrzeugen, abhängig von Modelljahr und Software.", varianten: [{ name: "Q4 40 e-tron", al: 1000 }, { name: "Q4 55 e-tron quattro", al: 1800 }] },
  { slug: "kia-ev9", marke: "Kia", modell: "EV9", stuetzlast: 125, v2l: "ja", v2lText: KIA_V2L, varianten: [{ name: "EV9 Heckantrieb", al: 900 }, { name: "EV9 Allrad", al: 2500 }] },
  { slug: "hyundai-ioniq-9", marke: "Hyundai", modell: "Ioniq 9", stuetzlast: 125, v2l: "ja", v2lText: KIA_V2L, varianten: [{ name: "Ioniq 9 Heckantrieb", al: 1600 }, { name: "Ioniq 9 Allrad", al: 2500 }] },
  { slug: "volvo-ex40", marke: "Volvo", modell: "EX40", stuetzlast: 100, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "EX40 Single Motor", al: 1500 }, { name: "EX40 Twin Motor", al: 1800 }] },
  { slug: "volvo-ex30", marke: "Volvo", modell: "EX30", stuetzlast: 100, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "EX30 Single Motor", al: 1000 }, { name: "EX30 Twin Motor", al: 1600 }] },
  { slug: "polestar-2", marke: "Polestar", modell: "2", stuetzlast: 90, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "Polestar 2", al: 1500 }] },
  { slug: "polestar-4", marke: "Polestar", modell: "4", stuetzlast: 100, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "Polestar 4 Heckantrieb", al: 1500 }, { name: "Polestar 4 Dual Motor", al: 2000 }] },
  { slug: "ford-explorer", marke: "Ford", modell: "Explorer", stuetzlast: 75, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "Explorer Heckantrieb", al: 1000 }, { name: "Explorer Allrad", al: 1800 }] },
  { slug: "cupra-tavascan", marke: "Cupra", modell: "Tavascan", stuetzlast: 75, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "Tavascan Heckantrieb", al: 1000 }, { name: "Tavascan VZ Allrad", al: 1800 }] },
  { slug: "renault-scenic", marke: "Renault", modell: "Scenic E-Tech", stuetzlast: 80, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "Scenic E-Tech", al: 1100 }] },
  { slug: "mercedes-eqb", marke: "Mercedes", modell: "EQB", stuetzlast: 100, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "EQB 250+", al: 1400 }, { name: "EQB 350 4MATIC", al: 1700 }] },
  { slug: "bmw-i4", marke: "BMW", modell: "i4", stuetzlast: 75, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "i4 eDrive40", al: 1600 }] },
  { slug: "bmw-i5-touring", marke: "BMW", modell: "i5 Touring", stuetzlast: 80, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "i5 eDrive40 Touring", al: 1500 }, { name: "i5 M60 xDrive Touring", al: 2000 }] },
  { slug: "opel-grandland", marke: "Opel", modell: "Grandland Electric", stuetzlast: 80, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "Grandland Frontantrieb", al: 1200 }, { name: "Grandland Allrad", al: 1350 }] },
  { slug: "peugeot-e-3008", marke: "Peugeot", modell: "E-3008", stuetzlast: 80, v2l: "pruefen", v2lText: CHECK, varianten: [{ name: "E-3008, 210 PS", al: 1250 }, { name: "E-3008 Allrad, 325 PS", al: 1350 }] },
  { slug: "byd-sealion-7", marke: "BYD", modell: "Sealion 7", stuetzlast: 150, v2l: "ja", v2lText: "Ja, bei den meisten Ausführungen mit rund 3,3 kW.", varianten: [{ name: "Sealion 7 Comfort", al: 750 }, { name: "Sealion 7 Allrad", al: 1500 }] },
  { slug: "vw-id3", marke: "VW", modell: "ID.3", v2l: "mj27", v2lText: "Erst ab ID.3 Neo.", varianten: [{ name: "ID.3", al: 0 }] },
];

export const auto = (slug: string) => AUTOS.find((a) => a.slug === slug);
const n = (x: number) => x.toLocaleString("de-DE");

/** Seiteninhalt aus den Daten, wenn es keinen eigenen Text gibt. Schwellen: Gesamtgewichte unserer Modelle. */
function ausDaten(a: Auto): NonNullable<Auto["seite"]> {
  const name = `${a.marke} ${a.modell}`, l = [...a.varianten].sort((x, y) => x.al - y.al), min = l[0], max = l[l.length - 1];
  const spanne = min.al === max.al ? `Der ${name} darf gebremst ${n(max.al)} kg ziehen.` : `Beim ${name} kommt es auf die Ausführung an: Der ${min.name} darf gebremst ${n(min.al)} kg ziehen, der ${max.name} ${n(max.al)} kg.`;
  const reicht = max.al >= 1350 ? `${min.al === max.al ? "Damit" : `Mit dem ${max.name}`} steht dir unser ganzes Programm offen, vom Mini Freestyle 270 bis zum Beauer X4.`
    : max.al >= 1300 ? "Damit gehen alle flachen Modelle auch mit Auflastung. Nur für den Beauer X4 mit 1.350 kg reicht es nicht."
    : max.al >= 1200 ? "Damit ziehst du jeden Mini Freestyle auch mit 1.200 kg Auflastung. Silver 380 und 442 gehen, solange sie beladen unter der Anhängelast bleiben."
    : "Damit gehen Mini Freestyle 270, 290 und 320. Beim Silver 380 musst du auf das beladene Gewicht achten.";
  const klein = min.al !== max.al ? (min.al >= 1000 ? ` Auch hinter dem ${min.name} fährt ein Mini Freestyle, wenn er beladen höchstens ${n(min.al)} kg wiegt.` : ` Für den ${min.name} ist der Mini Freestyle 270 die richtige Wahl, weil er mit 594 kg fahrbereit am meisten Zuladung übrig lässt.`) : "";
  const strom = a.v2l === "ja" ? "Dein Auto kann den Wohnwagen am Ziel mit Strom versorgen. Dafür brauchst du den V2L-Adapter und einen Schutzschalter für ungeerdete Stromquellen."
    : "Ob dein Auto Strom für den Wohnwagen abgeben kann, hängt von Ausstattung und Modelljahr ab. Ohne V2L versorgst du ihn über Landstrom, Solar und einen eigenen Lithium-Akku.";
  const tipp = max.al >= 1200 ? `Unser Tipp: Mini Freestyle 290 oder 320 mit 1.200 kg Auflastung. So bleiben über 500 kg Zuladung, und der Wohnwagen ist beim Fahren nur 1,98 m hoch.`
    : `Unser Tipp: Mini Freestyle 270 oder 290 mit Auflastung und einem Reisegewicht unter ${n(max.al)} kg. Im Konfigurator siehst du sofort, wie viel Gepäck geht.`;
  return { intro: [`${spanne} ${reicht}${klein}`, strom], tipp, frage: { f: `Darf der ${name} einen Wohnwagen ziehen?`, a: `Ja, je nach Ausführung bis ${n(max.al)} kg gebremst. ${reicht}` } };
}

export const hoechstlast = (a: Auto) => Math.max(...a.varianten.map((v) => v.al));
export const AUTO_SEITEN = AUTOS.filter((a) => hoechstlast(a) > 0).map((a) => ({
  ...a, seite: a.seite ?? ausDaten(a),
  /** Nur Seiten mit eigenem Text kommen in den Google-Index. Die übrigen ähneln sich zu stark und bleiben für Besucher erreichbar. */
  index: a.seite !== undefined,
}));
/** Platz in unserer Tabelle und die E-Autos mit der ähnlichsten Anhängelast */
export function umfeld(slug: string) {
  const ich = AUTO_SEITEN.find((a) => a.slug === slug);
  if (!ich) return { platz: 0, von: 0, aehnlich: [] as typeof AUTO_SEITEN };
  const last = hoechstlast(ich), andere = AUTO_SEITEN.filter((a) => a.slug !== slug);
  return { platz: 1 + andere.filter((a) => hoechstlast(a) > last).length, von: AUTO_SEITEN.length, aehnlich: [...andere].sort((a, b) => Math.abs(hoechstlast(a) - last) - Math.abs(hoechstlast(b) - last)).slice(0, 6) };
}
export const autoSeite = (slug: string) => AUTO_SEITEN.find((a) => a.slug === slug);
export const V2L_KURZ: Record<V2L, string> = { ja: "Ja", mj27: "Neuere Modelle", nein: "Nein", pruefen: "Bitte prüfen" };
