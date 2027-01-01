import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Daumenleiste } from "@/components/Daumenleiste";
import { Messung } from "@/components/Messung";
import { Kopf } from "@/components/Kopf";
import { Fuss, JsonLd } from "@/components/Teile";
import { FIRMA, INDEXIERBAR, MESSUNG, PRUEFCODE, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const text = localFont({ src: "../schriften/text.woff2", variable: "--schrift-text-basis", weight: "1 1000", display: "swap", preload: true });
const schild = localFont({ src: "../schriften/schild.woff2", variable: "--schrift-schild-basis", weight: "1 1000", display: "swap", preload: true, adjustFontFallback: false, fallback: ["Arial Narrow", "sans-serif"] });

const textExt = localFont({ src: "../schriften/text-ext.woff2", variable: "--schrift-text-ext", weight: "1 1000", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0100-02BA,U+1E00-1E9F" }] });
const schildExt = localFont({ src: "../schriften/schild-ext.woff2", variable: "--schrift-schild-ext", weight: "1 1000", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0100-02BA,U+1E00-1E9F" }] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Wohnwagen für E-Autos, nur 1,98 m hoch | AeroCaravan", template: "%s | AeroCaravan" },
  description: "Flache Wohnwagen für Elektroautos, V2L-Umbau und ehrliche Reichweitenrechnung. Beratung und Werkstatt von CarWo in Dresden.",
  applicationName: SITE_NAME,
  robots: INDEXIERBAR ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } } : { index: false, follow: false },
  formatDetection: { telephone: false },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icon-96.png", sizes: "96x96", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/icon-180.png" },
  alternates: { types: { "application/rss+xml": [{ url: "/ratgeber/feed.xml", title: "AeroCaravan Ratgeber" }] } },
  verification: { google: PRUEFCODE.google, other: PRUEFCODE.bing ? { "msvalidate.01": PRUEFCODE.bing } : undefined },
};
export const viewport: Viewport = { themeColor: "#f1f5f8", width: "device-width", initialScale: 1 };

const firma = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoDealer",
      "@id": `${SITE_URL}/#carwo`,
      name: FIRMA.name,
      legalName: `${FIRMA.inhaber} ${FIRMA.zusatz}`,
      url: SITE_URL,
      telephone: FIRMA.telLink,
      email: FIRMA.mail,
      vatID: FIRMA.ustId,
      image: `${SITE_URL}/vorschau/e-auto-mit-flachem-wohnwagen-16x9.jpg`,
      logo: `${SITE_URL}/icon-512.png`,
      hasMap: "https://www.google.com/maps/search/?api=1&query=Am%20Galgenberg%2046%2C%2001257%20Dresden",
      knowsAbout: ["Wohnwagen für Elektroautos", "Vehicle-to-Load (V2L)", "Hubdach-Wohnwagen", "Gasfreier Wohnwagen-Umbau", "Lithium-Batterien im Wohnwagen", "Motorradtransport im Wohnwagen"],
      address: { "@type": "PostalAddress", streetAddress: FIRMA.strasse, postalCode: FIRMA.plz, addressLocality: FIRMA.ort, addressRegion: "Sachsen", addressCountry: "DE" },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
      ],
      areaServed: { "@type": "Country", name: "Deutschland" },
      sameAs: ["https://www.carwo.de", "https://www.beauer-deutschland.de"],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, alternateName: "AeroCaravan von CarWo Dresden", inLanguage: "de-DE", publisher: { "@id": `${SITE_URL}/#carwo` } },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${text.variable} ${schild.variable} ${textExt.variable} ${schildExt.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="sprung" href="#inhalt">Zum Inhalt springen</a>
        <Kopf />
        <main id="inhalt">{children}</main>
        <Fuss />
        <Daumenleiste />
        <JsonLd daten={firma} />
        {MESSUNG && <Messung />}
      </body>
    </html>
  );
}
