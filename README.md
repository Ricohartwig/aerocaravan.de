# aerocaravan.de – CarWo E-Caravan

Verkaufs- und Wissensplattform für aerodynamische Wohnwagen (Mini Freestyle, Beauer X4) hinter Elektroautos.
Live-Domain: https://e-caravan.carwo.de

Next.js (App Router, SSG) · TypeScript · Tailwind CSS v4 · lucide-react · Vercel `fra1`

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Produktionsbuild, alle Seiten statisch außer /api/inquiry
npm run lint
```

## Struktur

| Pfad | Inhalt |
| --- | --- |
| `src/config/vehicles.ts` | Wohnwagen-Modelle (Maße, Gewichte, Pakete, FAQ) |
| `src/config/autarkie-packages.ts` | CarWo-Autarkie-/V2L-Pakete |
| `src/config/ev-profiles.ts` | Zugfahrzeug-Datenbank inkl. E-Autos ≥ 1.800 kg, V2L/V2H/V2G-Status |
| `src/config/seo.ts`, `content.ts` | Firmendaten, Ratgeber-Metadaten, Navigation |
| `src/lib/physics.ts` | Gespann-Verbrauchsmodell (Luft- + Rollwiderstand) |
| `src/lib/schema.ts` | JSON-LD (AutoDealer, Product, FAQPage, TechArticle, BreadcrumbList) |
| `src/components/calculators/` | Reichweiten-, Autarkie-/V2L-Rechner, Wohnwagen-Finder |
| `src/components/diagrams/` | SVG-Diagramme der Ratgeber |
| `public/images/vehicles/` | Bilder (aktuell Platzhalter: Hero 1600×900, Fahr-/Wohnzustand 1200×800) |

Echte Fotos einfach unter gleichem Dateinamen und gleichen Maßen ersetzen. Platzhalter neu erzeugen:
`node scripts/generate-placeholders.mjs`.

## Anfrageformular (E-Mail-Versand)

`POST /api/inquiry` versendet Anfragen über die [Resend](https://resend.com)-API an `verkauf@carwo.de`.
Benötigte Umgebungsvariablen in Vercel (siehe `.env.example`):

- `RESEND_API_KEY` – ohne Schlüssel antwortet die Route in Produktion mit 503, das Formular zeigt dann E-Mail/Telefon als Ausweg.
- `INQUIRY_FROM_EMAIL` – optional, Absender (Domain muss in Resend verifiziert sein).
- `INQUIRY_TO_EMAIL` – optional, Empfänger-Override.
