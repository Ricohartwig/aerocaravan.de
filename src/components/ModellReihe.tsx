import { datei } from "@/lib/bildnamen";
import Link from "next/link";
import { FLACH } from "@/lib/modelle";
import { kg, meter } from "@/lib/site";
import { masse } from "./Szene";

/** Alle flachen Modelle im gleichen Maßstab, weil jede Aufnahme dieselbe Kamera nutzt */
export function ModellReihe() {
  return (
    <div className="reihe" tabIndex={0} role="region" aria-label="Fünf flache Wohnwagen im gleichen Maßstab, seitlich verschiebbar">
      <ul>
        {FLACH.map((m, i) => {
          const b = masse(`reihe-${m.kurz}`);
          return (
            <li key={m.slug} style={{ "--b": b.b } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/szenen/${datei(`reihe-${m.kurz}`)}.avif`} width={b.b} height={b.h} alt="" loading={i < 2 ? "eager" : "lazy"} decoding="async" />
              <Link href={`/wohnwagen/${m.slug}`}><strong>{m.kurz}</strong><span>{m.reihe}</span></Link>
              <span className="zahl">{meter(m.laenge)} lang, {kg(m.fahrbereit)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
