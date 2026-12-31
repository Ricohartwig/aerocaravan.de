# AeroCaravan

Verkaufsseite für flache Wohnwagen und V2L-Umbauten am E-Auto. Ein Angebot von CarWo Dresden.

## Starten

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # Rechenregeln prüfen
npm run build
```

## Wo steht was

| Inhalt | Datei |
| --- | --- |
| Wohnwagen: Maße, Gewichte, Preise, Texte | `src/lib/modelle.ts` |
| E-Autos: Anhängelast, V2L, Seitentexte | `src/lib/autos.ts` |
| Umbaupakete und Extras | `src/lib/pakete.ts` |
| Ratgeber | `src/lib/ratgeber.ts` |
| Rechenregeln (Reichweite, Führerschein, Gewicht, Akku) | `src/lib/rechnen.ts` |
| Firmendaten, Adresse der Seite | `src/lib/site.ts` |
| 3D-Bilder: Maße und Größen | `src/lib/szenen.json`, Dateien in `public/szenen` |
| 3D-Szenen (Blender als Python-Paket) | `3d/`, Ablauf in `3d/README.md` |

## Umgebungsvariablen

Siehe `.env.example`. Ohne `RESEND_API_KEY` und `ANFRAGE_VON` bietet das Formular eine vorausgefüllte E-Mail an.
Solange `NEXT_PUBLIC_INDEXIERBAR` nicht `true` ist, sperrt die Seite Suchmaschinen aus.

## Quellen der Zahlen

- Mini Freestyle und Silver: Herstellerkatalog Modelljahr 2027 (Reihe Pop-Top)
- Beauer X4: Beauer-Katalog 2027, Seiten 4 bis 8. 1,95 m ist die Breite, die Höhe beträgt 2,65 m.
- Verbrauch: CARAVANING und promobil, Boxberg, März 2026. Werte für unsere Wohnwagen sind daraus berechnet.
- Anhängelasten: ADAC Autokatalog, Oktober 2026, über ecampinglotse.de; Škoda über GoingElectric; Kia EV5 über electrive
- Ladeströme und Wechselrichter: Datenblätter von Victron Energy
