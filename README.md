<p align="center">
  <img src="docs/icon.png" width="96" alt="Icon: eine Kerze vor dem Abendhimmel">
</p>

<h1 align="center">Vierundzwanzig Lichter</h1>

<p align="center">
  Ein kleiner Adventskalender fürs Handy.<br>
  Jeden Morgen geht ein Fenster auf: etwas Schönes zum Lesen und eine kleine Aufgabe.
</p>

<p align="center">
  <a href="https://moonkitsu.github.io/lichter/"><b>moonkitsu.github.io/lichter</b></a>
</p>

<p align="center">
  <img src="docs/1-vor-dem-advent.jpg" width="250" alt="Vor dem ersten Dezember: 24 dunkle Fenster vor dem Nachthimmel">
  &nbsp;
  <img src="docs/2-mitte-dezember.jpg" width="250" alt="Mitte Dezember: geöffnete Fenster leuchten, erledigte tragen eine Flamme">
  &nbsp;
  <img src="docs/3-tuerchen.jpg" width="250" alt="Ein geöffnetes Türchen mit Text, Aufgabe und kleinem Wörterbuch">
</p>

<p align="center"><sub>Die Texte auf dem dritten Bild sind Beispieltexte. Die echten bleiben bis zu ihrem Tag hinter den Türchen.</sub></p>

## Wie es funktioniert

- **Das Fenster leuchtet an seinem Tag.** Vorher bleibt es dunkel, und wer zu früh tippt, bekommt nur ein „Noch 3 Mal schlafen“.
- **Die Kerze brennt, wenn die Aufgabe gemacht ist.** Mit einem Tipp auf „Gemacht“ bekommt die Kerze ihre Flamme.
- **Der Tag zählt mit.** An Arbeitstagen dauert die Aufgabe höchstens fünf Minuten. Am Wochenende und im Urlaub darf sie länger sein.
- **Ein kleines Wörterbuch** steht unter jeder Aufgabe, Deutsch und Russisch.
- **Ein Satz zum Mitnehmen.** Zu jedem Türchen kann man einen Satz schreiben. Im 24. Türchen lassen sich alle Sätze auf einmal kopieren.
- **Nichts wird bestraft.** Verpasste Türchen warten einfach, ohne Rot und ohne Zähler.

## Aufs iPhone

1. Den Link oben in **Safari** öffnen.
2. Auf **Teilen** tippen und dann **Zum Home-Bildschirm** wählen.
3. Ab jetzt öffnet sich der Kalender als eigene App, im Vollbild und auch ohne Internet.

## Privat bleibt privat

Häkchen und eigene Sätze werden nur auf dem eigenen Gerät gespeichert. Der Kalender hat keinen Server, kein Konto und keine Statistik, und er schickt nichts irgendwohin. Wer den Link öffnet, bekommt einen leeren Kalender für sich.

## Wie es gebaut ist

Reines HTML, CSS und JavaScript ohne Framework und ohne Build-Schritt. Eine Progressive Web App mit Manifest und Service Worker, gehostet auf GitHub Pages.

| Datei | Inhalt |
|---|---|
| `index.html` | Seite und Gestaltung |
| `app.js` | Logik: Datum, Türchen, Speichern |
| `tasks.js` | Die 24 Texte und Aufgaben, die freien Tage |
| `sw.js` | Offline-Modus |
| `manifest.webmanifest`, `icons/` | App-Name und Icon für den Home-Bildschirm |

Zum Ausprobieren gibt es einen Testmodus mit Datumsregler: `index.html?test=1`. Achtung, damit sieht man die Türchen vorab.

## Herkunft

Idee, Gestaltungswünsche und Tests: moonkitsu. Code und Texte entstanden im Gespräch mit Claude, die Briefchen unterschreibt die Figur Bel. Die Farben sind von Winterplakaten mit leuchtenden Kerzen inspiriert.
