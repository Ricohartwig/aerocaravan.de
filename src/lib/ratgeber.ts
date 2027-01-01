import { HELFER } from "./ratgeber-helfer";
import { MEHR } from "./ratgeber-mehr";

export type Block =
  | { t: "h"; text: string }
  | { t: "p"; text: string }
  | { t: "liste"; punkte: string[] }
  | { t: "schritte"; punkte: string[] }
  | { t: "tabelle"; kopf: string[]; zeilen: string[][]; titel: string }
  | { t: "achtung"; text: string }
  | { t: "cta"; text: string; href: string; label: string };

export type Artikel = {
  slug: string;
  titel: string;
  metaTitel: string;
  beschreibung: string;
  thema: "Reichweite" | "V2L & Strom" | "Kauf & Recht" | "Camping-Praxis";
  kurzantwort: string;
  bloecke: Block[];
  faq: { f: string; a: string }[];
  quellen?: { name: string; url: string }[];
  weiter: string[];
  /** Datum der letzten inhaltlichen Änderung, sonst gilt STAND. Nur ändern, wenn sich wirklich etwas geändert hat. */
  stand?: string;
};

const Q = {
  boxberg: { name: "promobil: Verbrauchstest in Boxberg, März 2026", url: "https://www.promobil.de/tipps/grosser-wohnwagen-mehr-reichweite-beim-verbrauchstest-warum-aerodynamik-leichtbau-schlaegt/" },
  ev5: { name: "electrive: Kia EV5 mit Mini-Caravan, August 2026", url: "https://www.electrive.net/2026/08/23/vehicle-to-live-wenn-der-kia-ev5-zum-camping-akku-wird/" },
  v2l: { name: "ADAC: Wie sicher ist Vehicle-to-Load?", url: "https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/elektroauto/vehicle-to-load/" },
  gas: { name: "ADAC: Gasprüfung bei Wohnmobil und Wohnwagen", url: "https://www.adac.de/news/gaspruefung-camper-wohnwagen/" },
  last: { name: "E-Camping Lotse: Anhängelasten nach ADAC Autokatalog, Oktober 2026", url: "https://ecampinglotse.de/ratgeber/anhaengelast-e-auto" },
  uebersicht: { name: "Green Car Gear: Welche E-Autos haben V2L, Dezember 2026", url: "https://greencargear.de/blogs/blog/welche-elektroautos-haben-v2l" },
  freestyle: { name: "promobil: Mini Freestyle 270, 290 und 320 im Überblick", url: "https://www.promobil.de/wohnwagen/neuheiten/mini-freestyle-270-290-und-320-im-ueberblick/" },
};

