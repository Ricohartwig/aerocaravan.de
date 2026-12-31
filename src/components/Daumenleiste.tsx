"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FIRMA } from "@/lib/site";

/** Anrufen und Anfragen auf dem Handy. Erscheint nach dem ersten Bildschirm, verschwindet am Formular und in der Fußzeile. */
export function Daumenleiste() {
  const pfad = usePathname();
  const [da, setDa] = useState(false);
  useEffect(() => {
    if (pfad === "/kontakt") return;
    let formular = false;
    const lies = () => setDa(scrollY > innerHeight * 0.9 && !formular);
    const io = new IntersectionObserver((e) => { for (const x of e) (x.target as HTMLElement).dataset.sicht = x.isIntersecting ? "1" : ""; formular = !!document.querySelector('form[data-sicht="1"], footer[data-sicht="1"]'); lies(); });
    document.querySelectorAll("main form, footer").forEach((x) => io.observe(x));
    addEventListener("scroll", lies, { passive: true });
    lies();
    return () => { io.disconnect(); removeEventListener("scroll", lies); };
  }, [pfad]);
  const an = da && pfad !== "/kontakt";
  return (
    <div className={`daumen${an ? " da" : ""}`} inert={!an}>
      <a className="knopf knopf-2" href={`tel:${FIRMA.telLink}`}>Anrufen</a>
      <Link className="knopf" href="/kontakt">Anfragen</Link>
    </div>
  );
}
