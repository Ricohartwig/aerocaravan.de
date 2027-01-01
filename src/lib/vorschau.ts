import { datei } from "./bildnamen";

/** Titelbilder für Google, WhatsApp und Co. Ohne Text im Bild, in drei Formaten (16:9, 4:3, 1:1) und 1200 × 630. */
export const VORSCHAU: Record<string, string> = {
  held: "Blaues E-Auto zieht einen flachen Mini Freestyle durch eine Hügellandschaft am Abend",
  "platz-a": "Mini Freestyle mit offenem Hubdach und E-Auto am Abend auf einem Platz am See",
  "platz-b": "Beleuchteter Mini Freestyle bei Nacht, ein gelbes Kabel bringt Strom vom E-Auto",
  "platz-c": "Mini Freestyle mit Licht am späten Abend, versorgt mit Strom aus dem E-Auto",
  "platz-d": "Mini Freestyle mit offenem Hubdach und blauem E-Auto am Morgen auf einer Wiese",
  technik: "Durchsichtiger Wohnwagen mit Lithium-Akku, Wechselrichter, Solar, Kochfeld und V2L-Kabel",
  "motorrad-schiene": "Gelbes Motorrad steht mit Gurten gesichert auf einer Schiene im Mini Freestyle",
  "studio-270-0": "Mini Freestyle 270 mit geschlossenem Hubdach, 3D-Ansicht",
  "studio-290-0": "Mini Freestyle 290 mit geschlossenem Hubdach, 1,98 m hoch, 3D-Ansicht",
  "studio-290-5": "Mini Freestyle 290 mit offenem Hubdach, 3D-Ansicht",
  "studio-320-0": "Mini Freestyle 320 mit geschlossenem Hubdach, 3D-Ansicht",
  "studio-380-0": "Silver 380 mit geschlossenem Hubdach, 3D-Ansicht",
  "studio-442-0": "Silver 442 mit geschlossenem Hubdach, 3D-Ansicht",
};
export const teilbild = (n: string) => ({ url: `/vorschau/${datei(n)}-1200x630.jpg`, alt: VORSCHAU[n] });
export const artikelbilder = (n: string) => ["16x9", "4x3", "1x1"].map((f) => `/vorschau/${datei(n)}-${f}.jpg`);
