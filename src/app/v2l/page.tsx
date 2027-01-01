import Link from "next/link";
import { AkkuSimulator } from "@/components/AkkuSimulator";
import { SeitenKopf } from "@/components/SeitenKopf";
import { Faq } from "@/components/Teile";
import { AUTOS } from "@/lib/autos";
import { meta, STAND_TEXT } from "@/lib/site";

export const metadata = meta({
  title: "V2L im Wohnwagen: Akku laden und simulieren",
  description: "So lädst du den Lithium-Akku im Wohnwagen mit V2L aus dem E-Auto. Simulator für Ladezeit, Geräte und Laufzeit nach dem Ausschalten.",
  path: "/v2l",
  bild: "platz-b",
});

const FRAGEN = [
  { f: "Wie lange dauert es, einen 200-Ah-Akku per V2L zu laden?", a: "Etwa zwei Stunden von leer auf voll, wenn das Ladegerät im Wohnwagen 100 A liefert. Mit 70 A sind es knapp drei Stunden." },
  { f: "Warum lädt der Akku nicht mit vollen 3,6 kW?", a: "Weil Ladegerät und Batterie den Strom begrenzen. Für LiFePO4-Akkus empfehlen Hersteller meist höchstens die halbe Kapazität als Ladestrom, bei 200 Ah also 100 A. Das sind rund 1,3 kW." },
  { f: "Muss V2L die ganze Nacht an bleiben?", a: "Nein. Ist der Akku im Wohnwagen voll, kannst du V2L ausschalten. Kühlschrank und Licht laufen dann mit 200 Ah rund 21 Stunden, wenn sie zusammen 110 Watt brauchen." },
  { f: "Kann ich ohne V2L auf Induktion kochen?", a: "Mit einem Wechselrichter im Wohnwagen ja. Der MultiPlus 12/1600 schafft dauerhaft 1.300 Watt, der MultiPlus-II 12/3000 schafft 2.400 Watt." },
  { f: "Wie viel Reichweite kostet mich eine Akkuladung?", a: "Ein 200-Ah-Akku speichert rund 2,6 kWh, mit Ladeverlusten gibt dein Auto etwa 2,8 kWh ab. Bei 22 kWh je 100 km entspricht das ungefähr 13 km Fahrt ohne Wohnwagen." },
];

export default function Seite() {
  const mit = AUTOS.filter((a) => a.v2l === "ja" || a.v2l === "mj27");
  return (
    <>
      <SeitenKopf bild="platz-c" hoch="platz-hoch-c" alt="Mini Freestyle unter Sternenhimmel, das E-Auto liefert den Strom" pfad={[{ name: "V2L", href: "/v2l" }]}>
        <h1>V2L im Wohnwagen: laden, ausschalten, weiter campen</h1>
        <p>V2L (Vehicle-to-Load) heißt: Dein E-Auto gibt über einen Adapter 230 Volt ab, meist bis 3,6&nbsp;kW. Damit versorgst du den Wohnwagen direkt oder lädst seinen Lithium-Akku.</p>
      </SeitenKopf>
      <section className="abschnitt dunkel" id="stromrechner">
        <div className="innen"><div className="kopf weit"><h2>Akku-Simulator</h2><p>Wähle Akku und Technik, lass die Zeit laufen und schalte V2L aus. Dann siehst du, wie lange deine Geräte durchhalten.</p></div><AkkuSimulator /></div>
      </section>
      <section className="abschnitt weiss">
        <div className="innen zwei">
          <div className="stapel-3">
            <h2>So läuft es in der Praxis</h2>
            <ol className="punkte">
              <li>Du kommst an und steckst den V2L-Adapter an dein Auto.</li>
              <li>Ein PRCD-K schützt dich am ungeerdeten Autostrom.</li>
              <li>Das Ladegerät im Wohnwagen füllt den Lithium-Akku, die Geräte laufen mit.</li>
              <li>Ist der Akku voll, schaltest du V2L aus. Dein Auto schläft, der Wohnwagen läuft weiter.</li>
              <li>Vor der Abfahrt oder am nächsten Abend lädst du nach.</li>
            </ol>
            <p className="achtung"><strong>Bitte nicht improvisieren:</strong> Der FI-Schalter im Wohnwagen schützt am V2L-Strom nicht zuverlässig. Lass den Anschluss von einer Elektrofachkraft machen. <Link href="/ratgeber/v2l-wohnwagen-sicher-anschliessen">Warum das so ist</Link></p>
          </div>
          <div className="stapel-3">
            <h2>E-Autos mit V2L</h2>
            <ul className="linkliste" style={{ gridTemplateColumns: "1fr" }}>{mit.filter((a) => a.varianten.some((v) => v.al)).map((a) => <li key={a.slug}><Link href={a.seite ? `/wohnwagen-fuer/${a.slug}` : "/ratgeber/e-autos-mit-v2l"}>{a.marke} {a.modell}<span>{a.v2l === "ja" ? "ja" : "neuere Modelle"}</span></Link></li>)}</ul>
            <p className="hinweis">Stand {STAND_TEXT}. Ob dein Auto V2L hat, hängt von Modelljahr, Ausstattung und Software ab.</p>
          </div>
        </div>
      </section>
      <section className="abschnitt"><div className="innen"><Faq titel="Fragen zu V2L und Akku" fragen={FRAGEN} /></div></section>
    </>
  );
}
