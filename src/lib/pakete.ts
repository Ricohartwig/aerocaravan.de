export type Paket = {
  slug: string;
  name: string;
  kurz: string;
  titel: string;
  faq: { f: string; a: string }[];
  kg: number;
  kgHinweis?: string;
  ziel: string;
  passt: string[];
  leistet: string[];
  teile: { name: string; nutzen: string }[];
  grenze?: string;
};

/** Umfang laut CarWo-Konzept 2027. Preise auf Anfrage. */
export const PAKETE: Paket[] = [
  {
    slug: "e-ready",
    name: "E-Ready",
    kurz: "Gas raus, Strom rein",
    titel: "Gasfreier Umbau mit V2L",
    faq: [{ f: "Kann ich mit E-Ready auch ohne V2L kochen?", a: "Am Campingplatz mit Landstrom ja. Ganz ohne Kabel nicht, dafür brauchst du den Wechselrichter aus E-Autark." }, { f: "Warum wird der Wohnwagen leichter?", a: "Gasflaschen, Regler, Leitungen und Kocher fallen weg. Das wiegt mehr als Akku, Induktionsfeld und Heizung zusammen. Unterm Strich sind es rund 16 kg weniger." }, { f: "Muss mein Wohnwagen danach noch zur Gasprüfung?", a: "Nein. Ohne Flüssiggasanlage gibt es nichts zu prüfen. Den Ausbau oder die Stilllegung dokumentieren wir für deine Unterlagen." }],
    kg: -16,
    ziel: "Du willst ohne Gas reisen und den Wohnwagen sicher am E-Auto betreiben.",
    passt: ["mini-freestyle-270", "mini-freestyle-290", "mini-freestyle-320"],
    leistet: ["Kochen, Heizen und Kühlen nur mit Strom", "V2L-Anschluss mit passendem Schutzschalter", "Keine Gasprüfung mehr, weil es keine Gasanlage mehr gibt"],
    grenze: "Induktion und Heizung laufen, solange Autostrom oder Landstrom anliegt. Willst du auch ohne Kabel kochen, brauchst du den Wechselrichter aus E-Autark.",
    teile: [
      { name: "Gasanlage ausgebaut oder stillgelegt", nutzen: "Mit Nachweis für deine Unterlagen" },
      { name: "Induktionskochfeld mit Leistungsbegrenzung", nutzen: "Läuft auch an schwachen Anschlüssen" },
      { name: "Truma Eezy, 1.800 W", nutzen: "Elektrisch heizen in drei Stufen, nur 2,6 kg schwer" },
      { name: "100-Ah-LiFePO4-Akku", nutzen: "Licht und Kühlschrank laufen auch ohne Kabel" },
      { name: "V2L-Safe mit PRCD-K", nutzen: "Personenschutz am ungeerdeten Autostrom" },
      { name: "Prüfprotokoll der 230-V-Anlage", nutzen: "Gemessen und unterschrieben" },
    ],
  },
  {
    slug: "e-autark",
    name: "E-Autark",
    kurz: "Solar und Reserve für schwache Stellplätze",
    titel: "Solar und Akku im Wohnwagen",
    faq: [{ f: "Was bringt PowerAssist am Campingplatz?", a: "Du stellst ein, wie viel Ampere die Säule hergibt. Braucht ein Gerät kurz mehr, kommt der Rest aus dem Akku. So bleibt die Platzsicherung drin." }, { f: "Wie viel Leistung habe ich ohne Kabel?", a: "Der MultiPlus 12/1600 liefert dauerhaft 1.300 Watt. Eine Induktionsplatte auf mittlerer Stufe geht damit, zwei große Geräte gleichzeitig nicht." }, { f: "Lädt mein E-Auto den Akku im Wohnwagen?", a: "Ja, wenn es V2L hat. Das Ladegerät schafft 70 Ampere, ein leerer 200-Ah-Akku ist damit in knapp drei Stunden voll." }],
    kg: 8,
    ziel: "Du stehst gern auf Plätzen mit 6 oder 10 Ampere oder ein paar Tage ganz ohne Strom.",
    passt: ["mini-freestyle-290", "mini-freestyle-320", "silver-380", "silver-442"],
    leistet: ["Alles aus E-Ready", "Akku hilft bei Lastspitzen, die Platzsicherung bleibt drin", "Solar lädt nach, auch während du unterwegs bist"],
    teile: [
      { name: "180 bis 200 Ah LiFePO4", nutzen: "Rund 2,3 bis 2,6 kWh Speicher" },
      { name: "Victron MultiPlus 12/1600 mit PowerAssist", nutzen: "Begrenzt den Landstrom und ergänzt aus dem Akku" },
      { name: "200 Wp flexibles Solar, geklebt", nutzen: "Ohne Bohrloch im Dach" },
      { name: "Batteriemonitor mit App", nutzen: "Du siehst, was rein und raus geht" },
    ],
  },
  {
    slug: "e-pro",
    name: "E-Pro",
    kurz: "Vollausbau für Winter und Freistehen",
    titel: "Vollausbau für den Winter",
    faq: [{ f: "Welche Heizung ist dabei?", a: "Du wählst zwischen der Diesel-Standheizung Autoterm Air 2D mit CO-Melder und einer Wärmepumpe, die im Sommer auch kühlt." }, { f: "Wie viel wiegt E-Pro?", a: "Rund 36 kg mehr als vorher, davon 30 kg für die Rangierhilfe. Plane dafür eine Auflastung ein." }, { f: "Was schafft der Wechselrichter?", a: "Der MultiPlus-II 12/3000 liefert dauerhaft 2.400 Watt. Damit laufen Induktion und Kaffeemaschine auch gleichzeitig." }],
    kg: 36,
    kgHinweis: "ohne Rangierhilfe nur 6 kg",
    ziel: "Du reist das ganze Jahr, stehst frei und willst den Wohnwagen per Fernbedienung einparken.",
    passt: ["mini-freestyle-320", "silver-380", "silver-442"],
    leistet: ["Alles aus E-Autark mit stärkerer Technik", "Heizen im Winter ohne Landstrom", "Rangieren auf Knopfdruck"],
    teile: [
      { name: "200 Ah LiFePO4 für Kälte", nutzen: "Auch bei Frost einsatzbereit" },
      { name: "Victron MultiPlus-II 12/3000", nutzen: "2.400 W Dauerleistung" },
      { name: "Autoterm Air 2D oder Wärmepumpe", nutzen: "Wärme ohne Gas, mit CO-Melder" },
      { name: "Reich easydriver pro 2.0", nutzen: "Rangierhilfe mit rund 30 kg" },
      { name: "Reifendruckkontrolle", nutzen: "Warnt, bevor es kritisch wird" },
    ],
  },
  {
    slug: "ev-signature",
    name: "EV-Signature für X4",
    kurz: "Der X4, komplett elektrisch",
    titel: "der X4 ohne Gas",
    faq: [{ f: "Was bleibt vom X4 ab Werk erhalten?", a: "Kompressorkühlschrank und elektrischer Boiler sind Serie und bleiben. Die Batterie erweitern wir von 100 auf 200 Ah." }, { f: "Reicht die Zuladung im X4?", a: "Der X4 hat rund 150 kg Zuladung. Weil die Gasanlage wegfällt, wird er durch den Umbau etwa 2 kg leichter." }, { f: "Kann ich danach ohne Kabel kochen?", a: "Ja. Der MultiPlus-II 12/3000 liefert dauerhaft 2.400 Watt aus dem Akku." }],
    kg: -2,
    ziel: "Dein X4 soll ohne Gas laufen und mit dem Strom von Auto, Platz und Dach auskommen.",
    passt: ["beauer-x4"],
    leistet: ["Nutzt Lithiumbatterie, Kühlschrank und Boiler ab Werk weiter", "Induktion statt Gas", "Schont die 150 kg Zuladung"],
    teile: [
      { name: "Gasanlage ausgebaut oder stillgelegt", nutzen: "Mit Nachweis" },
      { name: "Akku auf 200 Ah LiFePO4 erweitert", nutzen: "Doppelte Reserve" },
      { name: "Victron MultiPlus-II 12/3000 mit PowerAssist", nutzen: "Für Induktion und Boiler" },
      { name: "2 × 100 Wp flexibles Solar", nutzen: "Lädt auch auf dem Parkplatz" },
      { name: "V2L-Safe mit PRCD-K, Reifendruckkontrolle", nutzen: "Sicher am Autostrom und auf der Autobahn" },
    ],
  },
];

