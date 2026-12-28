# LevelUp

Lernspiel für die 1. und 4. Klasse. Läuft als einfache Webseite über GitHub Pages, der Fortschritt liegt in Firebase (Firestore) hinter einer Anmeldung.

- `inhalt.js` Aufgaben, `app.js` Ablauf, `bilder.js` Zeichnungen, `style.css` und `zusatz.css` Aussehen
- `kinder.js` Startprofile ohne Namen
- `vorgaben.js` Punktwerte, Belohnungen, Bilder und Anlass
- `firebase-config.js` Zugangswerte des Firebase-Projekts (nicht geheim)
- `firestore.rules` Zugriffsregeln, in der Firebase-Konsole einfügen
- `firebase-paket.js` ist aus `firebase-quelle.js` gebündelt: `npx esbuild firebase-quelle.js --bundle --minify --format=iife --outfile=firebase-paket.js`

Schriften: Andika und Grandstander, SIL Open Font License.

## Vorlesestimme

Die Tondateien in `ton/` sind mit dem Sprachmodell Supertonic 3 von Supertone erzeugt (Modell unter OpenRAIL-M). Es ist eine künstliche Stimme.
