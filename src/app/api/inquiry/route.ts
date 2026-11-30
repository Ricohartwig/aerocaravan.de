import { SITE_CONFIG } from '@/config/seo';
import { VEHICLES, type VehicleSlug } from '@/config/vehicles';
import { AUTARKIE_PACKAGES } from '@/config/autarkie-packages';

interface InquiryPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  evModel?: unknown;
  vehicleSlug?: unknown;
  autarkiePackageId?: unknown;
  consent?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export async function POST(request: Request) {
  let body: InquiryPayload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  // Honeypot und Mindest-Ausfüllzeit gegen Bots: still "erfolgreich" antworten
  const startedAt = typeof body.startedAt === 'number' ? body.startedAt : 0;
  if (str(body.website, 200) || (startedAt && Date.now() - startedAt < 2500)) {
    return Response.json({ ok: true });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const phone = str(body.phone, 60);
  const message = str(body.message, 4000);
  const evModel = str(body.evModel, 160);
  const vehicleSlug = str(body.vehicleSlug, 60) as VehicleSlug;
  const packageId = str(body.autarkiePackageId, 60);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = 'Bitte geben Sie Ihren Namen an.';
  if (!EMAIL_RE.test(email)) errors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse an.';
  if (body.consent !== true) errors.consent = 'Bitte stimmen Sie der Verarbeitung Ihrer Anfrage zu.';
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, error: 'validation', fields: errors }, { status: 422 });
  }

  const vehicle = VEHICLES[vehicleSlug];
  const pkg = AUTARKIE_PACKAGES.find((p) => p.id === packageId);
  const subject = `Anfrage e-caravan.carwo.de: ${vehicle?.name ?? 'Allgemein'}${pkg ? ` + ${pkg.badge}` : ''}`;
  const lines = [
    ['Name', name],
    ['E-Mail', email],
    ['Telefon', phone || '–'],
    ['Wohnwagen', vehicle?.name ?? '–'],
    ['Autarkie-Paket', pkg?.name ?? '–'],
    ['Zugfahrzeug', evModel || '–'],
    ['Nachricht', message || '–'],
  ];
  const text = lines.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<table>${lines
    .map(([k, v]) => `<tr><th align="left" valign="top">${k}</th><td>${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[inquiry] RESEND_API_KEY fehlt – Anfrage konnte nicht zugestellt werden.');
      return Response.json({ ok: false, error: 'mail_not_configured' }, { status: 503 });
    }
    console.info('[inquiry] Entwicklungsmodus, keine Zustellung:\n' + text);
    return Response.json({ ok: true, delivered: false });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL ?? `CarWo E-Caravan <anfrage@e-caravan.carwo.de>`,
      to: [process.env.INQUIRY_TO_EMAIL ?? SITE_CONFIG.salesEmail],
      reply_to: email,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error('[inquiry] Versand fehlgeschlagen', res.status, await res.text());
    return Response.json({ ok: false, error: 'delivery_failed' }, { status: 502 });
  }
  return Response.json({ ok: true, delivered: true });
}
