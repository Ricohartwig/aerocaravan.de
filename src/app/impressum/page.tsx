import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { SITE_CONFIG } from '@/config/seo';

export const metadata: Metadata = {
  title: 'Impressum',
  alternates: { canonical: '/impressum' },
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <>
      <PageHero kicker="Rechtliches" title="Impressum" crumbs={[{ name: 'Impressum', path: '/impressum' }]} />
      <section className="bg-paper py-14 sm:py-20">
        <div className="prose-carwo mx-auto px-5 sm:px-8">
          <h2>Angaben gemäß § 5 DDG</h2>
          <p>
            {SITE_CONFIG.legalName}
            <br />
            {SITE_CONFIG.address.street}
            <br />
            {SITE_CONFIG.address.zip} {SITE_CONFIG.address.city}
          </p>
          <h2>Kontakt</h2>
          <p>
            Telefon: <a href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}>{SITE_CONFIG.phoneDisplay}</a>
            <br />
            E-Mail: <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            <br />
            Verkauf: <a href={`mailto:${SITE_CONFIG.salesEmail}`}>{SITE_CONFIG.salesEmail}</a>
          </p>
          <h2>Umsatzsteuer-ID</h2>
          <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {SITE_CONFIG.vatId}</p>
          <h2>Haftung für Inhalte</h2>
          <p>
            Technische Daten, Preise und Rechenergebnisse auf dieser Website wurden sorgfältig zusammengestellt, sind aber
            unverbindlich. Maßgeblich sind die Angaben der Hersteller und die Zulassungsdokumente Ihres Fahrzeugs.
          </p>
        </div>
      </section>
    </>
  );
}