export const ARTIKEL: Artikel[] = [
  {
    slug: "wohnwagen-mit-elektroauto-ziehen",
    titel: "Wohnwagen mit dem Elektroauto ziehen: So klappt es",
    metaTitel: "Wohnwagen mit Elektroauto ziehen: Der komplette Ratgeber",
    beschreibung: "Anhängelast, Reichweite, Führerschein, Laden und Strom am Stellplatz: alles, was du für den Urlaub mit E-Auto und Wohnwagen wissen musst.",
    thema: "Kauf & Recht",
    kurzantwort: "Ja, viele E-Autos dürfen einen Wohnwagen ziehen, meist zwischen 750 und 2.000 kg. Entscheidend für die Reichweite ist weniger das Gewicht als die Höhe des Wohnwagens und dein Tempo.",
    bloecke: [
      { t: "h", text: "Drei Fragen klären, ob es passt" },
      { t: "schritte", punkte: [
        "Anhängelast: Feld O.1 im Fahrzeugschein nennt den gebremsten Höchstwert. Er gilt für das tatsächliche Gewicht des Wohnwagens.",
        "Führerschein: Bis 750 kg zulässigem Gesamtgewicht reicht Klasse B immer. Darüber zählt die Summe aus Auto (Feld F.2) und Wohnwagen.",
        "Stützlast: Sie steht am Typenschild der Kupplung. Der kleinere Wert von Auto und Wohnwagen gilt.",
      ] },
      { t: "h", text: "Warum die Höhe wichtiger ist als das Gewicht" },
      { t: "p", text: "Im Verbrauchstest von CARAVANING und promobil brauchte ein Tesla Model Y mit einem leichten, 2,59 m hohen Wohnwagen mehr Strom als mit einem 600 kg schwereren, aber besser geformten Modell. Bei gleichmäßiger Fahrt schiebt das Auto vor allem Luft zur Seite." },
      { t: "p", text: "Ein Mini Freestyle ist beim Fahren nur 1,98 m hoch. Das sind rund 60 cm weniger als üblich, und diese 60 cm liegen genau dort, wo hinter dem Autodach der Wind ankommt." },
      { t: "h", text: "Tempo ist dein Gasfuß für die Reichweite" },
      { t: "p", text: "Der Luftwiderstand wächst mit dem Quadrat der Geschwindigkeit. Im selben Test stieg der Verbrauch von 39,0 auf 53,3 kWh je 100 km, als das Gespann statt 80 mit 100 km/h fuhr. Mit 85 bis 90 km/h fährst du deshalb längere Etappen und lädst seltener." },
      { t: "h", text: "Laden mit Wohnwagen" },
      { t: "p", text: "Plane Ladeparks mit Durchfahrt ein. Dort lädst du, ohne abzukuppeln. Ein kurzes Gespann hilft: Ein Mini Freestyle 270 misst mit Deichsel nur 3,95 m." },
      { t: "cta", text: "In einer Minute siehst du, welche Wohnwagen dein Auto ziehen darf und wie weit du kommst.", href: "/e-auto-check", label: "E-Auto-Check starten" },
    ],
    faq: [
      { f: "Welches E-Auto ist das beste Zugfahrzeug?", a: "Eines mit großem Akku, genug Anhängelast und schnellem Laden. Unter den verbreiteten Modellen sind das zum Beispiel BMW iX3, Audi A6 e-tron, Kia EV6 und Hyundai Ioniq 5 mit großem Akku sowie Tesla Model Y." },
      { f: "Halbiert ein Wohnwagen die Reichweite?", a: "Bei einem hohen Wohnwagen und Tempo 100 ungefähr ja. Mit einem flachen Wohnwagen und Tempo 85 bis 90 fällt der Verlust deutlich kleiner aus." },
    ],
    quellen: [Q.boxberg, Q.last],
    weiter: ["reichweite-mit-wohnwagen", "fuehrerschein-b96-elektroauto", "was-ist-v2l"],
  },
  {
    slug: "reichweite-mit-wohnwagen",
    titel: "Reichweite mit Wohnwagen: Was am E-Auto wirklich Strom kostet",
    metaTitel: "E-Auto-Reichweite mit Wohnwagen: Messwerte und Rechnung",
    beschreibung: "Messwerte aus dem Prüfzentrum, eine nachvollziehbare Rechnung und fünf Hebel, mit denen dein E-Auto-Gespann weiter kommt.",
    thema: "Reichweite",
    kurzantwort: "Bei Tempo 90 kostet ein 2,59 m hoher Wohnwagen nach unserer Rechnung rund 24 kWh je 100 km zusätzlich. Für einen 1,98 m hohen Mini Freestyle rechnen wir mit 9 bis 16 kWh.",
    bloecke: [
      { t: "h", text: "Was gemessen wurde" },
      { t: "p", text: "CARAVANING und promobil ließen im März 2026 ein Tesla Model Y Performance auf dem Bosch-Prüfgelände Boxberg konstant fahren, einmal allein und einmal mit Wohnwagen." },
      { t: "tabelle", titel: "Verbrauch Tesla Model Y in Boxberg", kopf: ["Fahrt", "80 km/h", "100 km/h"], zeilen: [
        ["Ohne Wohnwagen", "nicht angegeben", "24,3 kWh"],
        ["Wohnwagen 1.000 kg, 2,59 m hoch", "39,0 kWh", "53,3 kWh"],
        ["Wohnwagen 1.600 kg, günstigere Form", "37,1 kWh", "50,0 kWh"],
      ] },
      { t: "p", text: "Der schwerere Wohnwagen brauchte weniger. Das Gewicht spielt bei gleichmäßiger Fahrt also eine kleinere Rolle als Fläche und Form." },
      { t: "h", text: "Was wir daraus rechnen" },
      { t: "p", text: "Aus diesen Werten lässt sich ablesen, wie viel Strom allein der Wohnwagen kostet. Diesen Luftanteil übertragen wir auf andere Aufbauten: vorsichtig nach der gesamten Stirnfläche, günstig nach der Fläche, die über das Auto hinausragt. Dazwischen liegt der erwartbare Wert." },
      { t: "tabelle", titel: "Berechneter Mehrverbrauch bei Tempo 90 je 100 km", kopf: ["Wohnwagen", "Fahrhöhe", "Mehrverbrauch"], zeilen: [
        ["Mini Freestyle 270, 290, 320", "1,98 m", "9 bis 16 kWh"],
        ["Silver 380 und 442", "2,00 m", "9 bis 16 kWh"],
        ["Beauer X4", "2,65 m, nur 1,95 m breit", "20 bis 22 kWh"],
        ["Üblicher Wohnwagen", "2,59 m", "24 kWh"],
      ] },
      { t: "achtung", text: "Das ist eine Rechnung, keine Messung. Einen unabhängigen Vergleichstest mit Mini Freestyle und Beauer X4 gibt es noch nicht. Wind, Kälte und Berge verändern jeden Wert." },
      { t: "p", text: "Die Größenordnung passt zu Fahrten aus der Praxis: electrive kam mit einem Kia EV5 und einem niedrigen 750-kg-Caravan auf 404 km mit rund 24,4 kWh je 100 km aus, gemischt aus Autobahn und Landstraße." },
      { t: "h", text: "Fünf Hebel für mehr Reichweite" },
      { t: "liste", punkte: [
        "Flacher Wohnwagen: wirkt auf jedem Kilometer.",
        "Tempo 85 bis 90 statt 100: spart im Boxberg-Vergleich zweistellig Prozent.",
        "Räder nach innen: Alles auf Dach und Deichsel steht im Wind.",
        "Reifendruck am oberen Wert: senkt den Rollwiderstand und die Reifentemperatur.",
        "Akku vorheizen: Im Winter lädt das Auto sonst langsamer.",
      ] },
      { t: "cta", text: "Rechne mit deinem eigenen Verbrauch und Akku.", href: "/e-auto-check", label: "Reichweite berechnen" },
    ],
    faq: [
      { f: "Wie viel verbraucht ein Tesla Model Y mit Wohnwagen?", a: "Im Boxberg-Test mit einem 2,59 m hohen Wohnwagen 39,0 kWh je 100 km bei Tempo 80 und 53,3 kWh bei Tempo 100." },
      { f: "Bringt ein leichter Wohnwagen mehr Reichweite?", a: "Beim Anfahren und am Berg ja. Auf der Autobahn zählt vor allem, wie viel Fläche im Wind steht." },
    ],
    quellen: [Q.boxberg, Q.ev5],
    weiter: ["hubdach-wohnwagen-vorteile", "wohnwagen-mit-elektroauto-ziehen", "ladestopp-mit-wohnwagen"],
  },
  {
    slug: "was-ist-v2l",
    titel: "V2L einfach erklärt: Dein E-Auto als Steckdose für den Wohnwagen",
    metaTitel: "V2L beim Camping: Was es kann und welche Autos es haben",
    beschreibung: "Vehicle-to-Load versorgt den Wohnwagen aus dem Auto. Was 3,6 kW leisten, welche E-Autos es können und worauf du achten musst.",
    thema: "V2L & Strom",
    kurzantwort: "V2L steht für Vehicle-to-Load. Das Auto gibt über einen Adapter 230 Volt ab, meist bis 3,6 kW. Das reicht für Kühlschrank, Licht und eine Induktionsplatte gleichzeitig.",
    bloecke: [
      { t: "h", text: "Was du mit 3,6 kW betreiben kannst" },
      { t: "tabelle", titel: "Beispielwerte, maßgeblich ist das Typenschild", kopf: ["Gerät", "Leistung"], zeilen: [
        ["Kompressorkühlschrank", "rund 50 W"],
        ["LED-Licht und Ladegeräte", "rund 60 W"],
        ["Kaffeemaschine", "rund 1.000 W"],
        ["Einzelne Induktionsplatte", "rund 1.200 W auf mittlerer Stufe"],
        ["Truma Eezy", "450, 900 oder 1.800 W"],
      ] },
      { t: "p", text: "Kochen und Heizen gleichzeitig wird knapp, nacheinander geht alles. Eine Leistungsbegrenzung am Kochfeld verhindert, dass das Auto abschaltet." },
      { t: "h", text: "Wie viel Akku ein Camping-Tag kostet" },
      { t: "p", text: "Ein Rechenbeispiel für 18 bis 7 Uhr: Kühlschrank 0,65 kWh, Licht und Laden 0,24 kWh, eine halbe Stunde Induktion 0,6 kWh, Kaffee 0,1 kWh. Das sind rund 1,6 kWh oder zwei Prozent eines 77-kWh-Akkus. Heizt du acht Stunden mit 450 Watt, kommen 3,6 kWh dazu." },
      { t: "h", text: "Welche Autos es können" },
      { t: "p", text: "Hyundai, Kia und die meisten BYD sind Vorreiter. VW liefert V2L bei ID.4 und ID.7 ab Modelljahr 2027 mit ID. Software 6.0, Škoda und Audi bei neueren Fahrzeugen. Die in Europa verkauften Tesla Model 3 und Model Y können es nach Stand Dezember 2026 nicht." },
      { t: "achtung", text: "Steck den Wohnwagen nicht einfach an den V2L-Adapter. Der Strom aus dem Auto ist meist nicht geerdet, dein FI-Schalter arbeitet dann nicht wie gewohnt." },
      { t: "cta", text: "Unser Paket E-Ready macht deinen Wohnwagen fit für den Strom aus dem Auto.", href: "/umbau/e-ready", label: "E-Ready ansehen" },
    ],
    faq: [
      { f: "Kann ich mit V2L die ganze Nacht heizen?", a: "Ja, wenn das Auto V2L dauerhaft zulässt. Die Truma Eezy braucht auf der kleinen Stufe 450 Watt, in acht Stunden sind das 3,6 kWh." },
      { f: "Bricht V2L bei niedrigem Akkustand ab?", a: "Bei vielen Autos stellst du eine Grenze ein, zum Beispiel 20 Prozent. So bleibt genug für die Fahrt zur nächsten Ladesäule." },
    ],
    quellen: [Q.v2l, Q.uebersicht],
    weiter: ["v2l-wohnwagen-sicher-anschliessen", "e-autos-mit-v2l", "gasfrei-campen"],
  },
  {
    slug: "v2l-wohnwagen-sicher-anschliessen",
    titel: "Wohnwagen an V2L anschließen: Warum der FI-Schalter nicht reicht",
    metaTitel: "V2L am Wohnwagen: FI-Schutz, PRCD-K und sicherer Anschluss",
    beschreibung: "Am Strom aus dem E-Auto arbeitet der FI-Schalter des Wohnwagens nicht wie am Campingplatz. Was dahintersteckt und wie der Anschluss sicher wird.",
    thema: "V2L & Strom",
    kurzantwort: "V2L ist meist ein ungeerdetes Netz. Der FI-Schalter im Wohnwagen löst beim ersten Fehler dort nicht zuverlässig aus. Zwischen Auto und Wohnwagen gehört deshalb ein dafür gemachter Schutzschalter, zum Beispiel ein PRCD-K.",
    bloecke: [
      { t: "h", text: "Was am Campingplatz anders ist" },
      { t: "p", text: "Am Stellplatz bekommst du geerdeten Strom. Berührst du ein defektes Gehäuse, fließt Fehlerstrom zur Erde, der FI-Schalter merkt das und schaltet ab. Fachleute nennen das ein TN- oder TT-Netz." },
      { t: "p", text: "Am V2L-Adapter fehlt dieser Weg zur Erde meist. Ein erster Fehler bleibt unbemerkt. Kommt ein zweiter dazu, kann es gefährlich werden. Der ADAC weist ausdrücklich darauf hin, dass beim Verbinden der beiden Netzformen eigene Schutzmaßnahmen nötig sind." },
      { t: "h", text: "Was wir einbauen" },
      { t: "liste", punkte: [
        "Einen PRCD-K, einen Schutzschalter für mobile Stromerzeuger nach DIN VDE 0661.",
        "Eine klare Trennung zwischen Landstrom und Autostrom, damit nie beides gleichzeitig anliegt.",
        "Leitungen und Sicherungen, die zu 3,6 kW passen.",
        "Eine Messung der gesamten 230-Volt-Anlage mit Protokoll für deine Unterlagen.",
      ] },
      { t: "achtung", text: "Arbeiten an 230 Volt gehören in die Hände einer Elektrofachkraft. Selbstbau-Adapter mit Erdungsbrücke können lebensgefährlich sein." },
      { t: "h", text: "Das kannst du selbst tun" },
      { t: "liste", punkte: [
        "Nur den V2L-Adapter des Autoherstellers oder einen geprüften verwenden.",
        "Kabel ganz abrollen und trocken legen.",
        "Vor dem Anstecken alle großen Verbraucher ausschalten.",
        "Den Testknopf am Schutzschalter vor jeder Reise drücken.",
      ] },
      { t: "cta", text: "Du hast schon einen Wohnwagen? Wir rüsten auch andere Marken um.", href: "/kontakt?thema=umbau", label: "Umbau anfragen" },
    ],
    faq: [
      { f: "Reicht ein PRCD-S?", a: "Dieser Typ prüft den Schutzleiter und ist für geerdete Netze gedacht. An einer ungeerdeten Quelle lässt er sich in der Regel nicht einschalten. Für mobile Stromerzeuger ist der PRCD-K vorgesehen." },
      { f: "Gilt das auch für Powerstations?", a: "Ja, auch sie liefern meist ungeerdeten Strom. Der Anschluss an den Wohnwagen braucht dieselbe Vorsicht." },
    ],
    quellen: [Q.v2l],
    weiter: ["was-ist-v2l", "6-ampere-campingplatz", "gasfrei-campen"],
  },
  {
    slug: "e-autos-mit-v2l",
    titel: "Welche E-Autos mit V2L einen Wohnwagen ziehen dürfen",
    metaTitel: "E-Autos mit V2L und Anhängelast: Tabelle 2026/2027",
    beschreibung: "Strom liefern und ziehen: Diese E-Autos können beides. Tabelle mit V2L-Leistung, Anhängelast und passendem Wohnwagen.",
    thema: "V2L & Strom",
    kurzantwort: "Beides zusammen bieten vor allem Hyundai Ioniq 5 und Ioniq 9, Kia EV3, EV5, EV6 und EV9, BMW iX3 sowie neuere VW ID.4 und ID.7 ab Modelljahr 2027.",
    bloecke: [
      { t: "tabelle", titel: "V2L und Anhängelast im Überblick", kopf: ["Auto", "V2L", "Anhängelast gebremst"], zeilen: [
        ["Hyundai Ioniq 5", "bis 3,6 kW", "750 bis 1.600 kg"],
        ["Hyundai Ioniq 9", "bis 3,6 kW", "1.600 bis 2.500 kg"],
        ["Kia EV3, 81 kWh", "bis 3,6 kW", "1.000 bis 1.500 kg"],
        ["Kia EV5 Frontantrieb", "bis 3,6 kW", "1.200 kg"],
        ["Kia EV6", "bis 3,6 kW", "750 bis 1.800 kg"],
        ["Kia EV9", "bis 3,6 kW", "900 bis 2.500 kg"],
        ["BMW iX3 50 xDrive", "ja", "2.000 kg"],
        ["VW ID.4 und ID.7", "bis 3,6 kW ab Modelljahr 2027", "1.000 bis 1.800 kg"],
        ["Škoda Elroq und Enyaq", "neuere Fahrzeuge, rund 3,6 kW", "1.000 bis 2.200 kg"],
        ["Tesla Model 3 und Model Y", "nein (Europa)", "1.000 und 1.600 kg"],
      ] },
      { t: "p", text: "Die Spannen kommen von verschiedenen Akkus und Antrieben. Ein Ioniq 5 mit kleinem Akku darf weniger als die Hälfte eines Ioniq 5 mit großem Akku ziehen. Verbindlich ist immer Feld O.1 in deinem Fahrzeugschein." },
      { t: "h", text: "Dein Auto hat kein V2L?" },
      { t: "p", text: "Dann bringt der Wohnwagen seinen Strom selbst mit. Ein Lithium-Akku mit 200 Ah speichert rund 2,6 kWh, Solar auf dem Dach lädt nach. Für Kühlschrank, Licht und einmal Kochen am Tag reicht das gut." },
      { t: "cta", text: "Wähle dein Auto und sieh sofort, was passt.", href: "/e-auto-check", label: "Mein E-Auto prüfen" },
    ],
    faq: [
      { f: "Kann man V2L nachrüsten?", a: "Am Auto selbst in der Regel nicht, das muss Hardware und Software vom Hersteller hergeben. Nachrüsten kannst du Akku, Wechselrichter und Solar im Wohnwagen." },
      { f: "Hat der VW ID.3 V2L und eine Anhängelast?", a: "V2L kommt erst mit dem ID.3 Neo. Einen Wohnwagen darf der ID.3 nicht ziehen, seine Kupplung ist nur für Fahrradträger freigegeben." },
    ],
    quellen: [Q.last, Q.uebersicht, Q.ev5, Q.v2l],
    weiter: ["was-ist-v2l", "wohnwagen-mit-elektroauto-ziehen", "v2l-wohnwagen-sicher-anschliessen"],
  },
  {
    slug: "fuehrerschein-b96-elektroauto",
    titel: "B, B96 oder BE: Der Führerschein für E-Auto und Wohnwagen",
    metaTitel: "Führerschein für E-Auto mit Wohnwagen: B, B96 oder BE?",
    beschreibung: "E-Autos sind schwer, deshalb reicht Klasse B mit Wohnwagen oft nicht. So rechnest du richtig und bekommst B96 an einem Tag.",
    thema: "Kauf & Recht",
    kurzantwort: "Bis 750 kg Wohnwagen-Gesamtgewicht reicht Klasse B immer. Darüber darf das Gespann mit B zusammen 3.500 kg haben, mit B96 4.250 kg. Alles darüber braucht BE.",
    bloecke: [
      { t: "h", text: "So rechnest du" },
      { t: "p", text: "Es zählen die zulässigen Gesamtmassen, nicht das tatsächliche Gewicht: Feld F.2 deines Autos plus zulässiges Gesamtgewicht des Wohnwagens." },
      { t: "tabelle", titel: "Beispiele mit einem E-SUV, Feld F.2 = 2.600 kg", kopf: ["Wohnwagen", "Summe", "Klasse"], zeilen: [
        ["Mini Freestyle mit 750 kg", "3.350 kg", "B"],
        ["Silver 380 mit 1.000 kg", "3.600 kg", "B96"],
        ["Mini Freestyle 320 mit 1.200 kg", "3.800 kg", "B96"],
        ["Beauer X4 mit 1.350 kg", "3.950 kg", "B96"],
        ["Silver 442 mit 1.300 kg", "3.900 kg", "B96"],
      ] },
      { t: "h", text: "B96 gibt es ohne Prüfung" },
      { t: "p", text: "B96 ist keine eigene Klasse, sondern eine Schlüsselzahl. Du machst eine Schulung in der Fahrschule, meist an einem Tag mit Theorie und Fahrpraxis. Eine Prüfung gibt es nicht. Danach trägt die Führerscheinstelle die Zahl ein." },
      { t: "liste", punkte: [
        "Fahrschule in deiner Nähe nach dem B96-Kurs fragen.",
        "Teilnahmebescheinigung mit Passfoto zur Führerscheinstelle bringen.",
        "Erst nach dem Eintrag losfahren.",
      ] },
      { t: "h", text: "Tempo 100 mit Wohnwagen" },
      { t: "p", text: "In Deutschland gilt mit Anhänger grundsätzlich Tempo 80. Mit Tempo-100-Zulassung darfst du auf Autobahnen schneller fahren. Für die Reichweite empfehlen wir trotzdem 85 bis 90 km/h." },
      { t: "cta", text: "Der E-Auto-Check rechnet dir die Klasse mit deinem Feld F.2 aus.", href: "/e-auto-check", label: "Führerschein prüfen" },
    ],
    faq: [
      { f: "Reicht Klasse B für einen 750-kg-Wohnwagen hinter einem schweren E-Auto?", a: "Ja. Bis 750 kg zulässigem Gesamtgewicht darf der Wohnwagen an jedes Auto der Klasse B, auch wenn beide zusammen mehr als 3.500 kg haben." },
      { f: "Was kostet B96?", a: "Das legt jede Fahrschule selbst fest. Rechne mit meist 300 bis 500 Euro plus Gebühr für den Eintrag." },
    ],
    weiter: ["wohnwagen-mit-elektroauto-ziehen", "auflastung-mini-wohnwagen", "wohnwagen-bis-750-kg"],
  },
  {
    slug: "gasfrei-campen",
    titel: "Gasfrei campen: Wohnwagen ohne Gasflasche und Gasprüfung",
    metaTitel: "Gasfreier Wohnwagen: Umbau, Vorteile und Gasprüfung 2027",
    beschreibung: "Seit Juni 2025 ist die Gasprüfung im Wohnwagen Pflicht. Was ein gasfreier Umbau bringt, was er wiegt und wie du elektrisch kochst und heizt.",
    thema: "V2L & Strom",
    kurzantwort: "Ein Wohnwagen ohne Gasanlage braucht keine Gasprüfung nach G 607. Du sparst Gewicht, tauschst keine Flaschen mehr und kochst mit Strom aus Auto, Platz oder Solar.",
    bloecke: [
      { t: "h", text: "Was seit Juni 2025 gilt" },
      { t: "p", text: "Seit dem 19. Juni 2025 müssen alle Wohnwagen und Wohnmobile mit Flüssiggasanlage alle zwei Jahre zur Gasprüfung. Das regelt § 60 der Straßenverkehrs-Zulassungs-Ordnung. Die Prüfung kostet laut ADAC meist 40 bis 80 Euro, wer sie vergisst, zahlt 15 bis 60 Euro Bußgeld." },
      { t: "p", text: "Ohne Gasanlage gibt es nichts zu prüfen. Wichtig ist, dass der Ausbau oder die Stilllegung fachgerecht erfolgt und dokumentiert ist." },
      { t: "h", text: "Was sich im Alltag ändert" },
      { t: "liste", punkte: [
        "Kochen: Induktion ist schneller und macht weniger Kondenswasser.",
        "Kühlen: Die aktuellen Mini Freestyle haben ab Werk einen Kompressorkühlschrank, der ohne Gas auskommt.",
        "Heizen: Eine kleine elektrische Heizung reicht für Übergangszeit und Sommernächte. Für den Winter braucht es mehr Leistung oder eine Standheizung.",
        "Gewicht: Flaschen, Regler, Leitungen und Kocher fallen weg. Beim Paket E-Ready wird der Wohnwagen trotz neuer Technik rund 16 kg leichter.",
      ] },
      { t: "h", text: "Für wen Gas weiter sinnvoll ist" },
      { t: "p", text: "Wer viele Wochen im Winter frei steht und kein Auto mit V2L hat, braucht eine starke Alternative zum Heizen. Dafür gibt es E-Pro mit Standheizung oder Wärmepumpe. Wir beraten dich ehrlich, was zu deinen Reisen passt." },
      { t: "cta", text: "Vier feste Pakete mit klarem Inhalt und Gewicht. Den Preis bekommst du für dein Fahrzeug.", href: "/umbau", label: "Umbaupakete ansehen" },
    ],
    faq: [
      { f: "Darf ich die Gasanlage selbst ausbauen?", a: "Lass das von einer Fachwerkstatt machen. Undichte Reste sind gefährlich, und ohne Nachweis fehlt dir der Beleg, dass keine Anlage mehr vorhanden ist." },
      { f: "Was kostet der gasfreie Umbau?", a: "Das hängt von Modell und Umfang ab. Unser Paket E-Ready enthält Induktion, elektrische Heizung, Lithium-Akku und den V2L-Anschluss. Den Preis nennen wir dir auf Anfrage für dein Fahrzeug." },
    ],
    quellen: [Q.gas],
    weiter: ["v2l-wohnwagen-sicher-anschliessen", "6-ampere-campingplatz", "was-ist-v2l"],
  },
  {
    slug: "6-ampere-campingplatz",
    titel: "6 Ampere am Campingplatz: So bleibt die Sicherung drin",
    metaTitel: "6 oder 10 Ampere am Campingplatz: Strom clever nutzen",
    beschreibung: "Viele Stellplätze liefern nur 6 oder 10 Ampere. Was damit geht, was nicht, und wie ein Akku die Lastspitzen übernimmt.",
    thema: "V2L & Strom",
    kurzantwort: "6 Ampere sind 1.380 Watt, 10 Ampere 2.300 Watt. Induktion plus Wasserkocher ist damit zu viel. Ein Wechselrichter mit Akku-Unterstützung liefert die Differenz aus der Batterie.",
    bloecke: [
      { t: "tabelle", titel: "Was deine Säule hergibt", kopf: ["Absicherung", "Leistung", "Reicht für"], zeilen: [
        ["6 A", "1.380 W", "Kühlschrank, Licht und eine kleine Kochstufe"],
        ["10 A", "2.300 W", "Kühlschrank, Licht und eine Induktionsplatte"],
        ["16 A", "3.680 W", "Kochen und Heizen auf kleiner Stufe"],
      ] },
      { t: "h", text: "Der Trick mit dem Akku" },
      { t: "p", text: "Ein Kombigerät wie der Victron MultiPlus begrenzt, wie viel es aus der Säule zieht. Brauchst du kurz mehr, legt es den Rest aus dem Akku dazu. Danach lädt es den Akku langsam wieder auf. Du stellst einmal 6 oder 10 Ampere ein und musst nicht mehr rechnen." },
      { t: "h", text: "Und das E-Auto?" },
      { t: "p", text: "Lade dein Auto nicht ungefragt an der Stellplatzsäule. Viele Plätze verbieten es, weil Leitungen und Abrechnung nicht dafür ausgelegt sind. Frag an der Rezeption nach einer Wallbox oder lade vor der Anreise am Schnelllader." },
      { t: "cta", text: "Trage deine Geräte ein und sieh, ob die Sicherung hält.", href: "/v2l#stromrechner", label: "Stromrechner öffnen" },
    ],
    faq: [
      { f: "Wie viel Watt sind 6 Ampere?", a: "Bei 230 Volt sind es 1.380 Watt." },
      { f: "Welches Paket hilft bei schwachen Stellplätzen?", a: "E-Autark. Es enthält 180 bis 200 Ah Lithium und einen Wechselrichter, der Lastspitzen aus dem Akku deckt." },
    ],
    weiter: ["was-ist-v2l", "gasfrei-campen", "ladestopp-mit-wohnwagen"],
  },
  {
    slug: "hubdach-wohnwagen-vorteile",
    titel: "Hubdach-Wohnwagen: Flach fahren, drinnen stehen",
    metaTitel: "Hubdach-Wohnwagen für E-Autos: Vorteile und Grenzen",
    beschreibung: "Ein Hubdach macht den Wohnwagen beim Fahren unter zwei Meter niedrig. Was das für Reichweite, Garage und Alltag bedeutet.",
    thema: "Reichweite",
    kurzantwort: "Ein Hubdach-Wohnwagen fährt mit eingeklapptem Dach und wird erst am Ziel hoch. Der Mini Freestyle ist beim Fahren 1,98 m hoch und bietet innen 1,87 m Stehhöhe.",
    bloecke: [
      { t: "h", text: "Drei Vorteile, die du jeden Tag merkst" },
      { t: "liste", punkte: [
        "Weniger Verbrauch: Rund 60 cm Aufbau stehen nicht im Fahrtwind.",
        "Garage statt Stellplatzmiete: 1,98 m passen durch viele Tore. Miss vorher nach, auch die Breite von 2,03 m.",
        "Weniger Seitenwind: Niedrige Wohnwagen bieten Böen und überholenden Lkw weniger Angriffsfläche.",
      ] },
      { t: "h", text: "Welche Modelle es gibt" },
      { t: "tabelle", titel: "Unsere flachen Wohnwagen", kopf: ["Modell", "Fahrhöhe", "Stehhöhe innen", "Länge gesamt"], zeilen: [
        ["Mini Freestyle 270", "1,98 m", "1,87 m", "3,95 m"],
        ["Mini Freestyle 290", "1,98 m", "1,87 m", "4,42 m"],
        ["Mini Freestyle 320", "1,98 m", "1,87 m", "4,59 m"],
        ["Silver 380", "2,00 m", "1,95 m", "5,31 m"],
        ["Silver 442", "2,00 m", "1,95 m", "5,91 m"],
      ] },
      { t: "h", text: "Worauf du achten solltest" },
      { t: "p", text: "Bist du größer als 1,87 m, probiere die Stehhöhe vor dem Kauf aus oder nimm einen Silver mit 1,95 m. Und klapp das Dach nur trocken ein, sonst bleibt Feuchtigkeit im Stoff." },
      { t: "cta", text: "Alle sechs Modelle mit Maßen, Gewicht und Preis im Vergleich.", href: "/wohnwagen", label: "Modelle vergleichen" },
    ],
    faq: [
      { f: "Ist ein Hubdach-Wohnwagen wintertauglich?", a: "Für Übergangszeit und milde Winter ja, mit passender Heizung. Der Stoff im Hubdach dämmt weniger als eine feste Wand." },
      { f: "Passt ein Mini Freestyle in jede Garage?", a: "Nein. Er braucht mehr als 1,98 m lichte Höhe und 2,03 m Breite. Miss am Tor an der engsten Stelle." },
    ],
    quellen: [Q.freestyle],
    weiter: ["reichweite-mit-wohnwagen", "wohnwagen-bis-750-kg", "auflastung-mini-wohnwagen"],
  },
  {
    slug: "wohnwagen-bis-750-kg",
    titel: "Wohnwagen bis 750 kg für E-Autos: Was wirklich hineinpasst",
    metaTitel: "Wohnwagen bis 750 kg für E-Autos: Zuladung und Modelle",
    beschreibung: "750 kg klingen einfach: Klasse B, fast jedes E-Auto. Doch die Zuladung ist knapp. Welche Modelle passen und wann sich eine Auflastung lohnt.",
    thema: "Kauf & Recht",
    kurzantwort: "Bei 750 kg zulässigem Gesamtgewicht bleiben beim Mini Freestyle 270 rund 156 kg Zuladung, beim 290 sind es 71 kg und beim 320 noch 58 kg.",
    bloecke: [
      { t: "tabelle", titel: "Zuladung bei 750 und 1.200 kg", kopf: ["Modell", "Fahrbereit", "Frei bei 750 kg", "Frei bei 1.200 kg"], zeilen: [
        ["Mini Freestyle 270", "594 kg", "156 kg", "606 kg"],
        ["Mini Freestyle 290", "679 kg", "71 kg", "521 kg"],
        ["Mini Freestyle 320", "692 kg", "58 kg", "508 kg"],
      ] },
      { t: "h", text: "Was du mitnimmst, wiegt mehr als gedacht" },
      { t: "liste", punkte: [
        "Wasser: 1 kg je Liter, ein voller 20-Liter-Kanister also 20 kg",
        "Markise: rund 15 kg",
        "Safety-Paket mit Antischlingerkupplung: rund 24 kg",
        "Dazu Bettzeug, Kleidung, Geschirr, Vorräte, Stühle und Räder",
      ] },
      { t: "p", text: "Kanister, Markise und Safety-Paket allein ergeben 59 kg. Der 320 wäre damit bei 750 kg schon voll, bevor der erste Koffer drin ist." },
      { t: "h", text: "Unsere Empfehlung" },
      { t: "p", text: "Darf dein E-Auto nur 750 kg ziehen, nimm den 270. Sind 1.200 kg erlaubt, nimm den 290 oder 320 mit Auflastung. Dazwischen, bei 1.000 kg, zählt das tatsächliche Gewicht: Wiege den gepackten Wohnwagen einmal vor der ersten Reise." },
      { t: "cta", text: "Der Konfigurator zeigt live, wie viel Zuladung nach Umbau und Extras bleibt.", href: "/konfigurator", label: "Gewicht planen" },
    ],
    faq: [
      { f: "Welcher Wohnwagen unter 750 kg hat eine Toilette?", a: "Der Mini Freestyle 290 mit eigenem Toilettenraum und der 320 mit Kassettentoilette unter einer Möbelblende." },
      { f: "Was passiert bei Überladung?", a: "Es drohen Bußgeld und Ärger mit der Versicherung, vor allem aber verlängert sich der Bremsweg. Eine Fahrt auf eine öffentliche Waage kostet wenige Euro." },
    ],
    weiter: ["auflastung-mini-wohnwagen", "fuehrerschein-b96-elektroauto", "hubdach-wohnwagen-vorteile"],
  },
  {
    slug: "auflastung-mini-wohnwagen",
    titel: "Auflastung beim Mini-Wohnwagen: Wann sich 1.200 kg lohnen",
    metaTitel: "Mini-Wohnwagen auflasten: 750 auf 1.200 kg mit E-Auto",
    beschreibung: "Mit der Auflastung ab Werk wächst die Zuladung um 450 kg. Was das für Führerschein, Anhängelast und E-Auto bedeutet.",
    thema: "Kauf & Recht",
    kurzantwort: "Mini Freestyle 270, 290 und 320 gibt es ab Werk mit 1.200 kg zulässigem Gesamtgewicht, Silver 380 und 442 mit 1.300 kg. Du gewinnst Zuladung, brauchst hinter den meisten E-Autos aber B96.",
    bloecke: [
      { t: "h", text: "Was sich ändert" },
      { t: "liste", punkte: [
        "450 kg mehr Zuladung beim Mini Freestyle",
        "Platz für Akku, Solar, Markise und E-Bikes",
        "Führerschein: hinter einem E-SUV meist B96 statt B",
        "Anhängelast: Dein Auto muss das tatsächliche Gewicht ziehen dürfen",
      ] },
      { t: "h", text: "Mein Auto darf nur 1.000 kg. Geht das trotzdem?" },
      { t: "p", text: "Ja. Die Anhängelast begrenzt, was der Wohnwagen wirklich wiegt. Ein Mini Freestyle mit 1.200 kg Gesamtgewicht darf also hinter ein Auto mit 1.000 kg Anhängelast, solange er gepackt nicht schwerer als 1.000 kg ist. Für den Führerschein zählen aber die vollen 1.200 kg." },
      { t: "h", text: "Gleich mitbestellen" },
      { t: "p", text: "Wähle die Auflastung beim Kauf. Nachträglich ist sie aufwendiger, weil Fahrwerk und Papiere angepasst werden müssen." },
      { t: "cta", text: "Vergleiche beide Gewichtsklassen für dein Wunschmodell.", href: "/konfigurator", label: "Konfigurator öffnen" },
    ],
    faq: [
      { f: "Welche Klasse brauche ich mit aufgelastetem Mini Freestyle?", a: "Addiere 1.200 kg zu Feld F.2 deines Autos. Bis 3.500 kg reicht B, bis 4.250 kg B96, darüber BE." },
      { f: "Wird der Wohnwagen durch die Auflastung schwerer?", a: "Das Leergewicht ändert sich kaum. Es steigt nur das, was er tragen darf." },
    ],
    weiter: ["wohnwagen-bis-750-kg", "fuehrerschein-b96-elektroauto", "wohnwagen-mit-elektroauto-ziehen"],
  },
  {
    slug: "ladestopp-mit-wohnwagen",
    titel: "Laden mit Wohnwagen: Ohne Abkuppeln durch den Urlaub",
    metaTitel: "E-Auto mit Wohnwagen laden: Tipps für Ladestopps",
    beschreibung: "Durchfahrtslader finden, Etappen planen, entspannt laden: So kommst du mit E-Auto und Wohnwagen ohne Stress ans Ziel.",
    thema: "Camping-Praxis",
    kurzantwort: "Such vor der Fahrt Ladeparks mit Durchfahrt, plane Etappen mit 10 bis 20 Prozent Reserve und lade bis 80 Prozent. Kurze Gespanne finden deutlich leichter einen Platz.",
    bloecke: [
      { t: "h", text: "Vor der Fahrt" },
      { t: "schritte", punkte: [
        "Rechne deine Etappe mit dem Verbrauch deines Gespanns, nicht mit dem Bordcomputer-Wert ohne Wohnwagen.",
        "Such in Lade-Apps nach Durchfahrtsladern. Spezialisiert darauf ist evCaravan.de.",
        "Merke dir je Stopp eine zweite Möglichkeit in der Nähe.",
        "Heize den Akku vor, dann lädt das Auto von Anfang an schnell.",
      ] },
      { t: "h", text: "Am Ladepark" },
      { t: "liste", punkte: [
        "Nimm die Säule am Rand oder die mit Durchfahrt.",
        "Blockiere keine zweite Säule, wenn andere warten.",
        "Musst du abkuppeln, hilft eine Rangierhilfe am Wohnwagen. Einen Mini Freestyle unter 750 kg schieben zwei Leute auf ebenem Asphalt auch von Hand.",
      ] },
      { t: "h", text: "Bis 80 Prozent reicht" },
      { t: "p", text: "Über 80 Prozent lädt fast jedes E-Auto deutlich langsamer. Zwei kurze Stopps sind meist schneller als ein langer, und eine Pause nach zwei Stunden mit Wohnwagen tut ohnehin gut." },
      { t: "h", text: "Ladekosten im Griff" },
      { t: "p", text: "Spontanes Laden mit Bankkarte ist oft am teuersten. Für den Urlaubsmonat lohnt sich häufig ein Monatstarif eines Anbieters mit vielen Schnellladern auf deiner Route. Vergleiche kurz vor der Reise, denn die Preise ändern sich oft." },
      { t: "cta", text: "Berechne zuerst, wie lang deine Etappen werden.", href: "/e-auto-check", label: "Etappe berechnen" },
    ],
    faq: [
      { f: "Muss ich zum Laden immer abkuppeln?", a: "Nein. An Ladeparks mit Durchfahrt bleibt der Wohnwagen dran. Such sie vor der Fahrt heraus, denn nicht jeder Ladepark hat eine." },
      { f: "Wie lang ist ein Gespann mit Mini Freestyle?", a: "Mit einem 4,70 m langen E-SUV und dem Mini Freestyle 270 rund 8,65 m, mit dem 320 rund 9,30 m." },
    ],
    weiter: ["reichweite-mit-wohnwagen", "wohnwagen-mit-elektroauto-ziehen", "6-ampere-campingplatz"],
  },
  ...MEHR,
  ...HELFER,
];

export const artikel = (slug: string) => ARTIKEL.find((a) => a.slug === slug);
