/**
 * Echte Umbauten mit Fotos. Sobald hier der erste Eintrag steht, erscheint /umbau-beispiele von allein.
 * Nur Umbauten eintragen, die es wirklich gab, und nur mit Erlaubnis des Kunden.
 */
export type Beispiel = { id: string; titel: string; wohnwagen: string; paket: string; monat: string; vorher: string; nachher: string; text: string; werte: [string, string][] };
export const BEISPIELE: Beispiel[] = [];
