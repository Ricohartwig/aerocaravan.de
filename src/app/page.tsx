import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BatteryCharging, Gauge, MapPin, Wind } from 'lucide-react';
import { HeroGespann } from '@/components/home/HeroGespann';
import { AeroComparisonDiagram } from '@/components/diagrams/AeroComparisonDiagram';
import { VEHICLE_LIST, VEHICLES } from '@/config/vehicles';
import { EV_PROFILES_BY_ID, EV_TOWING_1800_PLUS, DEFAULT_EV_ID } from '@/config/ev-profiles';
import { RATGEBER, RECHNER } from '@/config/content';
import { SITE_CONFIG } from '@/config/seo';
import { calculateEvCaravanRange } from '@/lib/physics';
import { fmt0, fmt1, fmt2, fmtKg, priceLabel } from '@/lib/format';

export default function HomePage() {
  const ev = EV_PROFILES_BY_ID[DEFAULT_EV_ID];
  const demo = calculateEvCaravanRange({
    batteryNetKwh: ev.batteryNetKwh,
    soloKwhAt90: ev.soloKwhAt90,
    speedKmh: 100,
    vehicle: VEHICLES['mini-freestyle-300'],
  });

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 55% at 78% 28%, rgba(92,225,230,0.28) 0%, transparent 70%), radial-gradient(40% 40% at 10% 90%, rgba(212,255,58,0.10) 0%, transparent 70%), linear-gradient(180deg, #0b1215 0%, #142026 100%)',
          }}
        />
        <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-28">
          <div>
            <p className="rise text-xs font-semibold uppercase tracking-[0.24em] text-volt" style={{ animationDelay: '0.05s' }}>
              CarWo Dresden · Aerodynamik-Caravans
            </p>
            <h1
              className="rise font-display mt-5 text-[2.75rem] font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-[5.25rem]"
              style={{ animationDelay: '0.15s' }}
            >
              Der Wohnwagen, den Ihr <span className="text-volt">E-Auto</span> kaum spürt.
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-paper/75" style={{ animationDelay: '0.3s' }}>
              Hubdach- und Teleskop-Caravans mit unter 2 m Fahrhöhe und 2,03 m Breite fahren im Windschatten Ihres
              Elektroautos – plus LiFePO4-Autarkie und V2L-Integration aus unserer Dresdner Werkstatt.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '0.45s' }}>
              <Link
                href="/rechner/reichweite"
                className="inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3.5 font-semibold text-ink transition hover:bg-paper"
              >
                Reichweite berechnen <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/wohnwagen"
                className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3.5 font-semibold text-paper transition hover:border-paper"
              >
                Modelle ansehen
              </Link>
            </div>
            <dl className="rise mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-paper/15 pt-6" style={{ animationDelay: '0.6s' }}>
              <div>
                <dt className="text-xs text-paper/55">Fahrhöhe</dt>
                <dd className="font-display mt-1 text-2xl font-bold sm:text-3xl">&lt; 2,00 m</dd>
              </div>
              <div>
                <dt className="text-xs text-paper/55">Leergewicht ab</dt>
                <dd className="font-display mt-1 text-2xl font-bold sm:text-3xl">566 kg</dd>
              </div>
              <div>
                <dt className="text-xs text-paper/55">Ersparnis bei 100 km/h*</dt>
                <dd className="font-display mt-1 text-2xl font-bold text-volt sm:text-3xl">−{fmt0(demo.savedKwhPer100km)} kWh</dd>
              </div>
            </dl>
          </div>
          <div className="rise relative lg:-mr-10" style={{ animationDelay: '0.25s' }}>
            <HeroGespann />
            <p className="mt-4 text-xs text-paper/45">
              * {ev.brand} {ev.model} mit Mini Freestyle 300 gegenüber klassischem 2,60-m-Caravan, je 100 km. Modellrechnung,
              siehe Reichweitenrechner.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-volt-deep">Physik statt Prospekt</p>
            <h2 className="font-display mt-4 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              Nicht die Länge kostet Reichweite. Die Stirnfläche.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-steel">
              Ab 80 km/h frisst der Luftwiderstand den Großteil der Energie. Ein klassischer Wohnwagen ragt 95 cm über
              das Dach eines E-SUVs hinaus und wirkt wie ein Bremsfallschirm. Unsere Modelle bleiben fast vollständig in
              der Silhouette des Zugfahrzeugs.
            </p>
            <ul className="mt-8 space-y-4 text-steel">
              <li className="flex gap-3">
                <Wind className="mt-0.5 h-5 w-5 shrink-0 text-volt-deep" aria-hidden="true" />
                <span>
                  <strong className="text-ink">{fmt1(demo.totalKwhPer100km)} statt {fmt1(demo.standardCaravanKwh)} kWh/100 km</strong>{' '}
                  im Beispielgespann bei 100 km/h.
                </span>
              </li>
              <li className="flex gap-3">
                <Gauge className="mt-0.5 h-5 w-5 shrink-0 text-volt-deep" aria-hidden="true" />
                <span>
                  <strong className="text-ink">{fmt0(demo.stage80to10Km)} km statt {fmt0(demo.standardStage80to10Km)} km</strong> pro
                  Ladeetappe (80 → 10 %).
                </span>
              </li>
              <li className="flex gap-3">
                <BatteryCharging className="mt-0.5 h-5 w-5 shrink-0 text-volt-deep" aria-hidden="true" />
                <span>Weniger Ladestopps, kürzere Ladezeiten – und oft passt das Gespann noch an die Ladesäule.</span>
              </li>
            </ul>
            <Link href="/ratgeber/aerodynamik-langstrecke" className="mt-8 inline-flex items-center gap-2 font-semibold text-ink underline decoration-volt-deep decoration-2 underline-offset-4">
              Die Physik im Detail <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-3xl bg-fog p-5 sm:p-8">
            <AeroComparisonDiagram />
          </div>
        </div>
      </section>

      <section className="bg-fog py-20 sm:py-28" aria-labelledby="modelle">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-volt-deep">Vier Modelle, ein Prinzip</p>
              <h2 id="modelle" className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Unsere Aerodynamik-Caravans
              </h2>
            </div>
            <Link href="/wohnwagen" className="inline-flex items-center gap-2 font-semibold">
              Alle Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-12 divide-y divide-mist border-y border-mist">
            {VEHICLE_LIST.map((v) => (
              <li key={v.slug}>
                <Link href={`/wohnwagen/${v.slug}`} className="group grid items-center gap-6 py-7 md:grid-cols-[260px_1fr_auto]">
                  <Image
                    src={v.drivingStateImage}
                    alt={`${v.name} im Fahrzustand`}
                    width={1200}
                    height={800}
                    sizes="(min-width: 768px) 260px, 100vw"
                    className="aspect-[3/2] w-full rounded-xl object-cover md:w-[260px]"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
                      {v.brand} · {v.mechanism === 'hubdach' ? 'Hubdach' : 'Teleskop'}
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl font-bold tracking-tight transition-colors group-hover:text-volt-deep sm:text-3xl">
                      {v.name}
                    </h3>
                    <p className="mt-2 max-w-2xl text-steel">{v.tagline}</p>
                    <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm">
                      <div className="flex gap-2">
                        <dt className="text-slate">Höhe</dt>
                        <dd>{fmt2(v.dimensions.heightDrivingM)} m</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="text-slate">zGG</dt>
                        <dd>{fmtKg(v.weights.maxWeightKg)}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="text-slate">Schlafplätze</dt>
                        <dd>{v.sleeps}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="flex items-center gap-4 md:flex-col md:items-end">
                    <p className="font-display text-2xl font-bold">
                      <span className="text-sm font-normal text-slate">ab </span>
                      {priceLabel({ priceEur: v.basePriceEur, isPriceVisible: v.isPriceVisible }, v.priceLabelFallback)}
                    </p>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper transition group-hover:bg-volt group-hover:text-ink">
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grain bg-asphalt py-20 text-paper sm:py-28" aria-labelledby="rechner">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-volt">Rechnen statt raten</p>
            <h2 id="rechner" className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Drei Werkzeuge für Ihre Planung
            </h2>
            <p className="mt-5 text-paper/70">
              Physikalisch hergeleitet, transparent dokumentiert und mit realen Fahrzeugdaten hinterlegt – ohne Anmeldung.
            </p>
          </div>
          <ol className="divide-y divide-paper/10 border-y border-paper/10">
            {RECHNER.map((r, i) => (
              <li key={r.href}>
                <Link href={r.href} className="group flex items-start gap-6 py-7">
                  <span className="font-mono text-sm text-volt">0{i + 1}</span>
                  <span className="flex-1">
                    <span className="font-display block text-2xl font-bold transition-colors group-hover:text-volt sm:text-3xl">
                      {r.title}
                    </span>
                    <span className="mt-1.5 block text-paper/65">{r.description}</span>
                  </span>
                  <ArrowRight className="mt-2 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-volt-deep">Marktübersicht Ende 2026</p>
            <h2 className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Ihr E-Auto zieht 1.800 kg oder mehr?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-steel">
              Vom Kia EV6 bis zum Maxus eTerron 9 mit 3.500 kg: {EV_TOWING_1800_PLUS.length} Baureihen in unserer
              Datenbank, filterbar nach Anhängelast, Akku und bidirektionalem Laden (V2L, V2H, V2G).
            </p>
            <Link
              href="/ratgeber/e-autos-anhaengelasten"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-paper transition hover:bg-steel"
            >
              Zur Anhängelast-Tabelle <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">Ratgeber</p>
            <ul className="mt-4 divide-y divide-mist border-y border-mist">
              {RATGEBER.map((r) => (
                <li key={r.slug}>
                  <Link href={`/ratgeber/${r.slug}`} className="group flex items-baseline justify-between gap-6 py-5">
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-volt-deep">{r.kicker}</span>
                      <span className="font-display mt-1 block text-xl font-bold tracking-tight group-hover:underline group-hover:decoration-volt-deep group-hover:decoration-2 group-hover:underline-offset-4">
                        {r.shortTitle}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-slate">{r.readingMinutes} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-volt py-16 text-ink sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Probesitzen, Probeziehen, Probeladen – in Dresden.
            </h2>
            <p className="mt-3 flex items-start gap-2 text-ink/75">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              {SITE_CONFIG.legalName}, {SITE_CONFIG.address.street}, {SITE_CONFIG.address.zip} {SITE_CONFIG.address.city}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`} className="rounded-full bg-ink px-6 py-3.5 font-semibold text-paper">
              {SITE_CONFIG.phoneDisplay}
            </a>
            <a href={`mailto:${SITE_CONFIG.salesEmail}`} className="rounded-full border-2 border-ink px-6 py-3 font-semibold">
              {SITE_CONFIG.salesEmail}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
