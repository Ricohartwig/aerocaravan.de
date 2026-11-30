'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { CheckCircle2, Loader2, Send, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/seo';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function InquiryModal({
  vehicleSlug,
  vehicleName,
  autarkiePackageId,
  autarkiePackageName,
  triggerLabel = 'Angebot anfragen',
  triggerClassName,
}: {
  vehicleSlug?: string;
  vehicleName?: string;
  autarkiePackageId?: string;
  autarkiePackageName?: string;
  triggerLabel?: string;
  triggerClassName?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const startedAt = useRef(0);
  const [status, setStatus] = useState<Status>('idle');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState('');
  const titleId = useId();

  const open = () => {
    startedAt.current = Date.now();
    setStatus('idle');
    setFieldErrors({});
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener('click', onClick);
    return () => d.removeEventListener('click', onClick);
  }, []);

  const subject = `Anfrage ${vehicleName ?? 'Aerodynamik-Caravan'}${autarkiePackageName ? ` + ${autarkiePackageName}` : ''}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus('sending');
    setFieldErrors({});
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'),
          email: fd.get('email'),
          phone: fd.get('phone'),
          evModel: fd.get('evModel'),
          message: fd.get('message'),
          consent: fd.get('consent') === 'on',
          website: fd.get('website'),
          vehicleSlug,
          autarkiePackageId,
          startedAt: startedAt.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus('success');
        return;
      }
      if (data.fields) setFieldErrors(data.fields);
      setErrorMsg(
        data.error === 'validation'
          ? 'Bitte prüfen Sie die markierten Felder.'
          : 'Die Anfrage konnte gerade nicht übermittelt werden. Bitte schreiben Sie uns direkt per E-Mail oder rufen Sie an.'
      );
      setStatus('error');
    } catch {
      setErrorMsg('Keine Verbindung. Bitte schreiben Sie uns direkt per E-Mail oder rufen Sie an.');
      setStatus('error');
    }
  }

  const input =
    'mt-1.5 w-full rounded-xl border border-mist bg-paper px-4 py-3 text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-air/40';

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={
          triggerClassName ??
          'inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3.5 font-semibold text-ink transition hover:bg-ink hover:text-paper'
        }
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {triggerLabel}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(640px,calc(100%-1.5rem))] rounded-3xl bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
      >
        <div className="max-h-[90svh] overflow-y-auto p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-volt-deep">Unverbindliche Anfrage</p>
              <h2 id={titleId} className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {vehicleName ?? 'Beratung anfragen'}
              </h2>
              {autarkiePackageName && <p className="mt-1 text-sm text-steel">mit {autarkiePackageName}</p>}
            </div>
            <button type="button" onClick={close} className="rounded-full p-2 hover:bg-fog" aria-label="Dialog schließen">
              <X className="h-5 w-5" />
            </button>
          </div>

          {status === 'success' ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-volt-deep" aria-hidden="true" />
              <p className="font-display mt-4 text-2xl font-bold">Danke – Ihre Anfrage ist bei uns.</p>
              <p className="mt-2 text-steel">Wir melden uns in der Regel innerhalb eines Werktags aus Dresden.</p>
              <button type="button" onClick={close} className="mt-8 rounded-full bg-ink px-6 py-3 font-semibold text-paper">
                Schließen
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium sm:col-span-1">
                Name*
                <input name="name" required autoComplete="name" className={input} aria-invalid={!!fieldErrors.name} />
                {fieldErrors.name && <span className="mt-1 block text-xs text-signal">{fieldErrors.name}</span>}
              </label>
              <label className="text-sm font-medium">
                E-Mail*
                <input name="email" type="email" required autoComplete="email" className={input} aria-invalid={!!fieldErrors.email} />
                {fieldErrors.email && <span className="mt-1 block text-xs text-signal">{fieldErrors.email}</span>}
              </label>
              <label className="text-sm font-medium">
                Telefon
                <input name="phone" type="tel" autoComplete="tel" className={input} />
              </label>
              <label className="text-sm font-medium">
                Ihr Zugfahrzeug
                <input name="evModel" placeholder="z. B. Kia EV6 84 kWh" className={input} />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Nachricht
                <textarea
                  name="message"
                  rows={4}
                  className={input}
                  defaultValue={`Ich interessiere mich für ${vehicleName ?? 'einen Aerodynamik-Caravan'}${autarkiePackageName ? ` mit ${autarkiePackageName}` : ''}.`}
                />
              </label>
              <label className="hidden" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <label className="flex items-start gap-3 text-sm text-steel sm:col-span-2">
                <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 accent-ink" />
                <span>
                  Ich bin einverstanden, dass CarWo meine Angaben zur Bearbeitung der Anfrage verwendet. Details in der{' '}
                  <Link href="/datenschutz" className="underline" target="_blank">
                    Datenschutzerklärung
                  </Link>
                  .*
                  {fieldErrors.consent && <span className="mt-1 block text-xs text-signal">{fieldErrors.consent}</span>}
                </span>
              </label>
              {status === 'error' && (
                <p role="alert" className="rounded-xl bg-signal/10 p-4 text-sm text-ink sm:col-span-2">
                  {errorMsg}{' '}
                  <a className="font-semibold underline" href={`mailto:${SITE_CONFIG.salesEmail}?subject=${encodeURIComponent(subject)}`}>
                    {SITE_CONFIG.salesEmail}
                  </a>{' '}
                  · {SITE_CONFIG.phoneDisplay}
                </p>
              )}
              <div className="flex items-center justify-between gap-4 sm:col-span-2">
                <p className="text-xs text-slate">* Pflichtfelder</p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-paper transition hover:bg-steel disabled:opacity-60"
                >
                  {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                  Anfrage senden
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
