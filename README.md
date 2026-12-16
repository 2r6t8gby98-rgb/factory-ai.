# FACTORY AI – PWA Starter 0.1

## Was diese Version kann
- Installierbare PWA-Grundlage für iPhone
- Dashboard mit drei Beispielprojekten
- Skripte, Hooks und Stock-Suchbegriffe bearbeiten
- Freigabestatus lokal speichern
- Freigegebene Projekte als JSON exportieren
- Offline-Grundbetrieb nach erstem Laden

## Was ausdrücklich noch NICHT funktioniert
- Keine echte KI-Recherche oder Skriptgenerierung
- Keine echte Sprachsynthese oder MP4-Erstellung
- Keine automatische Stockclip-Suche
- Kein Upload zu TikTok oder YouTube
- Plattform-Schalter sind derzeit nur Einstellungen für den späteren Connector

## iPhone-Installation
1. ZIP entpacken und den gesamten Ordner `factory_ai` auf einen statischen HTTPS-Host laden.
2. Öffne die veröffentlichte HTTPS-Adresse in Safari auf dem iPhone.
3. Tippe auf Teilen -> Zum Home-Bildschirm.
4. Öffne FACTORY AI über das neue Symbol.

Die PWA muss über HTTPS ausgeliefert werden, damit Service Worker und Offline-Funktion funktionieren.

## Kostenlos hosten
Du kannst einen statischen Hostingdienst mit kostenlosem Tarif verwenden, z. B. GitHub Pages. Dafür ist ein GitHub-Konto nötig. Lege ein Repository an, lade alle Dateien aus diesem Ordner hoch und aktiviere unter Settings -> Pages die Veröffentlichung aus dem Hauptbranch. Die genaue Oberfläche kann sich ändern.

## Datenschutz
Projekte werden im Local Storage des Browsers gespeichert. Löschen von Website-Daten oder Browserdaten kann diese Projekte entfernen. JSON-Export regelmäßig sichern.

## Nächste Entwicklungsstufe
Für echte Produktion wird ein Backend benötigt:
- Skript-/Fakten-API mit Quellenprüfung
- Stock-Medien-Provider und Lizenzmetadaten
- TTS-Anbieter oder lokale TTS-Verarbeitung
- FFmpeg-Renderdienst
- Datenbank und Freigabe-Workflow
- OAuth und Upload-Integrationen für YouTube und TikTok

Keine Zugangstokens oder API-Schlüssel in die PWA-Dateien schreiben. Sie gehören ausschließlich auf einen sicheren Server.
