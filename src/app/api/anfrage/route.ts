import { NextResponse } from "next/server";
import { pruefe, THEMEN, type Anfrage } from "@/lib/anfrage";
import { FIRMA } from "@/lib/site";

export const runtime = "nodejs";

const kurz = (x: unknown, max: number) => String(x ?? "").replace(/\u0000/g, "").slice(0, max);

export async function POST(req: Request) {
  let roh: Record<string, unknown>;
  try {
    roh = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const a: Anfrage = {
    thema: kurz(roh.thema, 40), name: kurz(roh.name, 120).replace(/[\r\n]+/g, " "), email: kurz(roh.email, 200).trim(),
    telefon: kurz(roh.telefon, 60), auto: kurz(roh.auto, 120), nachricht: kurz(roh.nachricht, 5000),
    zustimmung: roh.zustimmung === true, firma: kurz(roh.firma, 100),
  };
  if (a.firma) return NextResponse.json({ ok: true });
  if (Object.keys(pruefe(a)).length) return NextResponse.json({ ok: false }, { status: 400 });

  const key = process.env.RESEND_API_KEY, von = process.env.ANFRAGE_VON;
  if (!key || !von) return NextResponse.json({ ok: false, grund: "versand-nicht-eingerichtet" }, { status: 503 });

  const thema = THEMEN.find((t) => t.id === a.thema)?.text ?? "Anfrage";
  const text = [`Thema: ${thema}`, `Name: ${a.name}`, `E-Mail: ${a.email}`, `Telefon: ${a.telefon || "keine Angabe"}`, `E-Auto: ${a.auto || "keine Angabe"}`, "", a.nachricht].join("\n");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: von, to: [process.env.ANFRAGE_AN ?? FIRMA.mail], reply_to: a.email, subject: `AeroCaravan: ${thema} (${a.name})`, text }),
  }).catch(() => null);
  if (!r?.ok) {
    console.error("Anfrage nicht versendet", r?.status);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
