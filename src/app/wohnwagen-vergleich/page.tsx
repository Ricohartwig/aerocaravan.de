import Link from "next/link";
import { Brot, Faq } from "@/components/Teile";
import { Vergleich } from "@/components/Vergleich";
import { FLACH } from "@/lib/modelle";
import { meta } from "@/lib/site";

export const metadata = meta({
  title: "Mini Freestyle 270, 290 oder 320?",
  description: "Mini Freestyle 270, 290, 320, Silver 380 und 442 im direkten Vergleich: Maße, Gewicht, Zuladung, Betten, Bad und Preis im gleichen Maßstab.",
  path: "/wohnwagen-vergleich",
  bild: "studio-320-0",
});

const FRAGEN = [
  { f: "Mini Freestyle 290 oder 320, was ist besser?", a: "Der 290 hat einen eigenen Toilettenraum mit Tür und eine Küche im Heck. Der 320 hat zwei Einzelbetten und eine große Hecktür für Räder, dafür steht die Toilette ohne eigene Kabine. Der 320 ist 17 cm länger und kostet 1.500 € mehr." },
  { f: "Wann reicht der Mini Freestyle 270?", a: "Wenn dein E-Auto nur 750 kg ziehen darf oder du viel transportierst. Er wiegt fahrbereit 594 kg und lässt damit 156 kg Zuladung. Küche und Toilette sind nicht fest eingebaut." },
  { f: "Was ist der Unterschied zwischen Mini Freestyle und Silver?", a: "Die Silver-Modelle sind länger, haben feste Betten, eine Duschwanne in Serie und drei Schlafplätze. Dafür brauchst du mindestens 1.000 kg Anhängelast. Beim Fahren sind sie mit 2,00 m nur 2 cm höher." },
];

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Wohnwagen", href: "/wohnwagen" }, { name: "Vergleich", href: "/wohnwagen-vergleich" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s5)" }}>
        <div className="kopf weit"><h1>270, 290 oder 320? Zwei Modelle im Vergleich</h1><p>Wähle zwei Wohnwagen. Beide sind im gleichen Maßstab gezeichnet, der bessere Wert ist gelb markiert.</p></div>
        <Vergleich modelle={FLACH} />
        <p className="hinweis">Quelle: Herstellerkatalog 2027, Gewichte mit 5&nbsp;% Toleranz. Den Beauer X4 findest du auf <Link href="/wohnwagen/beauer-x4">seiner eigenen Seite</Link>.</p>
      </section>
      <section className="abschnitt weiss"><div className="innen"><Faq titel="Welcher passt zu mir?" fragen={FRAGEN} /></div></section>
    </>
  );
}
