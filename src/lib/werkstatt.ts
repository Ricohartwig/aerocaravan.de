import type { Ort } from "@/components/Roentgen";

export type Leistung = {
  slug: string;
  name: string;
  h1: string;
  metaTitel: string;
  beschreibung: string;
  einleitung: string;
  /** Punkt im Röntgenbild und Paket, das dazu geladen wird */
  ort?: Ort;
  paket: "e-ready" | "e-autark" | "e-pro";
  bringt: string[];
  achten: { titel: string; text: string }[];
  werte: [string, string][];
  pakete: string[];
  ratgeber: string[];
  faq: { f: string; a: string }[];
};

/** Einzelne Umbauten. Umfang und Geräte stammen aus den Paketen in pakete.ts, Rechnungen stehen dabei. */
export const LEISTUNGEN: Leistung[] = [
  {
    slug: "lithium-batterie",
    name: "Lithium-Batterie nachrüsten",
    h1: "Lithium-Batterie im Wohnwagen nachrüsten",
    metaTitel: "Lithium-Batterie im Wohnwagen nachrüsten",
    beschreibung: "LiFePO4-Akku mit 100 bis 200 Ah für deinen Wohnwagen: passend zu Ladegerät, Wechselrichter und V2L eingebaut bei CarWo in Dresden.",
    einleitung: "Mit einem Lithium-Akku laufen Kühlschrank, Licht und auf Wunsch sogar das Kochfeld, ohne dass ein Kabel am Wohnwagen steckt. Wir legen die Größe nach deinen Geräten aus und stimmen Ladegerät, Sicherungen und Kabel darauf ab.",
    ort: "akku", paket: "e-autark",
    bringt: ["Mehrere Tage Licht und Kühlschrank ohne Landstrom", "Schnell voll am E-Auto: Ein 200-Ah-Akku braucht mit 70 Ampere Ladestrom knapp drei Stunden", "Reserve für schwache Stellplätze mit 6 oder 10 Ampere", "Deutlich leichter als Blei bei gleicher nutzbarer Energie"],
    achten: [
      { titel: "Das Ladegerät muss passen", text: "Alte Ladegeräte sind auf Bleiakkus eingestellt. Lithium braucht eine andere Ladekurve und einen begrenzten Ladestrom. Deshalb gehört das Ladegerät immer mit in die Planung." },
      { titel: "Kälte beim Laden", text: "Unter null Grad darf ein normaler LiFePO4-Akku nicht geladen werden. Für Wintercamper nehmen wir einen Akku, der für Kälte gemacht ist, wie im Paket E-Pro." },
      { titel: "Kabel und Sicherungen", text: "Bei 12 Volt fließen hohe Ströme. 1.300 Watt aus dem Wechselrichter sind mehr als 100 Ampere. Querschnitt und Absicherung rechnen wir für deinen Wohnwagen aus." },
    ],
    werte: [["100 Ah", "rund 1,3 kWh, Licht und Kühlschrank ohne Kabel"], ["180 Ah", "rund 2,3 kWh, dazu elektrisch kochen mit Wechselrichter"], ["200 Ah", "rund 2,6 kWh, Reserve für zwei Tage oder den Winter"]],
    pakete: ["e-ready", "e-autark", "e-pro"], ratgeber: ["lithium-batterie-wohnwagen-nachruesten", "was-ist-v2l", "6-ampere-campingplatz"],
    faq: [
      { f: "Wie groß muss der Akku im Wohnwagen sein?", a: "Für Licht und einen Kompressorkühlschrank reichen 100 Ah. Willst du ohne Kabel kochen oder ein paar Tage frei stehen, empfehlen wir 180 bis 200 Ah. Im Akku-Simulator kannst du deine Geräte durchspielen." },
      { f: "Kann mein E-Auto den Wohnwagen-Akku laden?", a: "Ja, wenn es V2L hat. Das Ladegerät im Wohnwagen zieht den Strom dann aus dem Auto. Für einen leeren 200-Ah-Akku sind das rund 2,8 kWh." },
      { f: "Darf ich einen Lithium-Akku einfach gegen meinen Bleiakku tauschen?", a: "Nur wenn Ladegerät, Sicherungen und Befestigung dafür ausgelegt sind. Schick uns ein Foto deiner Bordelektrik, dann sagen wir dir, was sich ändern muss." },
    ],
  },
  {
    slug: "solaranlage",
    name: "Solaranlage nachrüsten",
    h1: "Solaranlage am Wohnwagen nachrüsten",
    metaTitel: "Solaranlage am Wohnwagen nachrüsten",
    beschreibung: "200 Watt Solar auf dem Wohnwagendach, geklebt statt gebohrt: Laderegler, Akku und Einbau aus einer Hand bei CarWo in Dresden.",
    einleitung: "Solar hält den Akku voll, während du am See liegst oder der Wohnwagen zu Hause steht. Wir kleben flache Module aufs Dach, ohne Bohrloch, und achten darauf, dass Hubdach und Gewicht mitspielen.",
    ort: "solar", paket: "e-autark",
    bringt: ["Der Akku lädt auch ohne Stellplatz-Strom nach", "Flach geklebt: kaum zusätzliche Höhe im Fahrtwind", "Kein Bohrloch im Dach, durch das Wasser kommen kann", "Kühlschrank und Licht laufen bei Sonne ohne Kabel"],
    achten: [
      { titel: "Das Dach entscheidet", text: "Ein Hubdach musst du anheben. Schwere Glasmodule machen das mühsam. Deshalb nehmen wir leichte, flexible Module." },
      { titel: "Schatten kostet viel", text: "Schon ein Ast über einem Modul drückt den Ertrag spürbar. Wer gern unter Bäumen steht, sollte lieber mehr Akku als mehr Solar einplanen." },
      { titel: "Laderegler passend zum Akku", text: "Der Regler muss auf Lithium eingestellt sein. Wir stellen ihn auf deinen Akku ein und zeigen dir die Werte in der App." },
    ],
    werte: [["200 Wp", "zwei flexible Module in E-Autark, E-Pro und EV-Signature"], ["Befestigung", "geklebt, ohne Bohrloch im Dach"], ["Anzeige", "Batteriemonitor mit App"]],
    pakete: ["e-autark", "e-pro"], ratgeber: ["solaranlage-wohnwagen-nachruesten", "gasfrei-campen", "was-ist-v2l"],
    faq: [
      { f: "Reicht Solar allein zum Camping ohne Strom?", a: "Für Licht, Kühlschrank und Handys an sonnigen Tagen oft ja. Kochen und Heizen brauchen mehr Energie, dafür sind Akku, V2L oder Landstrom da." },
      { f: "Hält ein geklebtes Solarmodul auf dem Dach?", a: "Ja, wenn der Untergrund passt und richtig vorbereitet ist. Deshalb prüfen wir dein Dach vor dem Angebot." },
      { f: "Kann ich Solar später noch dazunehmen?", a: "Ja. Wenn du das schon beim Akku-Einbau sagst, legen wir die Kabel gleich passend." },
    ],
  },
  {
    slug: "v2l-anschluss",
    name: "V2L-Anschluss einbauen",
    h1: "V2L-Anschluss für deinen Wohnwagen",
    metaTitel: "V2L-Anschluss für den Wohnwagen einbauen",
    beschreibung: "Wohnwagen sicher am E-Auto betreiben: Schutzschalter für ungeerdeten Strom, passende Leitungen und Messung der 230-V-Anlage in Dresden.",
    einleitung: "Dein E-Auto liefert über V2L 230 Volt, meist bis 3,6 kW. Damit der Strom sicher im Wohnwagen ankommt, braucht es mehr als ein Verlängerungskabel. Wir bauen den Anschluss mit passendem Schutzschalter und messen die Anlage durch.",
    ort: "anschluss", paket: "e-ready",
    bringt: ["Personenschutz auch am ungeerdeten Autostrom", "Kochen, Heizen und Laden mit dem Akku deines Autos", "Prüfprotokoll der 230-Volt-Anlage für deine Unterlagen", "Ein Kabel statt Gasflasche und Stromerzeuger"],
    achten: [
      { titel: "Der FI-Schalter allein reicht nicht", text: "Autostrom ist in der Regel nicht geerdet. Der FI-Schalter im Wohnwagen kann einen Fehler dann nicht sicher erkennen. Deshalb sitzt bei uns ein PRCD-K dazwischen." },
      { titel: "Nicht jedes E-Auto kann V2L", text: "Bei vielen Modellen hängt es an Baujahr, Software und Adapter. In unserer Tabelle siehst du, bei welchen Autos Strom herauskommt." },
      { titel: "3,6 kW sind die Grenze", text: "Kochfeld und Heizung auf voller Stufe zusammen können das Auto überlasten. Eine Leistungsbegrenzung verhindert, dass V2L abschaltet." },
    ],
    werte: [["Leistung", "meist bis 3,6 kW mit 230 Volt"], ["Schutz", "V2L-Safe mit PRCD-K"], ["Nachweis", "Prüfprotokoll der 230-V-Anlage"]],
    pakete: ["e-ready", "e-autark", "e-pro", "ev-signature"], ratgeber: ["v2l-wohnwagen-sicher-anschliessen", "e-autos-mit-v2l", "was-ist-v2l"],
    faq: [
      { f: "Kann ich den Wohnwagen direkt an den V2L-Adapter stecken?", a: "Technisch läuft er oft, sicher ist es nicht. Zwischen Auto und Wohnwagen gehört ein Schutzschalter, der auch bei ungeerdeten Stromquellen auslöst." },
      { f: "Welche E-Autos liefern Strom für den Wohnwagen?", a: "Zum Beispiel Kia EV3, EV5, EV6 und EV9, Hyundai Ioniq 5 und 9, VW ID. Buzz und BMW iX3. Bei Škoda und vielen VW kommt es auf Modelljahr und Software an." },
      { f: "Leert der Wohnwagen über Nacht mein Auto?", a: "Kaum. Ein Abend mit Kochen, Licht und acht Stunden leiser Heizung kostet in unserem Rechenbeispiel rund 5 kWh, also etwa 7 % eines 77-kWh-Akkus." },
    ],
  },
  {
    slug: "gasanlage-ausbauen",
    name: "Gasanlage ausbauen",
    h1: "Gasanlage ausbauen und gasfrei campen",
    metaTitel: "Wohnwagen gasfrei umbauen in Dresden",
    beschreibung: "Gasflasche, Regler und Leitungen raus, Induktion und Elektroheizung rein: gasfreier Wohnwagen mit Nachweis, umgebaut bei CarWo in Dresden.",
    einleitung: "Ohne Gas sparst du Flaschen, Prüftermine und Gewicht. Wir bauen die Gasanlage aus oder legen sie still, setzen Induktion und Elektroheizung ein und geben dir den Nachweis für deine Unterlagen.",
    ort: "induktion", paket: "e-ready",
    bringt: ["Keine Gasprüfung mehr, weil es keine Gasanlage mehr gibt", "Rund 16 kg weniger Gewicht mit dem Paket E-Ready", "Mehr Platz, wo vorher die Flaschen standen", "Kochen ohne offene Flamme im kleinen Raum"],
    achten: [
      { titel: "Strom muss die Arbeit übernehmen", text: "Kochen und Heizen brauchen am meisten Leistung. Bevor das Gas rausgeht, rechnen wir mit dir durch, ob V2L, Landstrom und Akku dafür reichen." },
      { titel: "Schwache Plätze", text: "An einer 6-Ampere-Säule stehen rund 1.400 Watt bereit. Ein Kochfeld mit Leistungsbegrenzung oder ein Akku mit PowerAssist hält die Sicherung drin." },
      { titel: "Sauber dokumentiert", text: "Der Ausbau gehört in Fachhände. Du bekommst einen Nachweis, falls Käufer oder Prüfer später danach fragen." },
    ],
    werte: [["Kochen", "Induktionskochfeld mit Leistungsbegrenzung"], ["Heizen", "Truma Eezy, 1.800 W in drei Stufen"], ["Gewicht", "16 kg weniger mit E-Ready"]],
    pakete: ["e-ready", "e-autark", "e-pro", "ev-signature"], ratgeber: ["gasfrei-campen", "wohnwagen-umbau-kosten", "6-ampere-campingplatz"],
    faq: [
      { f: "Muss ein Wohnwagen ohne Gas noch zur Gasprüfung?", a: "Nein. Ohne Flüssiggasanlage gibt es nichts zu prüfen. Wir dokumentieren den Ausbau oder die Stilllegung." },
      { f: "Kann ich nur das Kochfeld tauschen und die Gasheizung behalten?", a: "Dann bleibt die Gasanlage in Betrieb und muss weiter geprüft werden. Sag uns, wie du campst, dann rechnen wir beide Wege durch." },
      { f: "Funktioniert gasfrei auch im Winter?", a: "Mit Landstrom oder V2L ja. Für längeres Freistehen im Winter ist E-Pro gedacht, mit Diesel-Standheizung oder Wärmepumpe." },
    ],
  },
  {
    slug: "elektroheizung",
    name: "Elektroheizung einbauen",
    h1: "Elektroheizung im Wohnwagen einbauen",
    metaTitel: "Elektroheizung im Wohnwagen einbauen",
    beschreibung: "Wohnwagen ohne Gas heizen: Truma Eezy, Wärmepumpe oder Standheizung, passend zu V2L, Landstrom und Akku eingebaut in Dresden.",
    einleitung: "Eine elektrische Heizung ist klein, leicht und braucht keine Flasche. Entscheidend ist, woher der Strom kommt. Wir suchen mit dir die Heizung aus, die zu deinem E-Auto, deinen Plätzen und deiner Reisezeit passt.",
    ort: "heizung", paket: "e-ready",
    bringt: ["Wärme ohne Gasflasche und ohne Abgase im Innenraum", "Nur 2,6 kg Gewicht mit der Truma Eezy", "Kleine Stufe mit 450 Watt läuft auch an schwachen Säulen", "Auf Wunsch Kühlen und Heizen in einem Gerät"],
    achten: [
      { titel: "Verbrauch über Nacht", text: "Acht Stunden auf kleiner Stufe sind 450 Watt mal 8 Stunden, also 3,6 kWh. Aus dem Akku deines E-Autos ist das kein Problem, für den kleinen Akku im Wohnwagen schon." },
      { titel: "Winter ohne Kabel", text: "Wer frei steht, braucht eine Heizung, die wenig Strom zieht. Dafür bauen wir in E-Pro eine Diesel-Standheizung mit CO-Melder oder eine Wärmepumpe ein." },
      { titel: "Hubdach und Wärme", text: "Durch den Stoff am Hubdach geht mehr Wärme verloren als durch feste Wände. Das rechnen wir bei der Auswahl mit ein." },
    ],
    werte: [["Truma Eezy", "1.800 W in drei Stufen, 2,6 kg"], ["Wärmepumpe", "heizt und kühlt, für E-Pro"], ["Autoterm Air 2D", "Diesel-Standheizung mit CO-Melder, für E-Pro"]],
    pakete: ["e-ready", "e-pro"], ratgeber: ["wohnwagen-heizen-ohne-gas", "gasfrei-campen", "6-ampere-campingplatz"],
    faq: [
      { f: "Kann ich mit V2L die ganze Nacht heizen?", a: "Ja. Auf kleiner Stufe braucht die Truma Eezy in acht Stunden 3,6 kWh. Das sind bei einem 77-kWh-Akku knapp 5 %." },
      { f: "Reicht der Akku im Wohnwagen zum Heizen?", a: "Nur kurz. Ein 200-Ah-Akku speichert rund 2,6 kWh, das reicht auf kleiner Stufe für etwa fünf Stunden. Für ganze Nächte brauchst du V2L, Landstrom oder eine Standheizung." },
      { f: "Welche Heizung passt an eine 6-Ampere-Säule?", a: "Die kleine Stufe mit 450 Watt lässt noch Platz für Kühlschrank und Licht. Die volle Stufe mit 1.800 Watt braucht mindestens 10 Ampere." },
    ],
  },
  {
    slug: "rangierhilfe",
    name: "Rangierhilfe nachrüsten",
    h1: "Rangierhilfe am Wohnwagen nachrüsten",
    metaTitel: "Rangierhilfe am Wohnwagen nachrüsten",
    beschreibung: "Wohnwagen per Fernbedienung einparken: Rangierhilfe mit Akku nachrüsten, inklusive Gewichtsprüfung bei CarWo in Dresden.",
    einleitung: "Mit einer Rangierhilfe fährst du den Wohnwagen per Fernbedienung in die Garage oder auf den Stellplatz. Kein Schieben, kein Rangieren mit Anhänger im Rückspiegel. Wir prüfen vorher, ob Gewicht, Rahmen und Akku passen.",
    ort: "rad", paket: "e-pro",
    bringt: ["Allein einparken, auch auf engem Raum", "In die Garage, ohne dass jemand schieben muss", "Der Akku für die Rangierhilfe versorgt auch den Rest im Wohnwagen", "Schont die Kupplung und deinen Rücken"],
    achten: [
      { titel: "30 kg mehr", text: "Die Reich easydriver pro 2.0 wiegt rund 30 kg. Bei 750 kg Gesamtgewicht ist das fast die halbe Zuladung. Plane deshalb eine Auflastung ein." },
      { titel: "Genug Strom", text: "Die Motoren ziehen kurz viel Strom. Der Akku muss das liefern können. In E-Pro sind beide aufeinander abgestimmt." },
      { titel: "Platz am Rahmen", text: "Neben der Achse muss genug Raum sein. Bei älteren Wohnwagen schauen wir uns das vor dem Angebot an." },
    ],
    werte: [["Gerät", "Reich easydriver pro 2.0"], ["Gewicht", "rund 30 kg"], ["Bedienung", "per Fernbedienung"]],
    pakete: ["e-pro"], ratgeber: ["auflastung-mini-wohnwagen", "wohnwagen-garage-masse", "wohnwagen-bis-750-kg"],
    faq: [
      { f: "Lohnt sich eine Rangierhilfe bei einem kleinen Wohnwagen?", a: "Auf ebenem Boden lässt sich ein leichter Wohnwagen auch von Hand schieben. Bei einer steilen Einfahrt, einer engen Garage oder wenn du allein reist, macht sie das Leben leichter." },
      { f: "Braucht die Rangierhilfe einen eigenen Akku?", a: "Nein, sie läuft über den Bordakku. Er muss nur stark genug sein. In E-Pro sind 200 Ah darauf ausgelegt." },
      { f: "Kann ich die Rangierhilfe ohne das Paket E-Pro bekommen?", a: "Frag uns mit Marke, Modell und Baujahr an. Wir prüfen Rahmen, Akku und Gewicht und machen dir ein Angebot." },
    ],
  },
];

export const leistung = (slug: string) => LEISTUNGEN.find((l) => l.slug === slug);
