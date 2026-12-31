import { Brot } from "./Teile";
import { Kabel } from "./Kabel";
import { Szene } from "./Szene";

/** Seitenkopf mit Szene im Hintergrund */
export function SeitenKopf({ bild, hoch, alt, pfad, children }: { bild: string; hoch?: string; alt: string; pfad: { name: string; href: string }[]; children: React.ReactNode }) {
  return (
    <section className="seitenkopf dunkel">
      <Szene name={bild} hoch={hoch} alt={alt} eilig />
      {bild.startsWith("platz") && <Kabel />}
      <div className="krume"><Brot pfad={pfad} /></div>
      <div className="innen"><div className="seitenkopf-text">{children}</div></div>
    </section>
  );
}
