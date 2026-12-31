import Link from "next/link";
import { PAKETE } from "@/lib/pakete";

export function PaketListe() {
  return (
    <div className="pakete">
      {PAKETE.map((p) => (
        <article className="paket" key={p.slug}>
          <h3>{p.name}</h3>
          <p><strong>{p.kurz}.</strong> {p.ziel}</p>
          <ul>{p.leistet.map((l) => <li key={l}>{l}</li>)}</ul>
          <p className="leise zahl">Gewicht: {p.kg > 0 ? `${p.kg} kg mehr` : `${-p.kg} kg weniger`}{p.kgHinweis ? `, ${p.kgHinweis}` : ""}. Preis auf Anfrage.</p>
          <p><Link className="textlink" href={`/umbau/${p.slug}`}>Inhalt von {p.name}</Link></p>
        </article>
      ))}
    </div>
  );
}
