# Laufkalender für Caroline & Hafssa

Private zweite Version des Laufkalenders mit persönlicher Begrüßung auf Deutsch und Arabisch. Die ursprüngliche Version bleibt unverändert.

Statisches, responsives Frontend für Lauf-, Marathon-, Halbmarathon- und Duathlon-Veranstaltungen in Berlin und Brandenburg.

## Funktionen

- Suche nach Veranstaltung oder Ort
- Filter nach Jahr, Region, Disziplin, Monat und Terminstatus
- Karten- und Tabellenansicht
- Sortierung nach Datum oder Name
- Favoriten im Browser speichern
- Direkte Links zu Event- und Anmeldeseiten
- Kennzeichnung bestätigter, vorläufiger und noch offener Termine

## Technischer Aufbau

Die Seite besteht aus HTML, CSS und JavaScript ohne externe Abhängigkeiten. Alle Eventdaten liegen in `dist/app.js`. Favoriten werden ausschließlich in `localStorage` gespeichert.

## Akzeptanzkriterien

- Die Seite ist auf Mobilgeräten, Tablets und Desktop nutzbar.
- Alle Filter lassen sich miteinander kombinieren.
- Bei null Treffern erscheint ein verständlicher Leerzustand.
- Externe Links öffnen sicher in einem neuen Tab.
- Die Kernfunktionen bleiben auch ohne Netzwerkzugriff nutzbar; lediglich externe Eventseiten benötigen Internet.
