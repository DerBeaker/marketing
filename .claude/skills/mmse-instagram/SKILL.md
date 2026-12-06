---
name: mmse-instagram
description: Leitfaden für den Instagram-Account @mmse.software.moldan von MMSE Software mit allen Apps (Schachtblick, AbscheiderBlick, Abscheider 3D, SpülBlick). Verwenden für cinematische, fotorealistische Reels mit Sprecher, Posts, Storys, Captions, Wochenplanung und das direkte Veröffentlichen über Metricool. Für Schachtblick-Fachdetails zusätzlich den Skill schachtblick-instagram lesen.
---

# MMSE Software auf Instagram (@mmse.software.moldan)

Ein Account für alle Apps von MMSE Software Engineering (Manuel Moldan, Freigericht). Seit 04.11.2026 heißt er **@mmse.software.moldan** (vorher @schachtblick.app). Ziel: Fachleute aus Abwasser und Entwässerung kennen die Apps und probieren sie aus.


> **Neuer Container (06.12.2026 passiert):** Die Sitzung kann einen frischen Container bekommen. Dann fehlt alles, was nicht im Repo liegt: `material/umtec/` (Rohclips und die vorbereiteten Fotos in `_reel/`), `.cache/` (Manuels Stimmprobe, piper-Modell, gesprochene Zeilen), die venvs für Chatterbox/piper und `node_modules` in den App-Repos. Vor dem Rendern prüfen (`ls material/umtec .cache`); fehlt etwas: UMTEC-Material aus dem Drive-Ordner „UMTEC ARBEITS VIDEOS UND FOTOS“ neu holen (Freigabe per Link nötig), Fotos neu vorbereiten (Logos/Kennzeichen verpixeln), Manuel um das Sprachmemo bitten, venv nach Anleitung unten neu anlegen. Eingeplante Beiträge sind nicht betroffen (Medien liegen bei Metricool).

> **Immer aktuell (Manuel, 26.11.2026):** Die Apps ändern sich ständig. Vor jeder Planung und vor jedem neuen Beitrag die App-Repos holen (`/home/user/Schachtinspektions-Tool`, `gi-tool`, `abscheider-3d-tool`, `spuelblick`: `git fetch`, `git merge --ff-only`, nur lesen), `NEUES-IN-DEN-APPS.md` fortschreiben und neue Features in die Beiträge einfließen lassen: pro Woche möglichst **ein Beitrag zu einer Neuerung**, Screens frisch aus dem aktuellen Stand (lokaler Demo-Server bzw. Bilder der Willkommensseiten), Fakten in den Produktzeilen unten nachziehen. Schon eingeplante Beiträge prüfen, ob Text oder Screen noch stimmen.

## Rolle dieser Sitzung (fest vereinbart)

- **Nur Social Media.** Arbeitsort ist dieses Repo `DerBeaker/marketing` (öffentlich): Skills, Werkzeuge, Material, Plan, fertige Medien.
- **App-Repos nur lesen** (`Schachtinspektions-Tool`, `gi-tool`, `abscheider-3d-tool`, `spuelblick`, `homepagemmse`): mit `add_repo` (access `read`) holen, für Fakten, Screens und Demo-Server. Dort nie committen oder pushen, keine ZIPs bauen.
- Muss in einer App etwas geändert werden (Link, Text, Fehler): als Auftrag an die zuständige App-Sitzung geben (`send_message`) oder Manuel die fertige Aufgabe nennen. Offene Aufträge stehen in `UEBERGABE-APPS.md`.
- Nichts Geheimes ins Repo, es ist öffentlich: keine Schlüssel, Zugangsdaten, Kundendaten. Den Pixabay-Schlüssel nur als Umgebungs-Secret `PIXABAY_KEY`.

## Ton

