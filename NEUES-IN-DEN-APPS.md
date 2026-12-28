# Neues in den Apps – Vorrat für Beiträge

Manuel entwickelt die Apps laufend weiter (26.11.2026: „Features immer aktuell mit einfließen lassen“). **Vor jeder Planung** die App-Repos holen
(`git fetch` + `git merge --ff-only` in `/home/user/<repo>`, nur lesen), das Log seit dem „Stand“ unten durchsehen, sichtbare Neuerungen hier
eintragen und den Stand hochsetzen. Quellen: Commit-Log, `CLAUDE.md` des Repos, „Was ist neu“ der App (SpülBlick `app/js/data/neuigkeiten.js`).
Nur was für Anwender sichtbar ist; keine Preise; nichts behaupten, was nicht im Repo steht. „verwendet“ = Datum des Beitrags, sonst leer.
Ändert sich ein Feature, das in einem **schon eingeplanten** Beitrag vorkommt (Screen, Text, Name), den Beitrag anpassen.

| App | Repo (Branch) | Stand (Commit, Datum, Version) |
|---|---|---|
| Schachtblick | Schachtinspektions-Tool (claude/determined-galileo-7q6w1z) | 2cb6abe · 08.12.2026 · 0.10.8 |
| AbscheiderBlick | gi-tool (main) | fe02504 · 22.12.2026 · 0.14.45 |
| Abscheider 3D | abscheider-3d-tool (main) | 077b4ea · 14.12.2026 |
| SpülBlick | spuelblick (main) | 45d84b1 · 14.12.2026 · Version 52 |

## Schachtblick
| Neu | seit | verwendet |
|---|---|---|
| Aufmaß für ein Datum oder einen Zeitraum (heute, 7 Tage, von–bis) | 19.11. | 21.12. Reel |
| Schachtliste und Karte nach Tiefe filtern oder farbig markieren | 19.11. | 21.12. Reel |
| Lage am Umfang „umlaufend“ in Protokoll, Bericht und Skizze | 0.10.3 | |
| PDF-Protokoll schreibt Inspektionsanfang und -ende aus | 0.10.7 | |
| DWA-M 150: Knotenaufbaudaten je Bauteil, Variante DWA wie im Merkblatt | 0.10.5/6 | |

## AbscheiderBlick
| Neu | seit | verwendet |
|---|---|---|
| Kalender-Abo: Termine der Generalinspektionen im eigenen Kalender (Admin, Prüfer, Kunden) | 0.14.26 | 23.12. Karussell |
| Überhöhung im Prüfbericht als Schnittzeichnung | 0.14.23 | 23.12. Karussell |
| Ersatz-Typenschild aus der Anlage heraus erstellen | 0.14.21 | 23.12. Karussell |
| **Stärkeabscheider als eigene Anlagenart** (Merkblatt DWA-M 167-6), mit eigenen 3D-Vorlagen und Anordnung | 0.14.34–36 | 28.12. Reel |
| 3D-Aufbauten mit Wasseraufbereitung (Waschanlagen) als Beispielvorlagen | 0.14.33/36 | 28.12. Reel |
| E-Mail an den Firmen-Admin, wenn eine Eigenkontrolle oder Wartung mit Mängeln abgeschlossen wird (einschalten unter „Erinnerungen“) | 0.14.44/45 | 06.01. Karussell |
| 3D-Editor: eingezogener Aufsatz mit eigener Deckenplatte, im Grundriss beschriftet | 0.14.37/38 | |
| Abrechnung über FaktuMoldan (nur Betreiber-Bereich, nichts für Nutzer – nicht bewerben) | 0.14.42 | – |
| Ersatz-Typenschild auch über das Menü der Anlage und direkt aus dem GI-Datenblatt („Typenschild vorhanden: nein“) | 0.14.31 | passt zum Karussell 23.12. |
| Prüfungsübersicht: alle Prüfungen als Tabelle, sortieren, filtern, CSV | 0.14.24 | |
| Anbindung an AquaDP 5 (Protokoll ansehen, Bericht daraus) – **noch nicht bewerben**: kein „Was ist neu“-Eintrag in der App, fremder Produktname; erst nach Manuels Freigabe | 0.14.27–30 | – |
| Berichtsdesigns Klassisch, Modern (Kacheln), Kompakt (Formular), Premium (Magazin; intern „editorial“) + Farbschemata; Firma wählt | 0.14.0 | 16.12. Karussell |
| Grafiken zu den Rechnungen im Bericht, Berichtsvorlagen der Firma | 0.13.86 | |
| Doppelanlagen (LFA und Fett), gemeinsamer Schlammfang, Überhöhung je Schlammfang | 0.14.8–10 | |
| Einbauteile aus der 3D-Aufnahme (Prallblech, Koaleszenz, Schwimmer) als Vorschlag | 0.14.10/13 | |
| Tarierung nachrechnen, Rückhaltevolumen (Havarie) nachweisen | 0.13.75 | |
| FA-Bemessung mit Kombidämpfer/Konvektomat; FAME-Stufen nach DIN 1999-101 | 0.14.17 / 0.14.0 | |
| Kontaktprotokoll: wann ging welche Nachricht an den Kunden | 0.13.59 | |
| Profilbilder, Titelbild der Anlage automatisch aus den Prüffotos | 0.13.68/69 | |
| „Was ist neu“-Fenster; Seite lädt nach Update selbst neu | 0.13.79/85 | |

