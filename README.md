# G29 Button-Editor – LGS Günzburg 2029

Konfigurator für die Schablonen-Buttons im CD der Landesgartenschau Günzburg 2029. Erzeugt fertigen HTML/CSS-Code für das Elementor-Widget „HTML“.

Dateien:
  index.html   Seite
  editor.css   Gestaltung des Editors
  editor.js    Logik (Regler, Varianten, Code-Erzeugung)

Installation: Ordner auf einen beliebigen Webserver laden (FTP, Unterordner, Subdomain).
Kein Build, keine Datenbank, kein PHP nötig. Lokal: index.html im Browser öffnen.

Schrift Nave Black: nicht enthalten (Lizenz). Für die Vorschau die Datei als
nave-black.woff2 neben index.html legen. Ohne Datei zeigt die Vorschau Marko One.
Der exportierte Elementor-Code verweist auf den Pfad, der im Editor unter
„Schrift → Pfad zur Nave-Datei in WordPress“ steht.

Einstellungen werden im Browser (localStorage) gespeichert, je Browser und Domain.

## Slider Revolution 7

Ordner `slider-revolution/`: eigener Editor für das Button-Element von SR7.
Die Ebene bekommt die Klassen `g29-sr g29-sr--variante` und ist nur das Textfeld;
Größe, Padding und Schrift kommen aus SR (der Editor liefert Werte je Geräte-Stufe).
Das Pfeilfeld hängt das CSS rechts außen an. Farben, Ecken, Schablonen-Schnitt, Pfeil, Welle und Hover
kommen aus dem Custom CSS des Moduls, aria-label und Tastaturbedienung aus dem Custom JS.