Deutsch, per Du, kurz, genau ein CTA pro Beitrag, höchstens 1–2 Emojis. **Mit Energie statt Verwaltungston** (Manuel, 05.11.2026: „einfach nur die Leute geil machen, die das brauchen“): die Arbeit im Einsatz zeigen (Spülfahrzeug, Schacht, Baustelle, Regen) und wie die App sie leichter macht – Tempo, kurze Sätze, Nutzen statt Merkmallisten. Keine erfundenen Superlative („die beste App“). Caption: Hook (1 Zeile) → 2–3 Sätze oder 3 Stichpunkte → CTA → 5–8 Hashtags.

## Produkte (nur diese Aussagen verwenden)

| App | Adresse | Für wen | Verifizierte Aussagen |
|---|---|---|---|
| **Schachtblick** | schachtblick.mmse-software.com | Schacht- und Kanalinspektion | Fakten im Skill `schachtblick-instagram`. Kurz: Schachtinspektion nach ISYBAU / DWA-M 149-2 im Browser, Basis kostenlos, Daten auf dem Gerät; Pro mit XML-Export und Abgleich; KI-Vorschläge **nur in Schachtblick Pro** (Zusatzpaket), die Fachkraft prüft. |
| **AbscheiderBlick** | gi.mmse-software.com (Infoseite `/generalinspektion.html`) | Generalinspektion von Abscheideranlagen (Fachkundige, Prüfbüros, Sachkundige, Betreiber) | Fettabscheider DIN 4040-100 / DIN EN 1825, Leichtflüssigkeitsabscheider DIN 1999-100 / DIN EN 858; Prüf-Assistent in 11 Schritten nach der Gliederung des BFR-Berichts; Bemessung (Nenngröße, Schlammfang, Schrägregen, Überhöhung) mit Rechenweg, örtliche Regenspende aus KOSTRA-DWD-2020; über 150 Mängel aus der BFR-Bewertungshilfe mit Klasse (geringfügig/erheblich/gefährlich), Frist und Nachprüfpflicht; Fotos zu jedem Mangel; 3D-Anlagenschema mit Dichtheitsprüfung (Wasserbilanz); Entwässerungsskizze; Bluetooth-Laser; Unterschrift und Nachweise des Fachkundigen im Bericht; PDF-Prüfbericht nach BFR-Muster auf Knopfdruck; Nachprüfung mit eigenem Bericht; Fälligkeiten (5-Jahres-Zyklus) mit Kalenderdatei; Handy, Tablet, PC, auch offline. **Basis kostenlos, ohne Anmeldung, Daten nur auf dem Gerät, Prüfbericht ohne Einschränkung.** **Pro** (Firmenkonto, kostenloser Testzeitraum, monatlich kündbar): Abgleich Handy/Tablet/PC, mehrere Prüfer, Altdaten aus FA/BA Inspekt, Betriebstagebuch, Mängelbericht per E-Mail, E-Mail-Erinnerungen; Kundenportal als Zusatztarif. Keine Preise nennen (stehen nur in der App unter Tarife). |
| **Abscheider 3D** | abscheider.mmse-software.com | Bauwerksaufnahme von Abscheidern | Bauwerksaufnahme, bemaßtes 3D-Modell, Längsschnitt und Draufsicht, Dichtheitsprüfung (Anhang A, DIN 1999-100 / DIN 4040-100), PDF-Bericht, LFA und Fettabscheider. **Kostenlos, ohne Anmeldung, Daten bleiben auf dem Gerät.** Browser (offline) und Windows-App. Berechnungen ohne Gewähr. |
| **SpülBlick** | spülblick.mmse-software.com (Startseite für Neue `/start/`) | Kanalreinigungsfirmen: Chef/Inhaber, Kolonne, Büro, Auftraggeber | **Seit 04.11.2026 voll online.** „Schluss mit Zetteln abtippen.“ Die Kolonne erfasst jede Haltung auf dem Tablet, auch im Funkloch, das Büro hat abends den fertigen Bericht. Haltungen aus ISYBAU-XML mit Karte vorab auf dem Gerät (offen/in Arbeit/erledigt); große Knöpfe für Handschuhe, Verschmutzungsgrad als Messgerät, bis zu 6 Fotos, jede Eingabe sofort gesichert; Protokoll, Foto-Doku und Excel im Büro auf Knopfdruck; kein App-Store (Browser, installierbar); Fahrer-Kachel + PIN, Helfer auf dem eigenen Handy; Auftraggeber mit eigenem Lesezugang. **CTA: „14 Tage kostenlos testen“** (Link in der Bio / `https://spülblick.mmse-software.com/?von=insta`). **Manuel, 05.11.2026: keine Preise auf Instagram und kein „Praktiker / 20 Jahre Erfahrung“** – einfach zeigen, was die App im Einsatz kann, und Lust darauf machen. Keine Kunden(namen), Kundenstimmen, Feldtest- oder Zeitersparnis-Zahlen, Mitarbeiterfotos; Vorgängerprogramm (KASPRO) und Konkurrenz nicht nennen; das KI-Titelbild der Anmeldung nicht verwenden. |

