import Link from "next/link";
export default function NichtGefunden() {
  return <section className="innen abschnitt"><div className="kopf"><h1>Diese Seite gibt es nicht</h1><p>Vielleicht wurde sie verschoben. Hier geht es weiter:</p></div><div className="knoepfe"><Link className="knopf" href="/e-auto-check">E-Auto-Check</Link><Link className="knopf knopf-2" href="/wohnwagen">Alle Wohnwagen</Link></div></section>;
}
