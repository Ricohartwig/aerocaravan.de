import { FLACH, modell, type Modell } from "./modelle";

/** Kaufseiten nach Wunsch. Alle Zahlen kommen aus modelle.ts. */
export type Kauf = {
  slug: string; name: string; h1: string; metaTitel: string; beschreibung: string; intro: string;
  modelle: string[]; start: string;
  spalte: string; wert: (m: Modell) => string;
  punkte: { titel: string; text: string }[];
  ehrlich: string;
  faq: { f: string; a: string }[];
  ratgeber: string[];
};
const alle = FLACH.map((m) => m.slug);

export const KAUF: Kauf[] = [
  {
    slug: "wohnwagen-mit-hubdach", name: "Mit Hubdach", h1: "Wohnwagen mit Hubdach kaufen",
    metaTitel: "Wohnwagen mit Hubdach kaufen: 5 flache Modelle",
    beschreibung: "Fünf Wohnwagen mit Hubdach, beim Fahren höchstens 2 Meter hoch und innen mit Stehhöhe. Maße, Gewichte und Preise bei CarWo in Dresden.",
    intro: "Unterwegs flach, am Platz hoch: Mit geschlossenem Hubdach ist der Wohnwagen höchstens zwei Meter hoch. Am Ziel drückst du das Dach nach oben und hast innen 1,87 bis 1,95 m Stehhöhe.",
    modelle: alle, start: "mini-freestyle-290",
    spalte: "Stehhöhe innen", wert: (m) => `${(m.innenhoehe ?? 0).toLocaleString("de-DE", { minimumFractionDigits: 2 })} m`,
    punkte: [
      { titel: "Weniger Wind, mehr Reichweite", text: "Rund 60 cm Höhe fehlen gegenüber einem üblichen Wohnwagen. Genau diese Fläche müsste dein E-Auto sonst durch die Luft schieben." },
      { titel: "Parkt in vielen Garagen", text: "Übliche Garagentore sind 2,00 bis 2,25 m hoch. Mit 1,98 oder 2,00 m Fahrhöhe hast du gute Chancen auf einen Stellplatz zu Hause." },
      { titel: "Weniger Angriff für Seitenwind", text: "Ein niedriger Aufbau bietet Böen auf Brücken und neben Lkw weniger Fläche." },
    ],
    ehrlich: "Durch den Stoff am Hubdach geht mehr Wärme verloren als durch feste Wände. Für viel Wintercamping planen wir die Heizung entsprechend größer.",
    faq: [
      { f: "Wie hoch ist ein Wohnwagen mit Hubdach beim Fahren?", a: "Unsere Mini Freestyle sind mit geschlossenem Dach 1,98 m hoch, die Silver-Modelle 2,00 m." },
      { f: "Kann ich im Hubdach-Wohnwagen stehen?", a: "Ja, mit geöffnetem Dach. Im Mini Freestyle sind es 1,87 m, im Silver 1,95 m." },
      { f: "Was kostet ein Wohnwagen mit Hubdach?", a: "Der Mini Freestyle 270 beginnt bei 15.990 €, der Silver 442 bei 24.990 €. Auflastung und Umbau kommen je nach Wunsch dazu." },
    ],
    ratgeber: ["hubdach-wohnwagen-vorteile", "wohnwagen-garage-masse", "reichweite-mit-wohnwagen"],
  },
  {
    slug: "wohnwagen-bis-1000-kg", name: "Bis 1.000 kg", h1: "Leichte Wohnwagen bis 1.000 kg kaufen",
    metaTitel: "Leichte Wohnwagen bis 1.000 kg: 4 Modelle ab 594 kg",
    beschreibung: "Vier Wohnwagen mit höchstens 1.000 kg Gesamtgewicht für E-Autos mit kleiner Anhängelast. Gewicht, Zuladung, Führerschein und Preis.",
    intro: "Viele E-Autos dürfen nur 750 oder 1.000 kg ziehen. Diese vier Wohnwagen bleiben ab Werk darunter. Der leichteste wiegt fahrbereit 594 kg.",
    modelle: ["mini-freestyle-270", "mini-freestyle-290", "mini-freestyle-320", "silver-380"], start: "mini-freestyle-270",
    spalte: "Zuladung ab Werk", wert: (m) => `${m.zgg - m.fahrbereit} kg von ${m.zgg.toLocaleString("de-DE")} kg`,
    punkte: [
      { titel: "Passt zu kleiner Anhängelast", text: "Die drei Mini Freestyle haben 750 kg zulässiges Gesamtgewicht. Der Silver 380 passt genau zu 1.000 kg." },
      { titel: "Oft reicht Klasse B", text: "Bis 750 kg Gesamtgewicht brauchst du keinen Zusatz zum Führerschein. Darüber zählt die Summe aus Auto und Wohnwagen." },
      { titel: "Später mehr einpacken", text: "Alle vier lassen sich ab Werk auflasten, die Mini Freestyle auf 1.200 kg, der Silver 380 auf 1.300 kg." },
    ],
    ehrlich: "Bei 750 kg Gesamtgewicht bleiben im 290 nur 71 kg und im 320 nur 58 kg für dein Gepäck. Darf dein Auto mehr ziehen, nimm die Auflastung gleich mit.",
    faq: [
      { f: "Welcher Wohnwagen ist der leichteste?", a: "Der Mini Freestyle 270. Er wiegt fahrbereit 594 kg und hat ab Werk 156 kg Zuladung." },
      { f: "Welchen Führerschein brauche ich für einen Wohnwagen bis 1.000 kg?", a: "Klasse B reicht, wenn Auto und Wohnwagen zusammen höchstens 3.500 kg zulässiges Gesamtgewicht haben. Bis 4.250 kg genügt B96. E-Autos sind schwer, rechne deshalb nach." },
      { f: "Welche E-Autos dürfen mindestens 1.000 kg ziehen?", a: "Zum Beispiel Tesla Model 3, Kia EV3 mit 81 kWh und Škoda Elroq. In unserer Tabelle stehen alle Ausführungen. Verbindlich ist Feld O.1 im Fahrzeugschein." },
    ],
    ratgeber: ["wohnwagen-bis-750-kg", "auflastung-mini-wohnwagen", "fuehrerschein-b96-elektroauto"],
  },
  {
    slug: "kleiner-wohnwagen-mit-toilette", name: "Klein mit Toilette", h1: "Kleine Wohnwagen mit Toilette kaufen",
    metaTitel: "Kleiner Wohnwagen mit Toilette: 4 Modelle im Vergleich",
    beschreibung: "Kleine Wohnwagen mit Toilette ab 4,42 m Länge: eigener WC-Raum im Mini Freestyle 290, Duschwanne in Serie bei Silver 380 und 442.",
    intro: "Nachts nicht mehr übers Gelände laufen: Vier unserer flachen Wohnwagen haben eine Kassettentoilette. Der kleinste mit eigener Tür ist der Mini Freestyle 290 mit 4,42 m Länge.",
    modelle: ["mini-freestyle-290", "mini-freestyle-320", "silver-380", "silver-442"], start: "mini-freestyle-290",
    spalte: "Bad", wert: (m) => m.bad,
    punkte: [
      { titel: "Eigener Raum im 290", text: "Toilette und Waschbecken sitzen hinter einer Tür. Eine Duschwanne gibt es als Option." },
      { titel: "Mehr Platz zum Schlafen im 320", text: "Die Toilette steht unter einer Möbelblende. Dafür hast du zwei Längssofas als Einzelbetten." },
      { titel: "Duschwanne in Serie", text: "Silver 380 und 442 haben Toilette und Duschwanne ab Werk." },
    ],
    ehrlich: "Der Mini Freestyle 270 hat keine feste Toilette. Er ist dafür der leichteste und lässt die meiste Zuladung bei 750 kg.",
    faq: [
      { f: "Was ist der kleinste Wohnwagen mit eigenem WC-Raum?", a: "Bei uns der Mini Freestyle 290. Er ist mit Deichsel 4,42 m lang und beim Fahren 1,98 m hoch." },
      { f: "Kann ich in einem kleinen Wohnwagen duschen?", a: "Beim Mini Freestyle 290 und 320 gibt es eine Duschwanne als Option, bei Silver 380 und 442 ist sie in Serie dabei." },
    ],
    ratgeber: ["hubdach-wohnwagen-vorteile", "auflastung-mini-wohnwagen", "wohnwagen-mit-elektroauto-ziehen"],
  },
  {
    slug: "wohnwagen-mit-einzelbetten", name: "Mit Einzelbetten", h1: "Flache Wohnwagen mit Einzelbetten kaufen",
    metaTitel: "Flacher Wohnwagen mit Einzelbetten: 3 Modelle",
    beschreibung: "Mini Freestyle 320, Silver 380 und Silver 442 mit Einzelbetten: beim Fahren höchstens 2 Meter hoch, mit Maßen, Gewicht und Preis.",
    intro: "Getrennt schlafen und trotzdem flach fahren: Drei unserer Modelle gibt es mit Einzelbetten. Im Silver 442 sind sie fest eingebaut und je 95 × 195 cm groß.",
    modelle: ["mini-freestyle-320", "silver-380", "silver-442"], start: "silver-442",
    spalte: "Betten", wert: (m) => m.bett,
    punkte: [
      { titel: "Niemand klettert drüber", text: "Wer nachts aufsteht, weckt den anderen nicht." },
      { titel: "Fest oder umbaubar", text: "Im Silver 442 bleiben die Betten stehen. Im 320 sind es tagsüber zwei Sofas." },
      { titel: "Zusammen wird es ein großes Bett", text: "Die beiden Längssofas im 320 lassen sich zu einem breiten Doppelbett verbinden." },
    ],
    ehrlich: "Feste Betten brauchen Länge. Der Silver 442 misst mit Deichsel 5,91 m, dafür brauchst du eine lange Garage oder einen Stellplatz.",
    faq: [
      { f: "Welcher kleine Wohnwagen hat Einzelbetten?", a: "Der Mini Freestyle 320. Er ist 4,59 m lang und hat zwei Längssofas, auf denen du getrennt schläfst." },
      { f: "Welcher flache Wohnwagen hat feste Einzelbetten?", a: "Der Silver 442 mit zwei Betten zu je 95 × 195 cm und einem dritten Bett im Heck." },
    ],
    ratgeber: ["auflastung-mini-wohnwagen", "wohnwagen-garage-masse", "reichweite-mit-wohnwagen"],
  },
  {
    slug: "wohnwagen-fuer-e-bikes", name: "Für E-Bikes", h1: "Wohnwagen für E-Bikes: Räder innen statt auf der Deichsel",
    metaTitel: "Wohnwagen für E-Bikes: Hecktür statt Fahrradträger",
    beschreibung: "Mini Freestyle 270 und 320 haben eine große Hecktür. So fahren E-Bikes innen mit, geschützt vor Regen und ohne Fahrtwind.",
    intro: "Zwei Modelle haben eine große Tür im Heck. Auf Wunsch bauen wir dir eine Schiene ein. Du schiebst die Räder hinein, zurrst sie fest und fährst los. Auf der Deichsel bleibt nichts im Wind stehen.",
    modelle: ["mini-freestyle-270", "mini-freestyle-320"], start: "mini-freestyle-320",
    spalte: "Zuladung ab Werk, mit Auflastung", wert: (m) => `${m.zgg - m.fahrbereit} kg, ${m.zggMax - m.fahrbereit} kg`,
    punkte: [
      { titel: "Kein Träger im Fahrtwind", text: "Räder am Heck oder auf der Deichsel bremsen. Innen stören sie die Luft nicht." },
      { titel: "Geschützt unterwegs", text: "Regen, Salz und Straßenschmutz bleiben draußen, und die Räder sind abgeschlossen." },
      { titel: "Unterwegs laden", text: "Mit V2L-Anschluss oder Lithium-Akku im Wohnwagen lädst du die Radakkus am Stellplatz." },
    ],
    ehrlich: "Zum Schlafen müssen die Räder raus. Nimm ein Schloss und eine Abdeckung mit, und wiege die Räder vorher. Im 320 brauchst du für zwei E-Bikes die Auflastung.",
    faq: [
      { f: "Welcher Wohnwagen eignet sich für zwei E-Bikes?", a: "Der Mini Freestyle 270, wenn dein Auto nur 750 kg ziehen darf: Er hat 156 kg Zuladung. Mit mehr Anhängelast der 320 mit Auflastung, er lässt 508 kg." },
      { f: "Kann ich E-Bikes im Wohnwagen laden?", a: "Ja, über Landstrom, V2L oder den Lithium-Akku mit Wechselrichter. Lade die Akkus nur, wenn du dabei bist, und lass sie nicht in der prallen Sonne liegen." },
    ],
    ratgeber: ["stuetzlast-elektroauto-wohnwagen", "auflastung-mini-wohnwagen", "wohnwagen-bis-750-kg"],
  },
];
export const kauf = (slug: string) => KAUF.find((k) => k.slug === slug);
export const kaufModelle = (k: Kauf) => k.modelle.map(modell).filter((m): m is Modell => m !== undefined);
/** Kaufseiten, auf denen ein Modell vorkommt */
export const kaufFuer = (slug: string) => KAUF.filter((k) => k.modelle.includes(slug));
