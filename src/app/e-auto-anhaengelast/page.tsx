import Link from "next/link";
import { LastTabelle, type Zeile } from "@/components/LastTabelle";
import { Brot, Faq, JsonLd } from "@/components/Teile";
import { AUTOS, V2L_KURZ } from "@/lib/autos";
import { MODELLE } from "@/lib/modelle";
import { passtAnhaengelast } from "@/lib/rechnen";
import { meta, SITE_URL, STAND, zahl } from "@/lib/site";

const zeilen: Zeile[] = AUTOS.flatMap((a) => a.varianten.map((v) => {
  const m = MODELLE.filter((x) => passtAnhaengelast(v.al, x.zgg, x.fahrbereit) !== "nein");
  const passt = m.length === MODELLE.length ? "Alle sechs Modelle" : m.length ? m.map((x) => x.kurz).join(", ") : "Keinen Wohnwagen";
  return { slug: a.slug, marke: a.marke, auto: a.modell, name: v.name, al: v.al, stuetz: v.al ? a.stuetzlast : undefined, v2l: V2L_KURZ[a.v2l], strom: a.v2l === "ja" || a.v2l === "mj27", passt };
})).sort((a, b) => b.al - a.al || `${a.marke}${a.name}`.localeCompare(`${b.marke}${b.name}`, "de"));
const top = zeilen.filter((z) => z.al >= 2000);

export const metadata = meta({
  title: "E-Auto-Anhängelast: Tabelle 2027",
  description: `Anhängelast, Stützlast und V2L von ${AUTOS.length} E-Autos in einer Tabelle zum Filtern. Mit den Wohnwagen, die dein Elektroauto ziehen darf.`,
  path: "/e-auto-anhaengelast",
});

const FRAGEN = [
  { f: "Welches E-Auto hat die höchste Anhängelast?", a: `In unserer Tabelle führen ${top.filter((z) => z.al === top[0].al).map((z) => `${z.marke} ${z.name}`).join(" und ")} mit ${zahl(top[0].al)} kg gebremst.` },
  { f: "Welche E-Autos dürfen mehr als 2.000 kg ziehen?", a: `${top.filter((z) => z.al > 2000).map((z) => `${z.marke} ${z.name} (${zahl(z.al)} kg)`).join(", ")}. Stand Oktober 2026, gebremst.` },
  { f: "Wo steht die Anhängelast meines E-Autos?", a: "Im Fahrzeugschein in Feld O.1 für gebremste und O.2 für ungebremste Anhänger. Dieser Wert gilt für genau dein Auto und geht jeder Tabelle vor." },
  { f: "Zählt das Leergewicht oder das Gesamtgewicht des Wohnwagens?", a: "Für die Anhängelast zählt, was der Wohnwagen beladen wirklich wiegt. Für den Führerschein zählt dagegen das zulässige Gesamtgewicht aus den Papieren." },
  { f: "Warum ziehen Allradmodelle oft mehr?", a: "Am Berg und auf nassem Boden verteilt sich die Kraft auf vier Räder. Bei vielen Modellen gibt der Hersteller deshalb für die Allradversion eine deutlich höhere Anhängelast frei, zum Beispiel beim VW ID.4 mit 1.800 statt 1.000 kg." },
];

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "E-Auto-Anhängelast", href: "/e-auto-anhaengelast" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s5)" }}>
        <div className="kopf weit"><h1>Anhängelast von <span className="fest">E-Autos:</span> die Tabelle</h1><p>{AUTOS.length} Elektroautos in {zeilen.length} Ausführungen, sortiert nach gebremster Anhängelast. Dazu Stützlast, V2L und die Wohnwagen, die du damit ziehen darfst.</p></div>
        <LastTabelle zeilen={zeilen} />
        <p className="hinweis">Aktuelle Modelle, Stand Oktober 2026. Quellen: ADAC Autokatalog, zusammengestellt von <a href="https://ecampinglotse.de/ratgeber/anhaengelast-e-auto" rel="noopener">E-Camping Lotse</a>, ergänzt um GoingElectric und electrive. Verbindlich ist Feld O.1 in deinem Fahrzeugschein, ältere Baujahre dürfen oft weniger ziehen.</p>
        <div className="knoepfe" style={{ marginTop: "1.5rem" }}><Link className="knopf" href="/e-auto-check">Reichweite und Führerschein prüfen</Link><Link className="knopf knopf-2" href="/wohnwagen">Wohnwagen ansehen</Link></div>
      </section>
      <section className="abschnitt weiss"><div className="innen"><Faq titel="Fragen zur Anhängelast" fragen={FRAGEN} /></div></section>
      <JsonLd daten={{ "@context": "https://schema.org", "@type": "Dataset", name: "Anhängelast, Stützlast und V2L von Elektroautos", description: `Gebremste Anhängelast, Stützlast und V2L-Fähigkeit von ${AUTOS.length} Elektroautos in ${zeilen.length} Ausführungen, Stand Oktober 2026.`, url: `${SITE_URL}/e-auto-anhaengelast`, dateModified: STAND, inLanguage: "de-DE", isAccessibleForFree: true, creator: { "@id": `${SITE_URL}/#carwo` }, isBasedOn: "https://ecampinglotse.de/ratgeber/anhaengelast-e-auto", variableMeasured: ["Anhängelast gebremst in kg", "Stützlast in kg", "V2L"] }} />
    </>
  );
}
