# FACTORY AI – PWA 0.2

## Neu in Version 0.2
- Lokaler Video-Renderer direkt im Browser
- Hintergrundvideo aus iPhone-Dateien oder Fotos auswählen
- Optionale vorhandene Sprachaufnahme/Musik hinzufügen
- Hook und animierte Texteinblendungen über dem Clip
- Export als MP4, sofern Safari das Format unterstützt; sonst WebM
- Längenwahl 15, 30, 45 oder 60 Sekunden

## iPhone: Aktualisierung
1. Ersetze im GitHub-Repository die bisherigen Dateien durch die Dateien aus diesem Ordner (mindestens `index.html`, `app.js`, `style.css`, `sw.js`).
2. Committe die Änderungen auf `main`.
3. Öffne deine FACTORY-AI-Adresse in Safari und lade die Seite neu. Falls die alte Version bleibt: Safari-Tab schließen, erneut öffnen und ggf. Website-Daten/Cache neu laden.
4. Öffne FACTORY AI und scrolle zum Abschnitt „Dein Video erstellen“.
5. Wähle ein Hintergrundvideo und optional eine Audioaufnahme.
6. Wähle zunächst 15 Sekunden und tippe „Testvideo erstellen“. Lass Safari während des Renderns geöffnet.
7. Prüfe die Vorschau und tippe auf „Video herunterladen“.

## Einschränkungen dieser Testversion
- Die App generiert noch keine KI-Fakten oder KI-Sprecherstimme.
- Das Hintergrundvideo und die optionale Audioaufnahme müssen selbst ausgewählt werden.
- Es wird ein 720 × 1280 Clip gerendert, um die Belastung des iPhones zu reduzieren.
- MP4 wird verwendet, wenn der Browser es unterstützt. Andernfalls kann WebM entstehen; WebM wird nicht von jedem Upload-Workflow akzeptiert.
- Das Rendern kann auf dem iPhone je nach Clip, Speicher und Browser fehlschlagen. Beginne mit 15 Sekunden.
- Keine TikTok-/YouTube-Upload-Schnittstelle. Du lädst die heruntergeladene Datei manuell in den jeweiligen Apps hoch.
- Keine API-Schlüssel oder Zugangstokens in diese PWA eintragen.

## Datenschutz und Rechte
Die Verarbeitung des ausgewählten Clips erfolgt im Browser auf dem Gerät. Verwende nur Videos und Audiodateien, für die du die erforderlichen Nutzungsrechte hast.
