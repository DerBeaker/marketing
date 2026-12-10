// Trickfilm im Papier-Ausschneide-Look (eigene Figuren, kein Fremdmaterial) mit Stimmen, Geräuschen und Musik.
// Aufruf: PIPER_BIN=<venv>/bin/piper node werkzeuge/make-cartoon.mjs [schachtblick|abscheiderblick]  → reels/cartoon-<film>.mp4 (+ -cover.jpg)
// Szenen in werkzeuge/cartoon-<film>.js (gemeinsame Bausteine in cartoon-basis.js) (SVG, 12 Bilder/s wie beim Legetrick), Stimmen piper (Thorsten) tiefer/höher gepitcht,
// Geräusche und Musik werden hier synthetisiert. Braucht Playwright (global), ffmpeg, piper + Modell in .cache/piper/.
import { createRequire } from 'node:module';
import { execSync, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, readFileSync, writeFileSync, statSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require(require.resolve('playwright', { paths: [execSync('npm root -g').toString().trim()] }));

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'sb-cartoon-'));
const W = 1080, H = 1920, SR = 44100;
const ff = (args) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...args], { stdio: 'inherit' });
const dauer = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());

// ---- Filme: Sprechtexte (Zeit, Figur, gesprochen, Untertitel), Stimmen, Länge, Bilder, Geräusche
const FILM = process.argv[2] || 'schachtblick';
const gi = (n) => `/home/user/gi-tool/app/willkommen/bilder/${n}.webp`;
const FILME = {
  schachtblick: {
    laenge: 38.5, heute: 16.8, cover: 9.0, ende: 34.05,
    bilder: { foto: 'material/schachtblick/bilder/app-foto.jpg', ki: 'material/schachtblick/bilder/app-ki.jpg', befunde: 'material/schachtblick/bilder/app-befunde.jpg' },
    stimmen: { horst: { pitch: 0.8, tempo: 1.05, ref: 'manuel', ex: 1.1, vs: 'A lively middle-aged German man, energetic and funny, warm slightly rough voice, speaks with enthusiasm', vsSeed: 11, vsKlon: true }, jule: { pitch: 1.42, tempo: 1.12, ref: 'frau', ex: 0.8, vs: 'A young German woman, bright, confident and cheerful voice, speaks clearly', vsSeed: 23 } },
    zeilen: [
      [4.3, 'horst', 'Vamos, der Schacht ist auf!'], [6.4, 'horst', 'Zollstock, Kamera und mein Zettel. Olé!'], [8.9, 'horst', 'Ay, caramba, mein Zettel fliegt weg!'], [11.3, 'horst', 'Madre mía, na super.'],
      [12.9, 'horst', 'Und abends darf ich alles abtippen. Fantástico!'], [17.0, 'jule', 'Ich mache ein Foto von oben.'], [19.4, 'jule', 'Die Tiefe messe ich per Laser.'],
      [21.8, 'jule', 'Die KI schlägt vor, ich prüfe. Passt!'], [24.4, 'jule', 'Und weiter zum nächsten Schacht!'],
      [29.2, 'horst', 'Wie, du bist schon fertig?'], [31.3, 'jule', 'Schacht für Schacht, und dann ist Feierabend!'],
    ],
    geraeusche: (G) => { G.motor(0, 2.7); G.pop(3.35); G.klonk(4.75); [6.5, 6.8, 7.1, 7.4, 7.7].forEach((t) => G.klick(t)); G.blitz(8.05); G.wind(8.6, 1.8);
      G.plumps(10.9); G.tippen(13.0, 2.6); G.ding(15.85, 1046); G.ding(15.95, 1568); G.blitz(17.3); G.piu(19.65); G.klick(23.1); G.ding(23.25);
      [25.8, 26.55, 27.3, 28.05].forEach((t, i) => G.ding(t, 1318 + i * 120)); G.regen(28.4, 2.6); G.zisch(28.5); G.posaune(29.9); G.jingle(34.05); },
  },
  abscheiderblick: {
    laenge: 53.5, fps: 24, heute: 21.0, cover: 8.0, ende: 48.0,
    bilder: { dicht: 'material/screens/abscheider3d-dichtheit.jpg', zustand: gi('handy-zustand'), bemessung: gi('handy-bemessung'), bericht: gi('bericht-1'), pc: gi('pc-pruefung') },
    stimmen: { gerd: { pitch: 0.78, tempo: 1.05, ref: 'manuel', ex: 1.1, vs: 'A lively middle-aged German man, energetic and funny, warm slightly rough voice, speaks with enthusiasm', vsSeed: 11, vsKlon: true }, kai: { pitch: 1.22, tempo: 1.12, ref: 'mann', ex: 0.85, cbPitch: 1.06, vs: 'A young German man, relaxed and friendly, clear confident voice', vsSeed: 31 }, jule: { pitch: 1.42, tempo: 1.12, ref: 'frau', ex: 0.8, vs: 'A young German woman, bright, confident and cheerful voice, speaks clearly', vsSeed: 23 } },
    zeilen: [
      [1.0, 'gerd', 'Auf geht es zur Generalinspektion! Zuerst kommt die Dichtheitsprüfung.', 'Vamos, Generalinspektion! Zuerst die Dichtheitsprüfung.'], [5.0, 'gerd', 'Ich hänge die Sonde hinein und schreibe den Pegel auf.'],
      [8.1, 'gerd', 'Zwei Komma vier drei eins. Oder drei vier zwei eins?', '2,431 … oder 3,421?', 3],
      [11.3, 'gerd', 'Dach, Hof, Abläufe und Zapfsäulen, alles muss ich mir merken.'], [15.0, 'gerd', 'Wie groß war noch mal das Dach?'],
      [16.6, 'gerd', 'Und abends tippe ich alles in die Tabelle.'], [18.8, 'gerd', 'Der Akku ist leer. Ay, caramba!', 'Akku leer. Caramba!'],
      [21.6, 'kai', 'Ich hänge die Sonde hinein und trage den Pegel ein. Die Wasserbilanz rechnet die App.', 'Sonde rein, Pegel eintragen. Die Wasserbilanz rechnet die App.'],
      [27.0, 'kai', 'Ich messe mit dem Laser, und es steht direkt in der Bemessung.'], [30.4, 'kai', 'Ich muss mir nichts merken und brauche keinen Zettel.'],
      [33.3, 'kai', 'Die Bemessung kommt mit Rechenweg, die Mängel mit Frist.'], [37.3, 'kai', 'Eine Pause ist gar kein Problem.', 'Pause? Kein Problem.'],
      [39.3, 'kai', 'Auf der Couch mache ich weiter und schließe ab. Fertig!'], [42.8, 'jule', 'Und das Büro hat den Bericht schon.', 'Und das Büro hat den Bericht schon.', 5],
      [45.4, 'gerd', 'Ich suche immer noch die Dachfläche, amigos.'],
    ],
    geraeusche: (G) => { G.motor(0, 2.4); G.bremse(2.3); G.klonk(4.6); G.saugen(5.3, 0.9); G.piu(6.5); G.kritzeln(6.7, 1.0); G.pop(7.4);
      [10.9, 12.0, 13.0, 13.9, 14.8].forEach((t) => G.pop(t)); G.tippen(16.4, 2.2); [18.0, 18.2, 18.4].forEach((t) => G.piu(t)); G.posaune(19.0);
      G.ding(20.05, 1046); G.ding(20.15, 1568); G.motor(21.0, 1.6); G.klonk(21.3); G.bremse(22.5); G.pop(22.6); G.zisch(23.6); G.ding(24.8);
      G.piu(27.2); [27.9, 29.1, 30.3, 31.3, 32.3].forEach((t, i) => G.ding(t, 1175 + i * 120)); G.pop(33.0); G.ding(33.8, 1568); G.pop(35.3);
      G.ding(37.4, 1318); G.motor(38.0, 0.8); G.pop(38.8); G.pop(39.0); [39.7, 40.1, 40.5, 40.9].forEach((t) => G.klick(t)); G.zisch(41.3); G.klonk(41.8);
      G.pop(42.5); G.ding(43.0, 1318); G.ding(43.8, 1568); G.zisch(45.0); G.posaune(46.4); G.jingle(48.0);
      [48.5, 48.72, 48.94, 49.16, 49.38, 49.6, 49.82, 50.04].forEach((t) => G.klick(t)); },
  },
};
FILME.spuelblick = {
  laenge: 49.5, fps: 24, heute: 20.4, cover: 7.5, ende: 44.8,
  bilder: { liste: '/home/user/spuelblick/app/start/bilder/liste-960.webp', grad: '/home/user/spuelblick/app/start/bilder/grad-960.webp', projekte: 'material/screens/spuelblick-projekte.jpg' },
  stimmen: { udo: { pitch: 0.8, tempo: 1.05, ref: 'manuel', ex: 1.1, vs: 'A lively middle-aged German man, energetic and funny, warm slightly rough voice, speaks with enthusiasm', vsSeed: 11, vsKlon: true }, jule: { pitch: 1.42, tempo: 1.12, ref: 'frau', ex: 0.8, vs: 'A young German woman, bright, confident and cheerful voice, speaks clearly', vsSeed: 23 }, kai: { pitch: 1.22, tempo: 1.12, ref: 'mann', ex: 0.85, cbPitch: 1.06, vs: 'A young German man, relaxed and friendly, clear confident voice', vsSeed: 31 }, ag: { pitch: 0.95, tempo: 1.0, ref: 'mann', ex: 0.6, cbPitch: 0.9, vs: 'An older German man, calm, deep and slightly impatient voice', vsSeed: 47 } },
  zeilen: [
    [3.2, 'udo', 'Vamos, wir spülen Haltung zwölf!'],
    [6.3, 'udo', 'Haltung, Länge, De Enn, Gänge und Düse aufschreiben.', 'Haltung, Länge, DN, Gänge, Düse …'],
    [9.85, 'udo', 'Und das mache ich für jede Haltung.'], [12.2, 'udo', 'Ay, caramba, war das dreihundert oder achthundert?', 'Caramba! 300 oder 800?'],
    [15.5, 'jule', 'Welche Haltung ist das? Und wo ist das Foto?'], [18.0, 'ag', 'Wie weit seid ihr denn heute gekommen?'],
    [22.6, 'kai', 'Das Projekt ist offline, die Karte ist drauf.'], [24.6, 'kai', 'Ein Funkloch ist mir völlig egal.'],
    [27.6, 'kai', 'Einfach antippen, ein Foto rein und speichern!'], [31.6, 'kai', 'Ich beende den Tag, und das Aufmaß steht.', 'Tag beenden. Aufmaß steht.'],
    [34.8, 'jule', 'Ich sehe, was draußen läuft, und der Bericht ist nur ein Klick.'], [39.0, 'ag', 'Endlich seh ich selbst, wie weit ihr seid.'],
    [42.4, 'udo', 'Gebt mir auch so ein Ding, amigos!'],
  ],
  geraeusche: (G) => { G.motor(0, 2.6); G.bremse(2.5); G.klonk(2.85); G.saugen(5.0, 0.9); G.wasser(5.8, 5.2); G.kritzeln(6.6, 3.0);
    [9.5, 9.72, 9.94, 10.16, 10.38, 10.6].forEach((t) => G.klick(t)); G.regen(11, 4); G.zisch(12.4);
    [15.3, 15.55, 15.8, 16.05].forEach((t) => G.ding(t, 2093)); G.tippen(15.2, 2.0); G.ring(17.2, 2.0); G.ding(19.45, 1046); G.ding(19.55, 1568);
    G.motor(20.4, 1.6); G.bremse(21.9); G.pop(22.4); G.saugen(23.4, 0.7); G.wasser(24, 7.4); G.pop(24.2);
    [28.3, 28.6, 28.9].forEach((t) => G.klick(t)); [29.4, 29.65, 29.9, 30.15, 30.4, 30.65].forEach((t) => G.blitz(t));
    [31.8, 32.15, 32.5, 32.85, 33.2, 33.55].forEach((t, i) => G.ding(t, 1046 + i * 110)); G.pop(34.5); [35.4, 35.75, 36.1, 36.45].forEach((t) => G.pop(t));
    G.zisch(36.9); G.pop(38.8); G.ding(41.0, 1568); G.pop(43.4); G.ding(43.6); G.jingle(44.8); [45.3, 45.52, 45.74, 45.96, 46.18, 46.4, 46.62, 46.84].forEach((t) => G.klick(t)); },
};
const CFG = FILME[FILM]; if (!CFG) throw new Error(`Unbekannter Film „${FILM}“ (${Object.keys(FILME).join(', ')})`);
const ziel = join(root, 'reels', `cartoon-${FILM}.mp4`);
const LAENGE = CFG.laenge, ZEILEN = CFG.zeilen, STIMME = CFG.stimmen, FPS = CFG.fps || 12;
const PIPER = process.env.PIPER_BIN || 'piper';
const MODELL = process.env.PIPER_MODEL || join(root, '.cache', 'piper', 'de_DE-thorsten-high.onnx');
// Stimmen: mit CHATTERBOX_PY=<venv>/bin/python spricht Chatterbox (werkzeuge/stimme.py; Stimmproben in .cache/stimmen/, je Figur `ref`, Ausdruck `ex`),
// sonst piper (tiefer/höher gepitcht). Die Chatterbox-Zeilen werden in .cache/stimmen/zeilen/ aufbewahrt: gleicher Text = gleiche Aufnahme.
const CB = process.env.CHATTERBOX_PY;
// VoiceStudio (ab 10.12.2026, Manuel: „klingt gut“): VOICESTUDIO_PY=<VoiceStudio>/.venv/bin/python, Dienst auf VOICESTUDIO_URL (Standard 127.0.0.1:3900),
// Modell VoxCPM2. Je Figur eine Stimmbeschreibung `vs` (englisch) und ein fester `vsSeed`; liegt .cache/stimmen/<ref>.wav und hat die Figur `vsKlon`, wird die Stimme geklont.
const VS = process.env.VOICESTUDIO_PY, KI = CB || VS;
const cbDatei = (i) => { const [, wer, text, , seed] = ZEILEN[i], s = STIMME[wer];
  return join(root, '.cache', 'stimmen', 'zeilen', createHash('sha1').update((VS ? ['vs', s.vs, s.vsSeed, s.vsKlon && klon(s) ? 'klon' : ''] : [s.ref, s.ex]).concat([seed || 1, text]).join('|')).digest('hex').slice(0, 16) + '.wav'); };
