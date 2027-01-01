export type Modell = {
  slug: string;
  name: string;
  kurz: string;
  reihe: "Mini Freestyle" | "Silver" | "Beauer";
  alt: string;
  preis: number;
  schlaf: number;
  laenge: number;
  aufbau: number;
  innenlaenge?: number;
  breite: number;
  innenbreite?: number;
  hoehe: number;
  innenhoehe?: number;
  leer: number;
  fahrbereit: number;
  zgg: number;
  zggMax: number;
  bett: string;
  kueche: string;
  bad: string;
  heizung: string;
  strom: string;
  claim: string;
  fuerWen: string;
  text: string[];
  staerken: { titel: string; text: string }[];
  ehrlich: string;
  faq: { f: string; a: string }[];
  suchbegriffe: string;
};

/** Technische Daten: Katalog Modelljahr 2027 (Reihe Pop-Top) bzw. Beauer-Katalog 2027. */
export const MODELLE: Modell[] = [
  {
    slug: "mini-freestyle-270",
    name: "Mini Freestyle 270",
    kurz: "270",
    reihe: "Mini Freestyle",
    alt: "Trigano Mini Freestyle 270, im Katalog Sterckeman Pop-Top",
    preis: 15990,
    schlaf: 2,
    laenge: 3.95, aufbau: 2.99, innenlaenge: 2.5, breite: 2.03, innenbreite: 1.9, hoehe: 1.98, innenhoehe: 1.87,
    leer: 590, fahrbereit: 594, zgg: 750, zggMax: 1200,
    bett: "Sitzgruppe wird zum Bett, 140 × 190 cm",
    kueche: "86-Liter-Kompressorkühlschrank in Serie, Kochen draußen oder mobil auf Induktion",
    bad: "Ohne festes Bad, dafür mit breiter Hecktür für Räder und Gepäck",
    heizung: "Elektrische Truma Eezy als Option",
    strom: "230-V-Anschluss und Transformator in Serie, Kompressorkühlschrank statt Gas-Absorber",
    claim: "Der Leichteste: 594 kg fahrbereit, unter vier Meter lang",
    fuerWen: "Paare und Solo-Reisende, Räder oder Boards im Gepäck, kleine E-Autos mit 750 kg Anhängelast",
    text: [
      "Der 270 ist der Wohnwagen für alle, deren E-Auto nicht viel ziehen darf. Fahrbereit wiegt er 594 kg. Bei 750 kg zulässigem Gesamtgewicht bleiben 156 kg für Gepäck, Wasser und Räder – mehr als bei jedem anderen Modell unserer 750-kg-Klasse.",
      "Mit eingefahrenem Hubdach ist er 1,98 m hoch und 3,95 m lang. Das passt in viele Garagen und auf jeden normalen Parkplatz. Am Ziel stellst du das Dach mit wenigen Handgriffen auf und stehst innen auf 1,87 m.",
    ],
    staerken: [
      { titel: "Passt hinter fast jedes E-Auto", text: "750 kg dürfen auch viele Basismodelle ziehen, zum Beispiel BMW iX1 eDrive20 oder Hyundai Ioniq 5 mit kleinem Akku." },
      { titel: "Klasse B reicht immer", text: "Bis 750 kg Gesamtgewicht brauchst du keinen Zusatzkurs, egal wie schwer dein E-Auto ist." },
      { titel: "Ladefläche mit Hecktür", text: "Tagsüber Transporter für zwei Räder, abends Schlafzimmer." },
    ],
    ehrlich: "Küche und Toilette sind beim 270 nicht fest eingebaut. Wer beides will, ist mit dem 290 oder 320 besser bedient.",
    faq: [
      { f: "Welches E-Auto kann den Mini Freestyle 270 ziehen?", a: "Alle E-Autos ab 750 kg gebremster Anhängelast. Das ist die Mehrheit der Modelle mit Anhängerkupplung. Entscheidend ist Feld O.1 im Fahrzeugschein." },
      { f: "Passt der Mini Freestyle 270 in eine Garage?", a: "Mit eingefahrenem Hubdach ist er 1,98 m hoch, 2,03 m breit und mit Deichsel 3,95 m lang. Miss vorher die lichte Höhe und Breite deines Garagentors, denn alte Garagen haben oft nur knapp zwei Meter." },
    ],
    suchbegriffe: "Mini Freestyle 270, Wohnwagen 750 kg, Mini-Wohnwagen Elektroauto",
  },
  {
    slug: "mini-freestyle-290",
    name: "Mini Freestyle 290",
    kurz: "290",
    reihe: "Mini Freestyle",
    alt: "Trigano Mini Freestyle 290, im Katalog Sterckeman Pop-Top",
    preis: 17990,
    schlaf: 2,
    laenge: 4.42, aufbau: 3.47, innenlaenge: 2.97, breite: 2.03, innenbreite: 1.9, hoehe: 1.98, innenhoehe: 1.87,
    leer: 662, fahrbereit: 679, zgg: 750, zggMax: 1200,
    bett: "Sitzgruppe wird zum Bett, 140 × 190 cm",
    kueche: "Heckküche mit 2-Flammen-Kocher und 86-Liter-Kompressorkühlschrank",
    bad: "Eigener Toilettenraum mit Kassettentoilette, Duschwanne als Option",
    heizung: "Elektrische Truma Eezy als Option",
    strom: "230-V-Anschluss und Transformator in Serie, Kompressorkühlschrank statt Gas-Absorber",
    claim: "Der Wohnliche: Heckküche und eigener Toilettenraum auf 4,42 m",
    fuerWen: "Paare, die auch bei Regen drinnen kochen und ein eigenes WC mit Tür wollen",
    text: [
      "Der 290 bringt auf 4,42 m Gesamtlänge alles unter, was einen Wohnwagen vom Zelt unterscheidet: Seitentür, Küche im Heck und einen abgetrennten Toilettenraum, auf Wunsch mit Duschwanne.",
      "Mit 1,98 m Fahrhöhe ist er rund 60 cm flacher als ein üblicher Wohnwagen. Diese 60 cm stehen beim Fahren nicht im Wind, und genau dort entsteht bei Autobahntempo der größte Teil des Mehrverbrauchs.",
    ],
    staerken: [
      { titel: "WC mit eigener Tür", text: "In dieser Größe selten: ein abgetrennter Raum mit Toilette und Waschbecken." },
      { titel: "Rund 60 cm weniger Höhe", text: "Weniger Fläche im Fahrtwind heißt weniger Strom je Kilometer." },
      { titel: "Bis 1.200 kg auflastbar", text: "Mit der Auflastung ab Werk wächst die Zuladung von 71 auf 521 kg." },
    ],
    ehrlich: "Bei 750 kg Gesamtgewicht bleiben nur 71 kg Zuladung. Wir empfehlen deshalb fast immer die Auflastung auf 1.200 kg, wenn dein E-Auto das ziehen darf.",
    faq: [
      { f: "Hat der Mini Freestyle 290 eine Toilette?", a: "Ja, eine elektrische Kassettentoilette in einem eigenen Raum. Eine Duschwanne gibt es als Option." },
      { f: "Reichen 750 kg beim Mini Freestyle 290?", a: "Nur mit sehr wenig Gepäck. Fahrbereit wiegt er 679 kg, es bleiben 71 kg. Mit Auflastung auf 1.200 kg hast du 521 kg frei." },
    ],
    suchbegriffe: "Mini Freestyle 290, kleiner Wohnwagen mit Toilette, Hubdach-Wohnwagen",
  },
  {
    slug: "mini-freestyle-320",
    name: "Mini Freestyle 320",
    kurz: "320",
    reihe: "Mini Freestyle",
    alt: "Trigano Mini Freestyle 320, im Katalog Sterckeman Pop-Top",
    preis: 19490,
    schlaf: 2,
    laenge: 4.59, aufbau: 3.64, innenlaenge: 3.2, breite: 2.03, innenbreite: 1.9, hoehe: 1.98, innenhoehe: 1.87,
    leer: 675, fahrbereit: 692, zgg: 750, zggMax: 1200,
    bett: "Zwei Längssofas als Einzelbetten oder zusammen ein breites Doppelbett",
    kueche: "2-Flammen-Kocher und 86-Liter-Kompressorkühlschrank",
    bad: "Kassettentoilette unter einer Möbelblende, Duschwanne als Option",
    heizung: "Elektrische Truma Eezy als Option",
    strom: "230-V-Anschluss und Transformator in Serie, Kompressorkühlschrank statt Gas-Absorber",
    claim: "Der Neue für 2027: Einzelbetten über zwei Meter und große Hecktür",
    fuerWen: "Paare, die getrennt schlafen oder sich strecken wollen, und alle mit E-Bikes",
    text: [
      "Der 320 ist neu im Modelljahr 2027. Er ist nur 17 cm länger als der 290, schafft damit aber zwei Längssofas, auf denen auch Große ausgestreckt liegen. Zusammengeschoben entsteht ein Doppelbett fast über die ganze Breite.",
      "Durch die große Hecktür kommen Räder und sperriges Gepäck hinein. Der Tisch lässt sich an der offenen Tür einhängen und draußen nutzen. Mit Auflastung ist der 320 unser Tipp für E-Autos ab 1.200 kg Anhängelast.",
    ],
    staerken: [
      { titel: "Zwei Einzelbetten", text: "Jeder steht nachts auf, ohne über den anderen zu klettern." },
      { titel: "Hecktür für E-Bikes", text: "Räder drinnen statt auf der Deichsel: besser geschützt und nicht im Wind." },
      { titel: "Bis 1.200 kg auflastbar", text: "508 kg Zuladung statt 58 kg, genug für Umbau, Räder und Wasser." },
    ],
    ehrlich: "Bei 750 kg Gesamtgewicht bleiben nur 58 kg Zuladung. Plane den 320 mit Auflastung. Die Toilette hat hier keine eigene Kabine, die gibt es im 290.",
    faq: [
      { f: "Was kostet der Mini Freestyle 320?", a: "Er beginnt bei 19.490 €. Auflastung, Heizung und V2L-Umbau kommen dazu. Dein Wunschpaket stellst du im Konfigurator zusammen." },
      { f: "Passen zwei E-Bikes in den Mini Freestyle 320?", a: "Die Hecktür ist für Räder und sperriges Gepäck gemacht. Wiege deine Räder vorher und plane die Auflastung ein, denn bei 750 kg bleiben nur 58 kg Zuladung." },
    ],
    suchbegriffe: "Mini Freestyle 320, Mini-Wohnwagen Einzelbetten, Wohnwagen für E-Bikes",
  },
  {
    slug: "silver-380",
    name: "Silver 380",
    kurz: "380",
    reihe: "Silver",
    alt: "Trigano Silver 380, Reihe Pop-Top",
    preis: 23990,
    schlaf: 3,
    laenge: 5.31, aufbau: 4.28, innenlaenge: 3.8, breite: 2.03, innenbreite: 1.9, hoehe: 2.0, innenhoehe: 1.95,
    leer: 880, fahrbereit: 897, zgg: 1000, zggMax: 1300,
    bett: "Querbett 140 × 190 cm oder Einzelbetten, dazu ein drittes Bett im Heck",
    kueche: "2-Flammen-Kocher und 86-Liter-Kompressorkühlschrank",
    bad: "Kassettentoilette und Duschwanne in Serie",
    heizung: "Truma VarioHeat mit elektrischem Heizbetrieb als Option",
    strom: "230-V-Anschluss und Transformator in Serie, Kompressorkühlschrank statt Gas-Absorber",
    claim: "Der Alleskönner: festes Bett, Dusche und trotzdem nur zwei Meter hoch",
    fuerWen: "Paare und kleine Familien mit E-SUV, die länger unterwegs sind",
    text: [
      "Mit dem Silver 380 bekommst du ein festes Bett, ein drittes für Kind oder Gast und eine Duschwanne in Serie. Innen stehst du auf 1,95 m. Auf der Straße bleibt er mit 2,00 m trotzdem deutlich flacher als ein üblicher Reisewohnwagen.",
      "1.000 kg Gesamtgewicht passen hinter viele E-Autos der Mittelklasse. Wer mehr einpacken will, wählt die Auflastung auf 1.300 kg.",
    ],
    staerken: [
      { titel: "Bett bleibt Bett", text: "Kein Umbau am Abend, die Sitzgruppe im Heck bleibt frei." },
      { titel: "Dusche in Serie", text: "Bad mit Kassettentoilette und Duschwanne gehört dazu." },
      { titel: "403 kg Zuladung", text: "So viel bleibt mit der Auflastung auf 1.300 kg." },
    ],
    ehrlich: "Mit 897 kg fahrbereit ist der 380 nichts für E-Autos mit 750 kg Anhängelast. Dort passt der 270, 290 oder 320.",
    faq: [
      { f: "Welche Anhängelast braucht der Silver 380?", a: "Mindestens 1.000 kg, mit Auflastung 1.300 kg. Das erfüllen zum Beispiel Tesla Model Y, Škoda Elroq 85 und Hyundai Ioniq 5 mit großem Akku." },
      { f: "Wie hoch ist der Silver 380 beim Fahren?", a: "2,00 m mit eingefahrenem Hubdach. Die Stehhöhe innen beträgt 1,95 m." },
    ],
    suchbegriffe: "Trigano Silver 380, Hubdach-Wohnwagen 3 Personen, Wohnwagen 1000 kg",
  },
  {
    slug: "silver-442",
    name: "Silver 442",
    kurz: "442",
    reihe: "Silver",
    alt: "Trigano Silver 442, Reihe Pop-Top, früher Exclusive Line 442",
    preis: 24990,
    schlaf: 3,
    laenge: 5.91, aufbau: 4.88, innenlaenge: 4.4, breite: 2.03, innenbreite: 1.9, hoehe: 2.0, innenhoehe: 1.95,
    leer: 944, fahrbereit: 961, zgg: 1050, zggMax: 1300,
    bett: "Zwei feste Einzelbetten, je 95 × 195 cm, dazu ein drittes Bett im Heck",
    kueche: "2-Flammen-Kocher und 86-Liter-Kompressorkühlschrank",
    bad: "Kassettentoilette und Duschwanne in Serie",
    heizung: "Truma VarioHeat mit elektrischem Heizbetrieb als Option",
    strom: "230-V-Anschluss und Transformator in Serie, Kompressorkühlschrank statt Gas-Absorber",
    claim: "Der Größte unter den Flachen: feste Einzelbetten auf 4,88 m Aufbau",
    fuerWen: "Langzeitreisende und alle, die feste Einzelbetten wollen",
    text: [
      "Der Silver 442 ist unser größter flacher Wohnwagen. Zwei feste Einzelbetten mit je 95 cm Breite, Sitzgruppe im Heck, Küche, Bad mit Duschwanne: Hier zieht man für ein paar Wochen ein, nicht nur übers Wochenende.",
      "Trotz 4,88 m Aufbau bleibt er mit 2,00 m so niedrig wie sein kleinerer Bruder. Für die Luft macht die zusätzliche Länge wenig aus, die Höhe dagegen viel.",
    ],
    staerken: [
      { titel: "Zwei echte Einzelbetten", text: "Je 95 × 195 cm, fest eingebaut." },
      { titel: "Lang, aber nicht hoch", text: "2,00 m Fahrhöhe bei 5,91 m Gesamtlänge." },
      { titel: "Platz für den Vollausbau", text: "Mit 1.300 kg Auflastung bleibt Reserve für Akku, Solar und Rangierhilfe." },
    ],
    ehrlich: "Ohne Auflastung bleiben 89 kg Zuladung. Für längere Reisen empfehlen wir 1.300 kg.",
    faq: [
      { f: "Ist der Silver 442 dasselbe wie der Mini Freestyle Exclusive Line 442?", a: "Es ist der Nachfolger in der aktuellen Baureihe. Im Modelljahr 2027 läuft er in der Reihe Pop-Top." },
      { f: "Welches E-Auto passt zum Silver 442?", a: "Du brauchst mindestens 1.050 kg Anhängelast, besser 1.300 kg. Der E-Auto-Check zeigt dir, ob dein Modell das darf." },
    ],
    suchbegriffe: "Trigano Silver 442, Mini Freestyle 442, Wohnwagen Einzelbetten Elektroauto",
  },
  {
    slug: "beauer-x4",
    name: "Beauer X4",
    kurz: "X4",
    reihe: "Beauer",
    alt: "Beauer X4, früher Beauer 3X",
    preis: 39990,
    schlaf: 4,
    laenge: 3.85, aufbau: 2.6, breite: 1.95, hoehe: 2.65,
    leer: 1200, fahrbereit: 1200, zgg: 1350, zggMax: 1350,
    bett: "Schlafzimmer mit 140 × 200 cm, dazu umbaubare Sitzbank mit 130 × 220 cm",
    kueche: "Küche mit 2 Kochstellen, Kompressorkühlschrank mit 91 oder 130 Litern",
    bad: "Dusche und Toilette je nach Einrichtung",
    heizung: "Klimaanlage mit Heizfunktion oder elektrische Truma Eezy als Option",
    strom: "100-Ah-Lithiumbatterie, Kompressorkühlschrank und elektrischer 6-Liter-Boiler in Serie",
    claim: "Fährt 1,95 m schmal, wohnt 4,60 m breit – in weniger als einer Minute",
    fuerWen: "Paare und Familien bis vier Personen, die ein richtiges Wohnzimmer und Schlafzimmer wollen",
    text: [
      "Auf der Straße ist der X4 mit 1,95 m so schmal wie ein SUV und nur 3,85 m lang. Am Stellplatz drückst du auf die Fernbedienung: Zwei Module fahren seitlich aus, die Möbel stellen sich dabei von selbst auf. Nach weniger als einer Minute ist er 4,60 m breit.",
      "Dann hast du ein Wohnzimmer mit Küche, ein eigenes Schlafzimmer und ein Bad. Der X4 bringt Lithiumbatterie, Kompressorkühlschrank und elektrischen Boiler schon ab Werk mit und ist damit eine starke Basis für den Betrieb am Strom deines E-Autos.",
    ],
    staerken: [
      { titel: "Dreifacher Raum per Knopfdruck", text: "In unter einer Minute ausgefahren, notfalls auch von Hand." },
      { titel: "Lithium ab Werk", text: "100-Ah-Lithiumbatterie, Kompressorkühlschrank und Elektroboiler sind Serie." },
      { titel: "15 Jahre Dichtigkeitsgarantie", text: "Dazu eine lebenslange Garantie auf den Öffnungsmechanismus, beides laut Hersteller." },
    ],
    ehrlich: "Der X4 ist beim Fahren 2,65 m hoch. In eine normale Garage passt er nicht, und beim Verbrauch rechnen wir ihn eher wie einen schmalen Wohnwagen normaler Höhe. Wer vor allem Reichweite sucht, nimmt einen Mini Freestyle.",
    faq: [
      { f: "Welches E-Auto kann den Beauer X4 ziehen?", a: "Du brauchst mindestens 1.350 kg gebremste Anhängelast. Das schaffen zum Beispiel Tesla Model Y, Škoda Elroq 85, Hyundai Ioniq 5 und Kia EV6 mit großem Akku." },
      { f: "Wie groß ist der Beauer X4?", a: "Beim Fahren 3,85 m lang, 1,95 m breit und 2,65 m hoch. Ausgefahren ist er 4,60 m breit." },
      { f: "Was kostet der Beauer X4?", a: "Die Serienausstattung kostet 39.990 € inklusive Mehrwertsteuer, mit Premium-Paket sind es 47.990 €." },
    ],
    suchbegriffe: "Beauer X4, ausziehbarer Wohnwagen, Teleskop-Wohnwagen Elektroauto",
  },
];

export const modell = (slug: string) => MODELLE.find((m) => m.slug === slug);
export const FLACH = MODELLE.filter((m) => m.reihe !== "Beauer");