## Abscheider 3D
| Neu | seit | verwendet |
|---|---|---|
| Eingezogener Aufsatz: kleinerer Durchmesser auf der Deckenplatte, im Grundriss beschriftet | 14.12. | |
| Vorlagen: Waschanlagen mit Wasseraufbereitung; Stärkeabscheider als eigene Anlagenart (DWA-M 167-6) | 11.12. | |
| Halber (exzentrischer) Konus in Modell, Schnitt, Draufsicht | 12.11. | 19.12. Reel |
| Einbauteile: Prallblech, Einlauftopf, Tauchbogen; liegender Tank | 07.11. | 19.12. Reel |
| Doppelanlagen, Aufbau mit Einstieg, Abdeckung, Leitungen | 07.11. | |
| Vorlagen speichern und laden | 06.11. | 19.12. Reel (Caption) |
| Maßzahlen anklickbar (Klick springt zum Eingabefeld) | 05.11. | |

## SpülBlick
| Neu | seit | verwendet |
|---|---|---|
| Projekte ohne ISYBAU: nur Name und Ort, Haltungen aus dem Feld oder aus einer Liste | V 50 | 14.12. Reel |
| Excel-Liste importieren (auch Tabelle aus PDF/Word einfügen) | V 50/51 | 14.12. Reel |
| Auftraggeber und Büro sehen, was bei jeder Reinigung passiert ist | V 47 | |
| Monteur-App zuerst fürs Handy; Fotos groß ansehen | V 45/46 | |
| „Was ist neu“ in der App | V 50 | |

## Frische Screens

`node werkzeuge/screens-spuelblick.mjs <ordner> <liste.csv>` (Büro, Excel-Import; Testserver des App-Repos), `node werkzeuge/screens-berichtsdesigns.mjs` (Musterbericht je Design), `node werkzeuge/screens-abscheiderblick-bericht.mjs <ordner>` (Seite mit Überhöhungs-Schnitt, Ersatz-Typenschild), Schachtblick: `php -S 127.0.0.1:8391 -t app` im App-Repo, „Demo ansehen“, Chip „Tiefe“ bzw. `#/p/<id>/export` fotografieren (→ `material/schachtblick/bilder/app-tiefe*.jpg`, `app-aufmass.jpg`), Abscheider 3D: `gi-tool/app/3d/index.html` über einen lokalen Webserver öffnen, Vorlage wählen, 3D-Ansicht und Schnitt fotografieren (→ `material/screens/abscheider3d-konus*.jpg`, `-liegend*.jpg`).
