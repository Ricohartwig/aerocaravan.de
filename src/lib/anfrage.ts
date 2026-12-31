export const THEMEN = [
  { id: "gespann", text: "Passt mein E-Auto? Gespann prüfen lassen" },
  { id: "kauf", text: "Angebot für einen Wohnwagen" },
  { id: "umbau", text: "V2L-Umbau, auch für meinen vorhandenen Wohnwagen" },
  { id: "termin", text: "Besichtigung in Dresden" },
  { id: "sonstiges", text: "Etwas anderes" },
] as const;

export type Anfrage = {
  thema: string; name: string; email: string; telefon: string; auto: string;
  nachricht: string; zustimmung: boolean; /** Honigtopf */ firma: string;
};
export type Fehler = Partial<Record<"name" | "email" | "nachricht" | "zustimmung", string>>;

export function pruefe(a: Anfrage): Fehler {
  const f: Fehler = {};
  if (a.name.trim().length < 2) f.name = "Trag deinen Namen ein.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email.trim())) f.email = "Trag eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.de.";
  if (a.nachricht.trim().length < 5) f.nachricht = "Schreib kurz, was du wissen möchtest.";
  if (!a.zustimmung) f.zustimmung = "Setz den Haken, damit wir dir antworten dürfen.";
  return f;
}
