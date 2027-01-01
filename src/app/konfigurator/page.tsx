import { Konfigurator } from "@/components/Konfigurator";
import { Brot } from "@/components/Teile";
import { MODELLE } from "@/lib/modelle";
import { meta } from "@/lib/site";

export const metadata = meta({
  title: "Wohnwagen-Konfigurator mit Gewichtsanzeige",
  description: "Modell, Auflastung, V2L-Umbau und Extras wählen und live sehen, wie viel Zuladung bleibt. Für Mini Freestyle, Silver und Beauer X4.",
  path: "/konfigurator",
  bild: "studio-320-0",
});

export default async function Seite({ searchParams }: { searchParams: Promise<{ modell?: string | string[] }> }) {
  const q = (await searchParams).modell;
  const start = typeof q === "string" && MODELLE.some((m) => m.slug === q) ? q : undefined;
  return (
    <>
      <Brot pfad={[{ name: "Konfigurator", href: "/konfigurator" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="kopf weit"><h1>Stell deinen Wohnwagen zusammen</h1><p>Die Waage rechnet mit: Bei jedem Umbau und jedem Extra siehst du, wie viel Zuladung übrig bleibt.</p></div>
        <Konfigurator key={start ?? "std"} start={start} />
      </section>
    </>
  );
}