const klon = (s) => { const f = join(root, '.cache', 'stimmen', s.ref + '.wav'); return existsSync(f) ? f : null; };
if (KI) { const auftrag = join(tmp, 'auftrag.json'); mkdirSync(join(root, '.cache', 'stimmen', 'zeilen'), { recursive: true });
  writeFileSync(auftrag, JSON.stringify(ZEILEN.map(([, wer, text, , seed], i) => ({ text, aus: cbDatei(i), max: ZEILEN[i + 1] ? ZEILEN[i + 1][0] - ZEILEN[i][0] - 0.12 : undefined,
    ...(VS ? { url: process.env.VOICESTUDIO_URL || 'http://127.0.0.1:3900', instruct: STIMME[wer].vs, seed: (STIMME[wer].vsSeed || 1) + (seed || 0), klon: STIMME[wer].vsKlon ? klon(STIMME[wer]) : null }
      : { ref: join(root, '.cache', 'stimmen', STIMME[wer].ref + '.wav'), ex: STIMME[wer].ex, seed: seed || 1 }) }))));
  execFileSync(KI, [join(root, 'werkzeuge', 'stimme.py'), auftrag], { stdio: ['ignore', 'inherit', 'ignore'] }); }
const SPRECHEN = [], UT = [], STIMMEN = [];
ZEILEN.forEach(([t, wer, text, ut], i) => {
  let roh = join(tmp, `z${i}-roh.wav`), { pitch, tempo } = STIMME[wer], rate = 22050; const wav = join(tmp, `z${i}.wav`);
  if (KI) { roh = cbDatei(i); pitch = VS ? 1 : STIMME[wer].cbPitch || 1; tempo = 1; rate = VS ? 48000 : 24000; }
  else execFileSync(PIPER, ['-m', MODELL, '-f', roh, '--length_scale', '0.92'], { input: text.replace(/Spülblick/g, 'Spühlblick'), stdio: ['pipe', 'ignore', 'ignore'] });
  const vertonen = (schneller) => { ff(['-i', roh, '-af', `silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,asetrate=${rate}*${pitch},aresample=${SR},atempo=${(tempo * schneller / pitch).toFixed(4)},highpass=f=90,acompressor=threshold=-18dB:ratio=3,volume=${KI ? 1.5 : 2.4}`, '-ac', '1', wav]); return dauer(wav); };
  let d = vertonen(1), schneller = 1;
  // piper spricht bei jedem Lauf etwas anders lang: passt ein Satz nicht vor den nächsten, wird er (höchstens 30 %) schneller gesprochen
  const naechste = ZEILEN[i + 1]?.[0];
  if (naechste && t + d > naechste - 0.12) { schneller = Math.min(1.3, d / (naechste - 0.12 - t)); d = vertonen(schneller); }
  SPRECHEN.push({ wer, a: t, e: t + d - 0.1 }); UT.push({ a: t - 0.1, e: t + d + 0.35, text: ut || text }); STIMMEN.push({ wav, t });
  console.log(`   ${t.toFixed(1)}s ${wer}: „${text}“ ${d.toFixed(2)} s${schneller > 1 ? ` (×${schneller.toFixed(2)} schneller)` : ''}${naechste && t + d > naechste ? '  ⚠ überlappt' : ''}`);
});

