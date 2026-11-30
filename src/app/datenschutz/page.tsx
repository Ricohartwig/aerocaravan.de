import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { SITE_CONFIG } from '@/config/seo';

export const metadata: Metadata = {
  title: 'Datenschutz',
  alternates: { canonical: '/datenschutz' },
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <>
      <PageHero kicker="Rechtliches" title="Datenschutzerklärung" crumbs={[{ name: 'Datenschutz', path: '/datenschutz' }]} />
      <section className="bg-paper py-14 sm:py-20">
        <div className="prose-carwo mx-auto px-5 sm:px-8">
          <h2>Verantwortlicher</h2>
          <p>
            {SITE_CONFIG.legalName}, {SITE_CONFIG.address.street}, {SITE_CONFIG.address.zip} {SITE_CONFIG.address.city},{' '}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
          </p>
          <h2>Hosting</h2>
          <p>
            Diese Website wird bei Vercel Inc. gehostet und über ein Rechenzentrum in Frankfurt am Main ausgeliefert. Beim
            Aufruf werden technisch notwendige Daten (IP-Adresse, Zeitpunkt, aufgerufene Seite, Browsertyp) in Server-Logs
            verarbeitet, um die Website sicher bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
          <h2>Anfrageformular</h2>
          <p>
            Wenn Sie uns über das Anfrageformular kontaktieren, verarbeiten wir Name, E-Mail-Adresse, optional Telefonnummer,
            Zugfahrzeug und Ihre Nachricht ausschließlich zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Die
            Angaben werden per E-Mail an unser Verkaufsteam übermittelt und gelöscht, sobald sie für die Bearbeitung nicht
            mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.
          </p>
          <h2>Rechner und Cookies</h2>
          <p>
            Alle Rechner laufen vollständig in Ihrem Browser; Eingaben werden nicht an uns übertragen. Diese Website setzt
            keine Tracking- oder Marketing-Cookies.
          </p>
          <h2>Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit
            und Widerspruch sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde, in Sachsen bei der Sächsischen
            Datenschutz- und Transparenzbeauftragten.
          </p>
        </div>
      </section>
    </>
  );
}
