import Link from "next/link";
import { Szene } from "@/components/Szene";

/** Hinweis auf die Motorradschiene, auf Startseite und Modellseiten */
export function Schiene({ modell }: { modell?: string }) {
  return (
    <section className="schiene dunkel" aria-labelledby="schiene">
      <Szene name="motorrad-schiene" alt="Gläserner Mini Freestyle von der Seite: Ein gelbes Motorrad steht mit Gurten gesichert auf einer Schiene im Wohnwagen" sizes="(min-width: 48rem) 100vw, 170vw" />
      <div className="innen">
        <h2 id="schiene">{modell ? `Dein Motorrad fährt im ${modell} mit` : "Dein Motorrad fährt im Wohnwagen mit"}</h2>
        <div className="stapel"><p>Auf Wunsch bauen wir {modell ? "ihm" : "dem Mini Freestyle 270 und 320"} eine Schiene für Motorräder bis 250&nbsp;kg oder für Fahrräder ein. Du rollst durch die große Hecktür hinein, verzurrst und fährst los.</p><div className="knoepfe"><Link className="knopf" href="/wohnwagen-motorradschiene">Verladen ausprobieren</Link></div></div>
      </div>
    </section>
  );
}