// ---- Geräusche und Musik (mono, 44,1 kHz) direkt berechnet
const N = Math.ceil(LAENGE * SR), bett = new Float32Array(N);
const add = (start, d, fn, vol = 1) => { const a = Math.floor(start * SR), n = Math.floor(d * SR); for (let i = 0; i < n && a + i < N; i++) bett[a + i] += fn(i / SR, i) * vol; };
let rs = 1; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647) * 2 - 1;
const tp = (f) => { let y = 0; return (x) => (y += f * (x - y)); };
const sq = (p) => (p % 1 < 0.5 ? 1 : -1), tri = (p) => 1 - 4 * Math.abs((p % 1) - 0.5), saw = (p) => 2 * (p % 1) - 1;
const note = (start, f, d, wave = Math.sin, vol = 0.2, att = 0.01) => add(start, d, (t) => (wave === Math.sin ? Math.sin(2 * Math.PI * f * t) : wave(f * t)) * Math.min(1, t / att) * Math.exp(-3 * t / d), vol);
const G = {
  motor: (a, d) => { const lp = tp(0.04); add(a, d, (t) => lp(rnd()) * (0.6 + 0.4 * sq(9 * t)) * 3, 0.5); },
  klonk: (a) => { [523, 1187, 1973, 2741].forEach((f, i) => note(a, f, 0.5 - i * 0.08, Math.sin, 0.18)); add(a, 0.05, () => rnd(), 0.3); },
  klick: (a) => add(a, 0.03, (t) => rnd() * Math.exp(-t * 200), 0.5),
  blitz: (a) => { G.klick(a); add(a, 0.45, (t) => Math.sin(2 * Math.PI * (3000 + 6000 * t) * t) * Math.exp(-t * 6), 0.08); },
  wind: (a, d) => { const lp = tp(0.03); add(a, d, (t) => lp(rnd()) * Math.sin(Math.PI * t / d) * 4, 0.35); },
  plumps: (a) => { add(a, 0.25, (t) => Math.sin(2 * Math.PI * (600 - 1800 * t) * t) * Math.exp(-t * 8), 0.35); const lp = tp(0.3); add(a + 0.2, 0.4, (t) => lp(rnd()) * Math.exp(-t * 9), 0.5); },
  tippen: (a, d) => { for (let t = 0; t < d; t += 0.11 + Math.abs(rnd()) * 0.08) G.klick(a + t); },
  ding: (a, f = 1318) => { note(a, f, 0.9, Math.sin, 0.22); note(a, f * 2, 0.6, Math.sin, 0.08); },
  piu: (a) => add(a, 0.28, (t) => sq((1900 - 3500 * t) * t) * Math.exp(-t * 6), 0.06),
  pop: (a) => add(a, 0.12, (t) => Math.sin(2 * Math.PI * (200 + 1400 * t) * t) * Math.exp(-t * 25), 0.4),
  regen: (a, d) => { const lp = tp(0.5); add(a, d, () => lp(rnd()), 0.18); },
  zisch: (a) => { const lp = tp(0.6); add(a, 0.5, (t) => lp(rnd()) * Math.sin(Math.PI * t / 0.5), 0.35); },
  posaune: (a) => [392, 370, 349, 311].forEach((f, i) => add(a + i * 0.42, i === 3 ? 1.1 : 0.4, (t) => saw((f + (i === 3 ? 6 * Math.sin(2 * Math.PI * 6 * t) : 0)) * t) * Math.min(1, t / 0.03) * (i === 3 ? Math.exp(-t * 1.5) : 1), 0.09)),
  bremse: (a) => add(a, 0.5, (t) => Math.sin(2 * Math.PI * (2600 - 900 * t) * t) * Math.exp(-t * 4), 0.06),
  wasser: (a, d) => { let y = 0; add(a, d, () => { const x = rnd(); const h = x - y; y = x; return h; }, 0.12); },
  kritzeln: (a, d) => { for (let t = 0; t < d; t += 0.18) { const lp = tp(0.5); add(a + t, 0.12, (u) => lp(rnd()) * Math.sin(Math.PI * u / 0.12), 0.25); } },
  ring: (a, d) => { for (let t = 0; t < d; t += 0.5) [440, 480].forEach((f) => note(a + t, f, 0.4, Math.sin, 0.08, 0.005)); },
  saugen: (a, d) => { const lp = tp(0.08); add(a, d, (t) => lp(rnd()) * (0.7 + 0.3 * Math.sin(2 * Math.PI * 1.3 * t)) * 2.2 * Math.min(1, t / 0.4, (d - t) / 0.4), 0.22); },
  jingle: (a) => [523, 659, 784, 1046].forEach((f, i) => { note(a + i * 0.13, f, 0.6, tri, 0.18); }),
};
// Musik: früher eine müde Tuba, heute ein flotter Takt
[65.4, 49, 55, 49, 65.4, 49, 58.3, 49].forEach((f, i) => { for (let r = 0; r < 3; r++) { const s = i * 0.66 + r * 5.28; if (s < CFG.heute - 1.2) note(s, f, 0.6, tri, 0.08, 0.04); } });
for (let b = 0; CFG.heute + b * 0.25 < CFG.ende; b++) {
  const s = CFG.heute + b * 0.25, takt = Math.floor(b / 8) % 4, grund = [130.8, 174.6, 196, 130.8][takt];
  if (b % 2 === 0) note(s, grund / 2, 0.22, tri, 0.07, 0.005);
  if (b % 2 === 1) [1, 1.26, 1.5].forEach((v) => note(s, grund * 2 * v, 0.18, tri, 0.018, 0.003));
  add(s, 0.03, (t) => rnd() * Math.exp(-t * 120), 0.03);
}
CFG.geraeusche(G);
const wav = (f, daten) => { const b = Buffer.alloc(44 + daten.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + daten.length * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(daten.length * 2, 40); daten.forEach((v, i) => b.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(v * 22000))), 44 + i * 2)); writeFileSync(f, b); };
wav(join(tmp, 'bett.wav'), bett);

