'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Info, RotateCcw } from 'lucide-react';
import { VEHICLE_LIST, type VehicleModel } from '@/config/vehicles';
import { AUTARKIE_PACKAGES, type AutarkiePackage } from '@/config/autarkie-packages';
import { fmtKg, fmtM } from '@/lib/format';

type License = 'B' | 'B96' | 'BE';
type Autarky = 'landstrom' | 'wochenende' | 'ganzjahr';
type Priority = 'leicht' | 'raum';

interface Answers {
  towingKg?: number;
  persons?: number;
  license?: License;
  autarky?: Autarky;
  priority?: Priority;
}

/** Typisches zGG eines E-Autos ab Mittelklasse – bestimmt, ob Klasse B (Gespann ≤ 3.500 kg) reicht */
const TYPICAL_EV_GVW_KG = 2600;

const QUESTIONS: {
  key: keyof Answers;
  title: string;
  hint: string;
  options: { value: string | number; label: string; sub?: string }[];
}[] = [
  {
    key: 'towingKg',
    title: 'Wie hoch ist die gebremste Anhängelast Ihres E-Autos?',
    hint: 'Steht in Feld O.1 der Zulassungsbescheinigung Teil I.',
    options: [
      { value: 750, label: '750 – 999 kg', sub: 'z. B. kompakte E-Autos' },
      { value: 1000, label: '1.000 – 1.199 kg', sub: 'z. B. Model 3, ID.4 Heckantrieb' },
      { value: 1200, label: '1.200 – 1.499 kg' },
      { value: 1500, label: '1.500 – 1.799 kg', sub: 'z. B. Model Y, IONIQ 5' },
      { value: 1800, label: 'ab 1.800 kg', sub: 'z. B. EV6, Enyaq MY27, EV9, iX3' },
    ],
  },
  {
    key: 'persons',
    title: 'Wie viele Personen schlafen im Wohnwagen?',
    hint: 'Feste Schlafplätze, ohne Vorzelt.',
    options: [
      { value: 2, label: '2 Personen' },
      { value: 3, label: '3 Personen' },
      { value: 4, label: '4 Personen / Familie' },
    ],
  },
  {
    key: 'license',
    title: 'Welchen Führerschein haben Sie?',
    hint: 'Mit Klasse B darf das Gespann max. 3.500 kg zGG haben – oder der Anhänger max. 750 kg.',
    options: [
      { value: 'B', label: 'Klasse B' },
      { value: 'B96', label: 'B96', sub: 'Gespann bis 4.250 kg' },
      { value: 'BE', label: 'BE / alte Klasse 3' },
    ],
  },
  {
    key: 'autarky',
    title: 'Wie autark möchten Sie stehen?',
    hint: 'Wir dimensionieren LiFePO4-Speicher, V2L-Lader und Fahrt-Booster danach.',
    options: [
      { value: 'landstrom', label: 'Meist Campingplatz mit Landstrom', sub: 'kurze Phasen ohne Strom' },
      { value: 'wochenende', label: 'Wochenenden frei stehen', sub: '2–3 Tage, Nachladen per V2L' },
      { value: 'ganzjahr', label: 'Ganzjährig, am liebsten ohne Gas', sub: 'Induktion statt Gasflasche' },
    ],
  },
  {
    key: 'priority',
    title: 'Was ist Ihnen wichtiger?',
    hint: 'Hilft bei der Entscheidung zwischen ähnlich passenden Modellen.',
    options: [
      { value: 'leicht', label: 'Leicht & kompakt', sub: 'Garage, Reichweite, Rangieren' },
      { value: 'raum', label: 'Wohnraum & Komfort', sub: 'Bad, feste Betten, Platz' },
    ],
  },
];

const PACKAGE_FOR: Record<Autarky, string> = {
  landstrom: 'autarkie-basis-100',
  wochenende: 'autarkie-pro-200',
  ganzjahr: 'autarkie-gasfrei-300',
};

interface Recommendation {
  vehicle: VehicleModel;
  pkg: AutarkiePackage;
  reasons: string[];
  warnings: string[];
  alternative?: VehicleModel;
}

