# 3D-Bilder

Alle Fahrzeuge sind eigene, vereinfachte Modelle nach den Maßen aus `src/lib/modelle.ts`. Sie zeigen keine Marke und ersetzen kein Produktfoto.

```bash
pip install bpy==5.3.1 scikit-image scipy pillow   # Python 3.13
python3 form.py && python3 maske.py                # Formen und Masken
mkdir -p aus
python3 held.py; python3 held.py mobil             # Fahraufnahme
python3 wind.py; python3 seiten.py                 # Windkanal, Garage und Vergleich
python3 technik.py; python3 technik.py leer        # Schnittbild mit und ohne Technik
python3 camp.py a b c d; python3 camp.py a b c d mobil
python3 studio.py 320 0,1,2,3,4,5,n                # je Modell: 270 290 320 380 442
node export.mjs                                    # AVIF/WebP nach public/szenen
```

`kabel.py` gibt den Kabelverlauf für `src/components/Kabel.tsx` aus. Mit dem Zusatz `test` rechnet jedes Skript eine kleine Vorschau.
Umgebungslicht in `hdr/`: Poly Haven über @pmndrs/assets, Lizenz CC0.

`motorrad.py` baut Motorrad, E-Bikes und den gläsernen Mini Freestyle mit Schiene (Seite /wohnwagen-motorradschiene).

Dateinamen im Netz kommen aus `src/lib/bildnamen.ts`. `export.mjs` schreibt noch kurze Namen, danach über `datei()` umbenennen. `vorschau.mjs` erzeugt die Titelbilder in `public/vorschau`.
