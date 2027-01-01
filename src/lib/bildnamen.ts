/**
 * Sprechende Dateinamen für die 3D-Bilder. Im Code heißen die Szenen kurz („held“, „studio-290-0“),
 * im Netz steht, was zu sehen ist. Bildersuchen lesen den Dateinamen mit.
 */
const FEST: Record<string, string> = {
  held: "e-auto-mit-flachem-wohnwagen", "held-hoch": "e-auto-mit-flachem-wohnwagen-hochformat",
  technik: "wohnwagen-umbau-lithium-solar-v2l", "technik-leer": "wohnwagen-durchsichtig-ohne-umbau",
  "wind-flach": "windkanal-flacher-wohnwagen", "wind-hoch": "windkanal-hoher-wohnwagen", "wind-auto": "windkanal-e-auto",
  "motorrad-schiene": "wohnwagen-mit-motorradschiene", motorrad: "motorrad-seitenansicht", ebikes: "zwei-e-bikes-seitenansicht",
};
const TAG: Record<string, string> = { a: "abend", b: "nacht", c: "spaeter-abend", d: "morgen" };
const ART: Record<string, string> = { seite: "seitenansicht", glas: "durchsichtig-mit-schiene", front: "von-vorn", reihe: "freigestellt", og: "hubdach-wohnwagen" };
const reihe = (nr: string) => `${Number(nr) < 350 ? "mini-freestyle" : "silver"}-${nr}`;

export function datei(n: string): string {
  if (FEST[n]) return FEST[n];
  const platz = /^platz-(hoch-)?([a-d])$/.exec(n);
  if (platz) return `wohnwagen-v2l-am-see-${TAG[platz[2]]}${platz[1] ? "-hochformat" : ""}`;
  const studio = /^studio-(\d{3})-(\w)$/.exec(n);
  if (studio) return `${reihe(studio[1])}-hubdach-wohnwagen-${studio[2] === "n" ? "nacht" : studio[2] === "0" ? "zu" : studio[2] === "5" ? "offen" : `auf-${studio[2]}`}`;
  const teil = /^(seite|glas|front|reihe|og)-(\d{3})$/.exec(n);
  return teil ? `${reihe(teil[2])}-${ART[teil[1]]}` : n;
}
