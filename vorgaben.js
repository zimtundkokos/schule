// Alles, was sich ohne Eingabe in der App ändern lässt. Diese Datei ist öffentlich: keine Namen, Noten oder Lernstände.
const VORGABEN = {
  woche: 8,        // Aufgaben je Woche und Kind
  weg: 1,          // Punkte je Aufgabe
  fragen: 13,      // Fragen je Aufgabe, 4 bis 16
  probe: { tage: 14, m: 45, d: 40 }, // Übungsprobe: Abstand in Tagen, Minuten für Mathe und Deutsch
  n1: 80, n2: 50, n3: 10, // Notenbonus
  anlass: 'auto',  // Gruß auf der Startseite: auto, silvester, winter, fasching, fruehling, ostern, sommer, schulanfang, herbst, halloween, advent, weihnachten
  startbild: 'bild/schulweg.webp',
  konten: {
    team: {
      start: 207,  // gilt nur, solange auf dem Konto noch nichts gebucht wurde
      kopf: 'bild/punkte-kopf.webp',
      figuren: ['bild/figur1', 'bild/figur2'],
      belohnungen: [
        { t: 'Eis essen', p: 60, b: '🍦', bild: 'eis' },
        { t: 'Schwarzlicht-Minigolf', p: 135, b: '⛳', bild: 'minigolf' },
        { t: 'Pizza essen', p: 135, b: '🍕', bild: 'pizza' },
        { t: 'Kino mit Popcorn', p: 135, b: '🍿', bild: 'kino' },
        { t: 'Bowling', p: 135, b: '🎳', bild: 'bowling' },
        { t: 'Trampolinpark', p: 135, b: '🤸', bild: 'trampolin' },
        { t: 'Tierpark / Wildpark', p: 155, b: '🦌', bild: 'tierpark' },
        { t: 'Sommerrodeln', p: 170, b: '🛷', bild: 'rodeln' },
        { t: 'Running Sushi', p: 200, b: '🍣', bild: 'sushi' },
        { t: 'Klettergarten', p: 235, b: '🧗', bild: 'klettern' },
        { t: 'Go-Kart', p: 270, b: '🏎️', bild: 'gokart' },
        { t: 'Therme Erding', p: 470, b: '🏊', bild: 'therme' },
        { t: 'Europa-Park + Übernachtung', p: 2000, b: '🎢', bild: 'freizeitpark' }
      ]
    },
    solo: { start: 0, figuren: ['bild/figur3'], belohnungen: [] }
  }
};
