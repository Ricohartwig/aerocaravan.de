"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";

/** Seiten, deren erstes Bild bis unter die Kopfzeile reicht */
const AUF_BILD = (p: string) => p === "/" || p === "/umbau" || p === "/v2l" || p === "/werkstatt-dresden";

export function Kopf() {
  const pfad = usePathname();
  const [offenFuer, setOffenFuer] = useState<string | null>(null);
  const [oben, setOben] = useState(true);
  const offen = offenFuer === pfad;
  const aktiv = (h: string) => (pfad === h || pfad.startsWith(`${h}/`) ? ("page" as const) : undefined);
  useEffect(() => {
    const lies = () => setOben(scrollY < 40);
    lies();
    addEventListener("scroll", lies, { passive: true });
    return () => removeEventListener("scroll", lies);
  }, [pfad]);
  const bild = AUF_BILD(pfad);
  return (
    <header className={`leiste${bild ? " auf-bild" : ""}${bild && oben && !offen ? " klar" : ""}`}>
      <div className="innen">
        <Link href="/" className="marke" translate="no">
          <svg viewBox="0 0 80 44" width="40" height="22" aria-hidden="true">
            <path d="M3 34 V20 Q3 12 12 12 H50 Q62 12 66 22 L70 34Z" fill="currentColor" />
            <path d="M0 5 H80" stroke="#ffc02e" strokeWidth="5" />
            <circle cx="30" cy="35" r="8" fill="currentColor" stroke="var(--leiste-grund)" strokeWidth="3" />
            <path d="M68 34 H80" stroke="currentColor" strokeWidth="4" />
          </svg>
          <span>AeroCaravan<small>von CarWo Dresden</small></span>
        </Link>
        <nav className="nav" aria-label="Hauptmenü">
          {NAV.map((x) => <Link key={x.href} href={x.href} aria-current={aktiv(x.href)}>{x.label}</Link>)}
        </nav>
        <Link className="knopf" href="/kontakt">Anfragen</Link>
        <button type="button" className="menue-knopf" aria-expanded={offen} aria-controls="menue" onClick={() => setOffenFuer(offen ? null : pfad)}>{offen ? "Zu" : "Menü"}</button>
      </div>
      {offen && (
        <nav id="menue" className="menue innen" aria-label="Menü">
          {NAV.map((x) => <Link key={x.href} href={x.href} aria-current={aktiv(x.href)}>{x.label}</Link>)}
          <Link href="/kontakt">Anfragen</Link>
        </nav>
      )}
    </header>
  );
}