export const paket = (slug: string) => PAKETE.find((p) => p.slug === slug);

export type Extra = { id: string; name: string; /** fehlt, wenn kein Herstellerwert vorliegt */ kg?: number; preis?: number; nur?: "x4" | "flach"; /** nur für diese Modelle */ modelle?: string[] };
export const EXTRAS: Extra[] = [
  { id: "markise", name: "Markise", kg: 15, nur: "flach" },
  { id: "komfort", name: "Komfort-Paket mit Wassertanks", kg: 9, nur: "flach" },
  { id: "sicherheit", name: "Safety-Paket mit Antischlingerkupplung", kg: 24, nur: "flach" },
  { id: "mover", name: "Rangierhilfe", kg: 30, nur: "flach" },
  { id: "schiene", name: "Motorrad- und Fahrradschiene bis 250 kg", nur: "flach", modelle: ["mini-freestyle-270", "mini-freestyle-320"] },
  { id: "clesana", name: "Wasserlose Toilette Clesana C1", kg: 14, nur: "flach" },
  { id: "x4-klima", name: "Klimaanlage mit Heizfunktion", kg: 21, preis: 3320, nur: "x4" },
  { id: "x4-mover", name: "Rangierhilfe mit zwei Motoren", preis: 1920, nur: "x4" },
  { id: "x4-markise", name: "Thule-Markise, 1,90 m", preis: 990, nur: "x4" },
  { id: "x4-clesana", name: "Clesana-C1-Toilette", kg: 14, preis: 1460, nur: "x4" },
];
