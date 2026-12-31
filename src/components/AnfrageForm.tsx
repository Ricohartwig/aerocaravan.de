"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { FIRMA } from "@/lib/site";
import { pruefe, THEMEN, type Anfrage, type Fehler } from "@/lib/anfrage";

export function AnfrageForm() {
  const q = useSearchParams();
  const form = useRef<HTMLFormElement>(null);
  const [fehler, setFehler] = useState<Fehler>({});
  const [status, setStatus] = useState<"offen" | "sendet" | "fertig" | "gescheitert">("offen");
  const [mail, setMail] = useState("");
  const themaStart = THEMEN.some((t) => t.id === q.get("thema")) ? (q.get("thema") as string) : "gespann";
  const notiz = (q.get("notiz") ?? "").slice(0, 900);

  async function senden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const a: Anfrage = {
      thema: String(d.get("thema") ?? ""), name: String(d.get("name") ?? ""), email: String(d.get("email") ?? ""),
      telefon: String(d.get("tel") ?? ""), auto: String(d.get("auto") ?? ""), nachricht: String(d.get("nachricht") ?? ""),
      zustimmung: d.get("zustimmung") === "on", firma: String(d.get("firma") ?? ""),
    };
    const f = pruefe(a);
    setFehler(f);
    const erstes = Object.keys(f)[0];
    if (erstes) {
      form.current?.querySelector<HTMLElement>(`[name="${erstes}"]`)?.focus();
      return;
    }
    setStatus("sendet");
    const thema = THEMEN.find((t) => t.id === a.thema)?.text ?? "Anfrage";
    setMail(`mailto:${FIRMA.mail}?subject=${encodeURIComponent(`Anfrage AeroCaravan: ${thema}`)}&body=${encodeURIComponent(`Name: ${a.name}\nTelefon: ${a.telefon || "keine Angabe"}\nE-Auto: ${a.auto || "keine Angabe"}\n\n${a.nachricht}`)}`);
    try {
      const r = await fetch("/api/anfrage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) });
      setStatus(r.ok ? "fertig" : "gescheitert");
    } catch {
      setStatus("gescheitert");
    }
  }

  if (status === "fertig") {
    return (
      <div className="werkzeug stapel" role="status">
        <h3>Deine Anfrage ist da.</h3>
        <p>Wir prüfen dein Gespann und melden uns persönlich bei dir. Wenn es eilt, ruf an: <a href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a></p>
      </div>
    );
  }

  const F = ({ id }: { id: keyof Fehler }) => <span id={`f-${id}`} className="fehler" aria-live="polite">{fehler[id] ?? ""}</span>;
  return (
    <form ref={form} className="werkzeug felder" onSubmit={senden} noValidate>
      <div className="feld">
        <label htmlFor="a-thema">Worum geht es?</label>
        <select id="a-thema" name="thema" defaultValue={themaStart}>
          {THEMEN.map((t) => <option key={t.id} value={t.id}>{t.text}</option>)}
        </select>
      </div>
      <div className="felder paar">
        <div className="feld">
          <label htmlFor="a-name">Name</label>
          <input id="a-name" name="name" autoComplete="name" aria-invalid={!!fehler.name} aria-describedby="f-name" />
          {F({ id: "name" })}
        </div>
        <div className="feld">
          <label htmlFor="a-email">E-Mail</label>
          <input id="a-email" name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} aria-invalid={!!fehler.email} aria-describedby="f-email" />
          {F({ id: "email" })}
        </div>
        <div className="feld">
          <label htmlFor="a-tel">Telefon <span className="hinweis">(freiwillig)</span></label>
          <input id="a-tel" name="tel" type="tel" autoComplete="tel" inputMode="tel" />
        </div>
        <div className="feld">
          <label htmlFor="a-auto">Dein E-Auto <span className="hinweis">(freiwillig)</span></label>
          <input id="a-auto" name="auto" autoComplete="off" defaultValue={(q.get("auto") ?? "").slice(0, 80)} placeholder="Zum Beispiel Škoda Elroq 85…" />
        </div>
      </div>
      <div className="feld">
        <label htmlFor="a-nachricht">Deine Nachricht</label>
        <textarea id="a-nachricht" name="nachricht" defaultValue={notiz} aria-invalid={!!fehler.nachricht} aria-describedby="f-nachricht" />
        {F({ id: "nachricht" })}
      </div>
      <div hidden><label>Firma<input name="firma" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="feld">
        <label style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "0.75rem", fontWeight: 400, alignItems: "start" }}>
          <input type="checkbox" name="zustimmung" aria-invalid={!!fehler.zustimmung} aria-describedby="f-zustimmung" />
          <span>CarWo darf meine Angaben nutzen, um die Anfrage zu beantworten. Mehr dazu im <Link href="/datenschutz">Datenschutz</Link>.</span>
        </label>
        {F({ id: "zustimmung" })}
      </div>
      <button className="knopf" type="submit" aria-busy={status === "sendet"}>{status === "sendet" ? "Wird gesendet…" : "Anfrage senden"}</button>
      <div aria-live="assertive">
        {status === "gescheitert" && (
          <p className="achtung">Der Versand über die Website hat nicht geklappt. <a href={mail}>Schick deine Anfrage per E-Mail</a>, sie ist schon ausgefüllt. Oder ruf an: <a href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a></p>
        )}
      </div>
    </form>
  );
}