// ---- Bilder rendern
const bild = (p) => { const pf = p.startsWith('/') ? p : join(root, p); return `data:image/${pf.endsWith('.webp') ? 'webp' : 'jpeg'};base64,${readFileSync(pf).toString('base64')}`; };
const BILD = Object.fromEntries(Object.entries(CFG.bilder).map(([k, v]) => [k, bild(v)]));
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: W, height: H } })).newPage();
await page.setContent(`<!doctype html><meta charset="utf-8"><style>*{margin:0}body{background:#000}svg{display:block;font-family:'Liberation Sans','DejaVu Sans',sans-serif}</style>
  <svg id="s" xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"></svg>`);
await page.evaluate(([b, s, u]) => { window.BILD = b; window.SPRECHEN = s; window.UT = u; }, [BILD, SPRECHEN, UT]);
await page.addScriptTag({ path: join(root, 'werkzeuge', 'cartoon-basis.js') });
await page.addScriptTag({ path: join(root, 'werkzeuge', `cartoon-${FILM}.js`) });
const n = Math.round(LAENGE * FPS);
for (let f = 0; f < n; f++) {
  await page.evaluate(([t, ff_]) => window.zeichne(t, ff_), [f / FPS, f]);
  await page.screenshot({ path: join(tmp, `f${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 90 });
}
await browser.close();

// ---- Schnitt: 12 Bilder/s → 30 Bilder/s, Ton mischen
const eing = ['-framerate', String(FPS), '-i', join(tmp, 'f%04d.jpg'), '-i', join(tmp, 'bett.wav')];
let fil = '';
STIMMEN.forEach((s, i) => { eing.push('-i', s.wav); const ms = Math.round(s.t * 1000); fil += `[${i + 2}:a]adelay=${ms}|${ms}[v${i}];`; });
fil += `[1:a]volume=0.9[b];[b]${STIMMEN.map((_, i) => `[v${i}]`).join('')}amix=inputs=${STIMMEN.length + 1}:normalize=0:duration=first,afade=t=out:st=${LAENGE - 0.8}:d=0.8,loudnorm=I=-15:TP=-1.5,aresample=${SR}[a]`;
ff([...eing, '-filter_complex', fil, '-map', '0:v', '-map', '[a]', '-vf', `fps=30,format=yuv420p`, '-c:v', 'libx264', '-crf', '20', '-preset', 'slow',
  '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-t', String(LAENGE), '-movflags', '+faststart', ziel]);
ff(['-ss', String(CFG.cover), '-i', ziel, '-frames:v', '1', '-q:v', '2', join(root, 'reels', `cartoon-${FILM}-cover.jpg`)]);
rmSync(tmp, { recursive: true, force: true });
console.log(`   reels/cartoon-${FILM}.mp4  ${LAENGE} s  ${Math.round(statSync(ziel).size / 1024)} KB`);
