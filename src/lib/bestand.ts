/**
 * Sofort verfügbare Wohnwagen. Sobald hier der erste Eintrag steht, erscheint die Seite
 * /wohnwagen-sofort-verfuegbar samt Menüeintrag und Sitemap von allein. Verkauft = Eintrag löschen.
 *
 * Beispiel:
 * { id: "mf290-001", modell: "mini-freestyle-290", zustand: "neu", preis: 19990, baujahr: 2027, lieferung: "sofort",
 *   extras: ["Auflastung 1.200 kg", "Truma Eezy"], fotos: ["/bestand/mf290-001-aussen.webp"], text: "Ausstellungsfahrzeug in Dresden." }
 */
export type Fahrzeug = { id: string; modell: string; zustand: "neu" | "gebraucht"; preis: number; baujahr: number; lieferung: string; extras: string[]; fotos: string[]; text?: string };
export const BESTAND: Fahrzeug[] = [];
