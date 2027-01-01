"use client";
import { Analytics } from "@vercel/analytics/next";
/** Zählt Seitenaufrufe ohne Cookies. Angaben hinter dem Fragezeichen (z. B. Notizen im Formular) werden nicht übertragen. */
export function Messung() {
  return <Analytics beforeSend={(e) => ({ ...e, url: e.url.split("?")[0] })} />;
}
