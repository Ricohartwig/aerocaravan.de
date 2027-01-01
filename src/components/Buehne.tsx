"use client";

import { datei } from "@/lib/bildnamen";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type BuehnenModell = { slug: string; name: string; kurz: string; claim: string; hoehe: string; stehhoehe: string; laenge: string; gewicht: string; schlaf: number; preis: string };

const BILDER = ["0", "1", "2", "3", "4", "5"];
const quelle = (nr: string, s: string) => ({ src: `/szenen/${datei(`studio-${nr}-${s}`)}-1440.avif`, srcSet: `/szenen/${datei(`studio-${nr}-${s}`)}-720.avif 720w, /szenen/${datei(`studio-${nr}-${s}`)}-1440.avif 1440w`, sizes: "(min-width: 75rem) 72rem, 110vw" });

/** Vorführraum: Modell wählen, Hubdach öffnen, Nacht machen */
export function Buehne({ modelle, start, einzeln, eilig = einzeln }: { modelle: BuehnenModell[]; start?: string; einzeln?: boolean; eilig?: boolean }) {
  const [i, setI] = useState(Math.max(0, modelle.findIndex((m) => m.slug === start)));
  const [bild, setBild] = useState(0);
  const [offen, setOffen] = useState(false);
  const [nacht, setNacht] = useState(false);
  const [bereit, setBereit] = useState(false);
  const wurzel = useRef<HTMLDivElement>(null);
  const uhr = useRef<ReturnType<typeof setInterval>>(undefined);
  const m = modelle[i];

  // Restliche Bilder erst laden, wenn die Bühne in die Nähe kommt
  useEffect(() => {
    const el = wurzel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setBereit(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(uhr.current); };
  }, []);

  const fahre = useCallback((auf: boolean) => {
    clearInterval(uhr.current);
    setOffen(auf);
    if (!auf) setNacht(false);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setBild(auf ? 5 : 0); return; }
    uhr.current = setInterval(() => setBild((b) => {
      const z = b + (auf ? 1 : -1);
      if (z <= 0 || z >= 5) clearInterval(uhr.current);
      return Math.min(5, Math.max(0, z));
    }), 85);
  }, []);
  const abend = () => { const an = !nacht; if (an && !offen) fahre(true); setNacht(an); };

  return (
    <div ref={wurzel} className={`vorfuehrung${nacht ? " ist-nacht dunkel" : ""}`}>
      {!einzeln && (
        <div className="innen"><div className="modellwahl" role="group" aria-label="Modell wählen">
          {modelle.map((x, j) => <button key={x.slug} type="button" aria-pressed={i === j} onClick={() => setI(j)}><span>{x.name.replace(/ \d+$/, "")}</span>{x.kurz}</button>)}
        </div></div>
      )}
      <div className="podest">
        <div className="podest-zahl" aria-hidden="true">{m.kurz}</div>
        <div className="podest-bild">
          {BILDER.map((s, j) => (j === 0 || bereit) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={`${m.kurz}-${s}`} {...quelle(m.kurz, s)} width={1440} height={900} alt={j === 0 ? `${m.name}, Fahrhöhe ${m.hoehe}, 3D-Ansicht` : ""} loading={eilig && j === 0 ? "eager" : "lazy"} fetchPriority={eilig && j === 0 ? "high" : undefined} decoding="async" style={{ visibility: bild === j ? "visible" : "hidden", opacity: nacht && bild === 5 ? 0 : 1 }} />
          ))}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {bereit && <img className="nachtbild" {...quelle(m.kurz, "n")} width={1440} height={900} alt="" loading="lazy" decoding="async" style={{ opacity: nacht && bild === 5 ? 1 : 0 }} />}
          <svg viewBox="0 0 1440 900" aria-hidden="true">
            <path d="M-2400 302 L3840 256" stroke="var(--gelb)" strokeWidth="3.5" />
            <text x="1312" y="256" textAnchor="end" fill="currentColor">2 Meter</text>
          </svg>
        </div>
      </div>
      <div className="innen podest-fuss">
        <div className="wahl" role="group" aria-label="Ansicht">
          <button type="button" aria-pressed={offen} onClick={() => fahre(!offen)}>{offen ? "Hubdach schließen" : "Hubdach öffnen"}</button>
          <button type="button" aria-pressed={nacht} onClick={abend}>{nacht ? "Tag" : "Licht an"}</button>
        </div>
        <div className="podest-daten" aria-live="polite">
          {!einzeln && <div className="stapel" style={{ gap: ".35rem" }}><h3>{m.name}</h3><p className="leise">{m.claim}</p></div>}
          <dl className="zahl">
            <div><dt>{offen ? "Stehhöhe innen" : "Höhe beim Fahren"}</dt><dd>{offen ? m.stehhoehe : m.hoehe}</dd></div>
            <div><dt>Länge gesamt</dt><dd>{m.laenge}</dd></div>
            <div><dt>Fahrbereit</dt><dd>{m.gewicht}</dd></div>
            <div><dt>{einzeln ? "Schlafplätze" : "Preis"}</dt><dd>{einzeln ? m.schlaf : `ab ${m.preis}`}</dd></div>
          </dl>
          {!einzeln && <div className="knoepfe"><Link className="knopf" href={`/wohnwagen/${m.slug}`}>{m.name} ansehen</Link></div>}
        </div>
        <p className="hinweis">3D-Ansicht nach Herstellermaßen, kein Foto. Farben, Fenster und Details können abweichen.</p>
      </div>
    </div>
  );
}
