import Link from 'next/link';
import { Logo } from './Logo';
import { SITE_CONFIG } from '@/config/seo';
import { VEHICLE_LIST } from '@/config/vehicles';
import { RATGEBER, RECHNER } from '@/config/content';

export function SiteFooter() {
  return (
    <footer className="grain bg-ink text-paper/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Aerodynamische Hubdach- und Teleskop-Caravans für Elektroautos, LiFePO4-Autarkie und V2L-Integration aus
            einer Hand – beraten, verkauft und umgebaut in Dresden.
          </p>
          <address className="mt-6 text-sm not-italic leading-relaxed">
            <strong className="text-paper">{SITE_CONFIG.legalName}</strong>
            <br />
            {SITE_CONFIG.address.street}, {SITE_CONFIG.address.zip} {SITE_CONFIG.address.city}
            <br />
            <a className="hover:text-volt" href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}>
              {SITE_CONFIG.phoneDisplay}
            </a>{' '}
            ·{' '}
            <a className="hover:text-volt" href={`mailto:${SITE_CONFIG.salesEmail}`}>
              {SITE_CONFIG.salesEmail}
            </a>
          </address>
          <ul className="mt-4 space-y-0.5 text-xs text-paper/55">
            {SITE_CONFIG.openingHours.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <FooterCol title="Wohnwagen" links={VEHICLE_LIST.map((v) => ({ href: `/wohnwagen/${v.slug}`, label: v.shortName }))} />
        <FooterCol title="Rechner" links={RECHNER.map((r) => ({ href: r.href, label: r.title }))} />
        <FooterCol title="Ratgeber" links={RATGEBER.map((r) => ({ href: `/ratgeber/${r.slug}`, label: r.shortTitle }))} />
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. Alle Angaben ohne Gewähr, Änderungen und Irrtümer vorbehalten.</p>
          <div className="flex gap-5">
            <Link href="/impressum" className="hover:text-paper">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-paper">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-volt">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-paper">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