function recommend(a: Required<Answers>): Recommendation {
  const warnings: string[] = [];
  const maxForLicense = a.license === 'B' ? Math.max(750, 3500 - TYPICAL_EV_GVW_KG) : Infinity;
  const fitsTow = (v: VehicleModel) => v.weights.maxWeightKg <= a.towingKg;
  const fitsLicense = (v: VehicleModel) => v.weights.maxWeightKg <= maxForLicense;

  let pool = VEHICLE_LIST.filter((v) => fitsTow(v) && v.sleeps >= a.persons && fitsLicense(v));
  if (!pool.length) {
    pool = VEHICLE_LIST.filter((v) => fitsTow(v) && fitsLicense(v));
    if (pool.length) warnings.push(`Für ${a.persons} Schlafplätze reicht Ihre Anhängelast bzw. Fahrerlaubnis nicht – wir zeigen das größte passende Modell.`);
  }
  if (!pool.length) {
    pool = VEHICLE_LIST.filter((v) => v.sleeps >= a.persons);
    if (!pool.length) pool = [...VEHICLE_LIST];
    warnings.push('Kein Modell passt vollständig zu Anhängelast und Führerschein. Sprechen Sie uns an – oft hilft B96 oder ein Zugfahrzeug-Wechsel.');
  }

  const sorted = [...pool].sort((x, y) =>
    a.priority === 'leicht'
      ? x.weights.curbWeightKg - y.weights.curbWeightKg
      : y.sleeps - x.sleeps || y.dimensions.bodyLengthLivingM - x.dimensions.bodyLengthLivingM
  );
  const vehicle = sorted[0];
  const pkg = AUTARKIE_PACKAGES.find((p) => p.id === PACKAGE_FOR[a.autarky])!;

  const reasons = [
    `${fmtKg(vehicle.weights.maxWeightKg)} zGG – passt zu Ihrer Anhängelast ab ${fmtKg(a.towingKg)}.`,
    `Nur ${fmtM(vehicle.dimensions.heightDrivingM)} hoch und ${fmtM(vehicle.dimensions.widthDrivingM)} breit – fährt im Windschatten Ihres E-Autos.`,
    `${vehicle.sleeps} Schlafplätze: ${vehicle.bedDimensions}.`,
    `${pkg.name}: ${pkg.usableWh.toLocaleString('de-DE')} Wh nutzbar, V2L-Nachladen mit ${pkg.v2lChargeCurrentA} A.`,
  ];

  if (a.license === 'B' && vehicle.weights.maxWeightKg > 750) {
    warnings.push('Mit Klasse B prüfen Sie bitte, ob zGG Auto + zGG Wohnwagen 3.500 kg nicht überschreitet – sonst ist B96 nötig.');
  }
  if (pkg.addedWeightKg > vehicle.weights.payloadKg - 50) {
    warnings.push(
      vehicle.weights.optionalMaxWeightKg
        ? `Das Paket wiegt ${fmtKg(pkg.addedWeightKg)}. Wir empfehlen die Auflastung auf ${fmtKg(vehicle.weights.optionalMaxWeightKg)} zGG – sofern Anhängelast und Führerschein es erlauben.`
        : `Das Paket wiegt ${fmtKg(pkg.addedWeightKg)} – planen Sie die Zuladung (${fmtKg(vehicle.weights.payloadKg)}) sorgfältig.`
    );
  }

  return { vehicle, pkg, reasons, warnings, alternative: sorted[1] };
}

export function CaravanFinderQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const done = step >= QUESTIONS.length;
  const q = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];

  const choose = (value: string | number) => {
    setAnswers((prev) => ({ ...prev, [q.key]: value }));
    setStep((s) => s + 1);
  };
  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  if (done) {
    const rec = recommend(answers as Required<Answers>);
    const { vehicle, pkg } = rec;
    return (
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]" aria-live="polite">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-volt-deep">Unsere Empfehlung</p>
          <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{vehicle.name}</h2>
          <p className="mt-2 text-lg text-steel">+ {pkg.name}</p>
          <ul className="mt-6 space-y-3">
            {rec.reasons.map((r) => (
              <li key={r} className="flex gap-3 text-steel">
                <Check className="mt-1 h-5 w-5 shrink-0 text-volt-deep" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
          {rec.warnings.map((w) => (
            <p key={w} className="mt-4 flex gap-3 rounded-xl bg-signal/10 p-4 text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
              {w}
            </p>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/wohnwagen/${vehicle.slug}?autarkie=${pkg.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-paper transition hover:bg-steel"
            >
              Konfiguration ansehen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-full border border-mist px-6 py-3.5 font-semibold hover:border-ink">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Neu starten
            </button>
          </div>
          {rec.alternative && (
            <p className="mt-6 text-sm text-slate">
              Alternative:{' '}
              <Link href={`/wohnwagen/${rec.alternative.slug}?autarkie=${pkg.id}`} className="font-semibold text-ink underline decoration-volt-deep decoration-2 underline-offset-4">
                {rec.alternative.name}
              </Link>
            </p>
          )}
        </div>
        <Image
          src={vehicle.heroImage}
          alt={`${vehicle.name} – Außenansicht`}
          width={1600}
          height={900}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[16/9] w-full rounded-2xl object-cover"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-3" aria-hidden="true">
        {QUESTIONS.map((_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? 'bg-ink' : 'bg-mist'}`} />
        ))}
      </div>
      <p className="mt-6 font-mono text-sm text-slate">
        Frage {step + 1} von {QUESTIONS.length}
      </p>
      <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{q.title}</h2>
      <p className="mt-2 text-steel">{q.hint}</p>
      <div role="group" aria-label={q.title} className="mt-8 grid gap-3 sm:grid-cols-2">
        {q.options.map((o) => {
          const selected = answers[q.key] === o.value;
          return (
            <button
              key={String(o.value)}
              type="button"
              onClick={() => choose(o.value)}
              className={`group flex items-center justify-between gap-4 rounded-2xl border-2 px-5 py-4 text-left transition ${
                selected ? 'border-ink bg-ink text-paper' : 'border-mist bg-paper hover:border-ink'
              }`}
            >
              <span>
                <span className="block font-semibold">{o.label}</span>
                {o.sub && <span className={`mt-0.5 block text-sm ${selected ? 'text-paper/70' : 'text-slate'}`}>{o.sub}</span>}
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 opacity-40 transition group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true" />
            </button>
          );
        })}
      </div>
      {step > 0 && (
        <button type="button" onClick={() => setStep((s) => s - 1)} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-steel hover:text-ink">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Zurück
        </button>
      )}
    </div>
  );
}
