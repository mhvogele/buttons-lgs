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

Ordner `slider-revolution/`: Editor für Slider Revolution 7. Jeder Button ist eine
einzeilige HTML-Zeile in einer **Text-Ebene**; das CSS kommt einmal pro Modul unter
Moduleinstellungen → CSS/jQuery → Custom CSS. Die Ebene hat genau die Größe des
Buttons, positioniert wird ganz normal in SR. Link, `target="_blank"` und aria-label
stecken im HTML, ein Custom JS ist nicht nötig.