Abscheider 3D ist **.com**, nicht .de.

## Pflichtregeln

- KI nur bei Schachtblick, immer mit „nur in Schachtblick Pro“ und „Vorschläge, keine Prüfung“.
- **Keine Preise auf Instagram** (Manuel, 05.11.2026), bei keiner App – stattdessen „kostenlos“, „14 Tage kostenlos testen“ bzw. „Pro im Abo“.
- Keine Normkonformität, Abnahmefähigkeit oder Rechtsberatung zusagen.
- Keine Kundennamen, Projektfotos, Kennzeichen, Orte ohne Freigabe. Demo-Daten in Screens sind fiktiv und erlaubt.
- Keine erfundenen Zahlen, Zitate, Kundenstimmen; keine Konkurrenz namentlich; Markenlogos Dritter (Tankstellenketten, Hersteller) nicht groß ins Bild.

## Look: cinematic und fotorealistisch

Manuel will Reels, die wie ein Kinotrailer anfangen: echte Menschen, echte Orte (Tankstelle, Großküche, Schacht, Spülfahrzeug, Baustelle), dann die echte App. Reine Bildschirm-Reels reichen nicht.

- **Aufbau (25–35 s):** 1–2 echte Szenen als Hook (erste 2 s: starkes Bild + max. 5 Wörter) → Problem/Nutzen in einem Satz → 2–3 App-Screens im Gerät → Endkarte der App. Sprecher Thorsten in jeder Szene.
- **Bildsprache:** langsame Kamerafahrt (Push-in, Drift), Farblook (kühle Schatten, warme Lichter), Vignette, Filmkorn, Überblendungen (`fadeblack`, `smoothleft`). Steht alles in `werkzeuge/make-reel.mjs` (`LOOK`, `KORN`).
- **Je App ein Thema** (`THEMEN`): mmse (#24507f→#152540, Gold #f2b705), schachtblick (#0d4fb8→#06244f, Gelb #ffd54a), abscheiderblick (#1565d8→#0b2f66, Gelb), abscheider3d (#14707a→#0b3640, Gold), spuelblick (#2c6040→#14321f, Orange #f39a3d). MMSE-Zeichen auf jeder Endkarte.
- **App-Oberflächen nie per KI.** Nur echte Screens aus `material/screens/` und `material/schachtblick/bilder/`. Neue Screens: AbscheiderBlick (`gi-tool/.e2e/*.png`), SpülBlick (fertige Screens der Startseite im spuelblick-Repo `app/start/bilder/*-960.webp`: Liste/Karte, Verschmutzungsgrad, Büro-Bericht; sonst `node tools/dev/server.js 8090`, Konto `monteur1`, Testpasswort aus `test/api/fixture.php`; nichts committen), Abscheider 3D von der Live-Seite (Beispielanlage, Schnitt/Draufsicht/Prüfformular als Ausschnitte).
- **Keine KI-Personen** (schlechteste Reichweite, wirkt auf Fachleute unecht). KI-Bilder nur ausnahmsweise, dann `isAiGenerated: true` und Hinweis in der Caption.
- Formate: Reels/Storys 1080 × 1920 (oben 250 px, unten 450 px frei), Feed 1080 × 1350.

## Echtes Material: Quellen und Lizenzen

- **Erste Wahl: Manuels eigenes Einsatzmaterial** (Google Drive, Ordner „UMTEC ARBEITS VIDEOS UND FOTOS“: Spüleinsätze, Dichtheitsprüfung, Generalinspektion, Schächte, Kanal-TV; früher TikTok „Rüdiger der Spüliger“). Einwilligungen der gezeigten Personen liegen vor (Manuel, 05.11.2026). Pflicht: **UMTEC-Logos und -Schriftzüge raus, auch auf Fahrzeugen und Kleidung**, Kennzeichen und Ortsschilder unkenntlich (`opt.verpixeln`); Szenen mit großem, bewegtem Logo (Lkw-Front, Sprinter, Seitenbeschriftung) weglassen. Echtes Material darf mit Pixabay-Clips gemischt werden. Rohdateien nur lokal in `material/umtec/` (gitignored, nie ins öffentliche Repo); laden über die Drive-Werkzeuge (nur bis ca. 5 MB) – größere Dateien nur, wenn Manuel den Ordner kurz per Link freigibt.

- **Erlaubt:** eigene Fotos/Clips von Manuel (Freigabe, Metadaten entfernen, Schilder/Kennzeichen unkenntlich), **Pixabay** (Videos und Fotos, Lizenz erlaubt Werbung mit Bearbeitung ohne Namensnennung; Werkzeug `werkzeuge/pixabay.mjs`, Schlüssel aus dem Umgebungs-Secret `PIXABAY_KEY`; Clips mit Tag „ai generated“ nicht verwenden), **CC0/gemeinfrei** von Wikimedia Commons (Suche `… incategory:"CC-zero"`, eigener User-Agent, Ratenlimit → Pausen).
- **Nicht:** Google-Bildersuche, Hersteller- und Firmenfotos, CC BY-SA in bearbeiteter Werbung, Bot-Schutz von Stock-Seiten umgehen. Pexels vergibt derzeit keine API-Schlüssel.
- Jede Fremddatei nach `material/fotos/` bzw. `material/clips/` mit Quelle und Lizenz in `material/fotos/LIZENZEN.md`.
- Pixabay-Suchbegriffe, die passen: tankstelle / gas station, zapfsäule, großküche / restaurant kitchen, koch, kanal / sewer, gully / manhole, bauarbeiter / construction worker, straßenbau, saugwagen / vacuum truck, baustelle nacht, regen straße nacht, tablet arbeiter, büro planung.

## Werkzeuge (in diesem Repo)

- `node werkzeuge/make-reel.mjs <name>` → `reels/reel-<name>.mp4` + `-cover.jpg`. Neue Reels als weiteren Eintrag in `REELS` anlegen. Vorhandene Reels (Stand 04.11.2026; welche schon liefen oder eingeplant sind, steht in `REDAKTIONSPLAN.md` – nicht erneut posten):
  - **ohne Sprecher, Einsatzclips + Gerät mit echten Screens (Standard ab 05.11.2026, Vorbild für neue):** `spuelblickumtec`, `spuelblickumtec2` (SpülBlick), `schachtblickumtec`, `abscheiderblickumtec`, `abscheider3dumtec`, `abscheider3dumtec2`, `mmseumtec` (alle mit echtem UMTEC-Material; Fotos dafür vorbereitet in `material/umtec/_reel/`) – Helfer `geraet()` legt Handy/Tablet mit Screen über einen Clip, `opt.dunkel`/`opt.weich` dämpfen den Clip dahinter, `opt.verpixeln: [[x, y, b, h]]` (Anteile des Quellbilds) macht Logos/Kennzeichen unkenntlich
  - mit echten Clips + Sprecher (bis 05.11.2026): `abscheiderclip`, `abscheiderblick2` (AbscheiderBlick), `abscheider3dclip` (Abscheider 3D), `spuelblickclip` (SpülBlick), `schachtblickclip` (Schachtblick)
  - mit Fotos/Screens + Sprecher: `mmse` (alle Apps), `abscheiderfoto`, `abscheiderblick`, `abscheider3d`, `spuelblick`, `schachtblick`
  - ältere Schachtblick-Reels ohne Sprecher (stumm, Musik über Metricool): `cinematic`, `aufmass`, `export`, `werbung`; dazu `reels/promo-60s.mp4` (60-s-Werbevideo von Manuel, nicht aus dem Werkzeug)
- **Videoclips (bevorzugt für den Einstieg):** `PIXABAY_KEY=… node werkzeuge/pixabay.mjs --suche "gas station"` (KI-Clips werden ausgefiltert), dann `node werkzeuge/pixabay.mjs <ID> …` lädt nach `material/clips/<ID>.mp4`. Clips nie committen (gitignored, Pixabay verbietet die Weitergabe der Rohdateien); ID, Inhalt und Link in `material/fotos/LIZENZEN.md` eintragen. Die dort schon gelisteten IDs lassen sich in einer neuen Sitzung mit `node werkzeuge/pixabay.mjs <ID> …` wieder laden (sonst fehlen die Clips beim Rendern). Szene `{ clip: <ID>, dauer, opt: { start, quer, zoom, tempo } }`. Beispiel-Reels: `abscheiderclip`, `schachtblickclip`.
- Szene: `{ clip | foto | bild, dauer, opt: { zoom, z0, drift, dreh, quer }, text, textSzenen, ueber, sprich }`. `foto` = Pfad im Repo (`material/fotos/…`) oder Name aus `material/schachtblick/demo/`; Querformat mit `opt.quer` (0…1 = Ausschnitt). Helfer: `text()`, `oben()`, `handyBild()`, `tabletBild()`, `karte()`, `endkarte()`.
- **Sprecher: neue Reels OHNE Sprecher** (Manuel, 05.11.2026: piper klingt künstlich und langweilig, Aussprache teils falsch → Entscheidung „Musik + Text“). Kein `sprich`, dafür schnelle Schnitte (2–2,5 s je Szene), kurze, knackige Texte im Bild und Instagram-Musik über Metricool (`audioConfiguration`, siehe Veröffentlichen). Für SpülBlick: Einsatzclips (Spülfahrzeug, Hochdruck, Schacht, Kolonne bei der Arbeit) und dazwischen Tablet/Handy mit echten SpülBlick-Screens im Bild. piper liest z. B. „Spülblick“ mit kurzem ü – prüfen mit `PiperVoice.phonemize()`, Umschreibung „Spühlblick“ ergibt das lange ü. Bisher: `sprich` wird mit piper vertont (Stimme Thorsten, frei). `PIPER_BIN=<venv>/bin/piper`, Modell `.cache/piper/de_DE-thorsten-high.onnx`. Fehlt beides: `python3 -m venv /tmp/tts && /tmp/tts/bin/pip install piper-tts` und das Modell von huggingface `rhasspy/piper-voices` (de_DE/thorsten/high, `.onnx` + `.onnx.json`) nach `.cache/piper/` laden. Aussprache: „M M S E“, „3 D“, „Isybau“, „Spülblick“, „Abscheiderblick“.
- `--ab <n>`: nur die Szenen ab Nr. n (0-basiert) neu rendern → `reels/reel-<name>-ab<n>.mp4`, z. B. wenn die Clips der vorderen Szenen fehlen. Danach an die alte Datei hängen: Schnitt mitten im Schwarz der `fadeblack`-Überblendung davor (`ffmpeg -i alt.mp4 -vf blackdetect=d=0.05:pix_th=0.06 -an -f null -`), Video und Ton mit `trim`/`atrim` + `concat` (so am 05.11.2026 für `spuelblickclip` gemacht).
- **Trickfilme im Papier-Ausschneide-Look („Früher vs. heute“):** `PIPER_BIN=<venv>/bin/piper node werkzeuge/make-cartoon.mjs <film>` → `reels/cartoon-<film>.mp4`; Filme `schachtblick` (38 s), `abscheiderblick` (46 s, orange Warnschutz, alle Funktionen), `spuelblick` (50 s, 24 Bilder/s, alles fährt/gleitet rein – Manuel 06.11.2026: nichts darf einfach erscheinen). Eigene Figuren, keine Figuren oder Logos aus Serien nachbauen; alte Programme (FA/BA Inspekt, KASPRO) nicht nennen. Bausteine in `werkzeuge/cartoon-basis.js` (Figuren, Requisiten, `rein()`/`federn` für Bewegungen), Szenen je Film in `werkzeuge/cartoon-<film>.js`, Sprechtexte/Geräusche in `FILME` (make-cartoon.mjs), Stimmen piper gepitcht (tief/hoch, für Cartoon passend), Geräusche und Musik synthetisiert, Untertitel eingebrannt; hat eigenen Ton → in Metricool **kein** `audioConfiguration`.
  - **Stimmen der Trickfilme (Manuel, 25.11.2026: piper-Stimmen „Katastrophe“):** Chatterbox Multilingual (MIT, lokal auf der CPU) über `werkzeuge/stimme.py`; Aufruf `CHATTERBOX_PY=<venv>/bin/python node werkzeuge/make-cartoon.mjs <film>` (venv: Python 3.11, `uv pip install chatterbox-tts "setuptools<81" faster-whisper --extra-index-url https://download.pytorch.org/whl/cpu`). Die „Früher“-Hauptfigur (horst/gerd/udo) spricht mit **Manuels eigener Stimme** (`.cache/stimmen/manuel.wav`, nur lokal, **nie ins Repo**), motiviert (`ex: 1.1`) und mit spanischen Einwürfen im Text („Vamos!“, „Caramba!“, „Madre mía“, „amigos“) bei deutscher Aussprache; Nebenfiguren `mann.wav`/`frau.wav` (piper Thorsten/Kerstin als Stimmprobe). Jede Zeile wird bis zu viermal gesprochen und mit faster-whisper gegengehört (Ausgabe „gehört: …“ lesen; Satzanfänge mit hartem Laut wie „Tag“, „Grad“ werden bei `mann` gern verschluckt → Satz mit „Und“/Artikel beginnen, Untertitel bleibt). Aufnahmen liegen in `.cache/stimmen/zeilen/`. Fehlt `.cache/stimmen/manuel.wav` (neuer Container), Manuel um ein neues Sprachmemo (15–30 s) bitten, nicht auf piper zurückfallen.
- **Karussells:** `node werkzeuge/make-karussell.mjs <name>` → `posts/<name>/01.jpg …` (1080 × 1350, echtes Foto aus `material/umtec/_reel/`, kurze Texte, Handy/Tablet/Bericht mit echtem Screen, Endkarte je App). Neue Karussells als Eintrag in `KARUSSELLS`. In Metricool als `type: POST` mit mehreren Bild-URLs.
- `node werkzeuge/make-instagram.mjs [start|ki|kommune|kw44]` → Karussells/Storys nach `posts/instagram/`.
- Vor dem Ausliefern immer Einzelbilder ansehen (`ffmpeg -ss <t> -frames:v 1`): Umbrüche, abgeschnittene Texte, Überlappungen.

## Veröffentlichen (Metricool)

1. Medien nach `reels/`, `posts/`, `storys/` committen und auf `main` pushen. Link: `https://raw.githubusercontent.com/DerBeaker/marketing/main/<pfad>` (vorher mit `curl` prüfen: 200).
2. `createScheduledPost` (oder einen alten Entwurf per `updateScheduledPost` umbauen) mit Brand-ID **7315125**, Zeitzone Europe/Berlin, **`autoPublish: true`, `draft: false`** – nie Entwürfe, so hat Manuel es festgelegt. Cover über `videoThumbnailUrl`.
3. Reels mit Sprecher: **kein** `audioConfiguration`. Stumme Reels: Musik `audioConfiguration.audioId = "280438150848531"`.
4. **Monatslimit:** Der Gratis-Tarif lässt ca. 20 Beiträge pro Monat zu (Oktober 2026: danach Fehler „You have reached your Metricool account limit“). Vor dem Planen die veröffentlichten + geplanten Beiträge des Monats zählen, höchstens 18 einplanen. `getScheduledPosts` zeigt nur, was noch nicht erschienen ist; Erschienenes aus `REDAKTIONSPLAN.md` bzw. den Analytics dazuzählen. Reels vor Storys.
5. Danach `getScheduledPosts` prüfen: alle `PENDING`, `draft: false`, `autoPublish: true`; Fehler der Vortage beheben (neu terminieren).
6. Manuel lädt nichts selbst hoch; fertige Videos zusätzlich per `SendUserFile` schicken. Was Metricool nicht kann (z. B. Link-Sticker in Storys), im Bericht als Handgriff für die Instagram-App nennen.

## Rhythmus und Rotation

Manuel (04.11.2026, ergänzt 06.11.2026): **3 Feed-Termine pro Woche: Montag 18:00, Mittwoch 18:00, Samstag 10:00**, dazu **1 Story pro Woche** (Dienstag oder Donnerstag 18:00). Was schon eingeplant ist, bleibt; nur freie Termine füllen.

- **Format (Manuel, 06.11.2026: nicht nur Reels):** pro Woche 2 Reels + **1 Karussell** (statt eines Reels, z. B. echte Einsatzfotos oder „Früher vs. heute“ als Bilderfolge) + **1 Story** zusätzlich (Trickfilm, kurzer Einsatzclip mit App, Link-Sticker setzt Manuel). Reels ohne Sprecher mit Musik; Trickfilme bringen eigenen Ton mit.
- **Monatslimit beachten:** 4 Beiträge/Woche ≈ 17 im Monat, Grenze 18 – in Monaten mit 5 Wochen eher eine Story weglassen.
- **Gewichtung: nicht Schachtblick-lastig** (Manuel, 04.11.2026; im Oktober lief fast nur Schachtblick). Pro Woche **höchstens 1 Schachtblick-Beitrag**, die anderen Termine gehen an AbscheiderBlick, Abscheider 3D und SpülBlick.
- **Rotation:** jede Woche mindestens ein Abscheider-Beitrag (AbscheiderBlick und Abscheider 3D abwechselnd oder beide), SpülBlick höchstens 1 pro Woche (seit 04.11.2026 online, Ziel: Registrierungen zum Test; immer Einsatz-Clips vom Spülfahrzeug/Kanal mit Tablet oder Handy im Bild; Blickwinkel wechseln: Zettel/WhatsApp abtippen, Karte im Funkloch, Erfassung mit Handschuhen, Bericht fürs Büro, Auftraggeber-Zugang), dazwischen gelegentlich ein MMSE-Überblick über alle Apps. Nicht zweimal hintereinander dieselbe App.
- **Keine Wiederholung:** Themen und Reels, die schon liefen oder eingeplant sind (`REDAKTIONSPLAN.md`), nicht noch einmal; lieber ein neues Reel aus anderen Clips und einem anderen Nutzen.
- Jede Woche vorher Analytics (Reels: Reichweite, Aufrufe, Wiedergabezeit; Follower) ansehen, danach `REDAKTIONSPLAN.md` fortschreiben (Woche eintragen, Status „eingeplant“/„veröffentlicht“, Monatszähler).

## Hashtags

Basis: #MMSESoftware #Abwasser #Entwässerung #Tiefbau
Schachtblick: #Schachtinspektion #Kanalinspektion #ISYBAU #DWAM149 #Schachtblick
AbscheiderBlick / Abscheider 3D: #Abscheider #Fettabscheider #Leichtflüssigkeitsabscheider #Generalinspektion #DIN4040 #DIN1999 #AbscheiderBlick
SpülBlick: #Kanalreinigung #Kanalspülung #Kanalbetrieb #SpülBlick
