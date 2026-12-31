import { Brot } from "@/components/Teile";
import { FIRMA, meta } from "@/lib/site";

export const metadata = { ...meta({ title: "Impressum", description: "Impressum von AeroCaravan, einem Angebot von CarWo Dresden.", path: "/impressum" }), robots: { index: false, follow: true } };

export default function Seite() {
  return (
    <>
      <Brot pfad={[{ name: "Impressum", href: "/impressum" }]} />
      <section className="innen" style={{ paddingBottom: "var(--s6)" }}>
        <div className="artikel">
          <h1>Impressum</h1>
          <h2>Anbieter</h2>
          <p>{FIRMA.inhaber}<br />{FIRMA.zusatz}<br />{FIRMA.strasse}<br />{FIRMA.plz} {FIRMA.ort}</p>
          <h2>Kontakt</h2>
          <p>Telefon: <a href={`tel:${FIRMA.telLink}`}>{FIRMA.tel}</a><br />E-Mail: <a href={`mailto:${FIRMA.mail}`}>{FIRMA.mail}</a></p>
          <h2>Umsatzsteuer-ID</h2>
          <p>{FIRMA.ustId}</p>
          <h2>Redaktionell verantwortlich</h2>
          <p>{FIRMA.inhaber}, Anschrift wie oben</p>
          <h2>Verbraucherstreitbeilegung</h2>
          <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
          <h2>Marken und Bilder</h2>
          <p>Mini Freestyle, Silver, Sterckeman, Trigano und Beauer sind Marken ihrer Hersteller. Die Namen der E-Autos gehören ihren Herstellern und dienen nur der Zuordnung. 3D-Ansichten: CarWo. Fotos des Beauer X4: Beauer.</p>
        </div>
      </section>
    </>
  );
}
