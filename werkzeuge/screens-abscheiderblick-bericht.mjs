// AbscheiderBlick: Seiten aus Berichten als Bilder (erfundene Musterdaten, liest nur aus /home/user/gi-tool).
// Aufruf: node werkzeuge/screens-abscheiderblick-bericht.mjs <ausgabeordner>  → ueberhoehung-seite.png (Seite mit „Grafik: Überhöhung“), typenschild.png
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
const GI = '/home/user/gi-tool/app/js/';
const { pruefberichtPdf } = await import(GI + 'report/pruefbericht.js');
const { typenschildPdf } = await import(GI + 'report/typenschild.js');
const { schildTeile } = await import(GI + 'fachkern/ersatzschild.js');
const { leereDaten, leereLFA, leereUeberhoehung, autoMaengelAnwenden } = await import(GI + 'fachkern/pruefmodell.js');
const aus = process.argv[2];
const daten = leereDaten('LFA', { nenngroesse: '10', schlammfangL: '2000', einbau: 'erdverlegt' });
daten.bemessung.lfa = { ...leereLFA(), regen: { r: '300', rFrei: '', abzug: '', flaechen: [{ bezeichnung: 'Tankfläche', a: '180', schraeg: null }] } };
daten.bemessung.ueberhoehung = { ...leereUeberhoehung(), speicherL: '1000', warnanlage: false, istZulaufCm: '5', istAblaufCm: '12',
  zylinder: { deckelHalsVolumenL: '50', plattenVolumenL: '100', behaelterDurchmesserMm: '1200', plattenHoeheMm: '100', halsHoeheMm: '100', deckelHoeheMm: '50' } };
daten.bauteile = [{ id: 'b1', art: 'klasse1' }];
daten.erledigt = { ordnung: true, betrieb: true, bemessung: true, wartung: true, zustand: true };
const p = { id: 'p1', typ: 'LFA', art: 'wiederholung', datum: '2026-11-20', status: 'fertig', pruefer: 'Max Mustermann', berichtNr: '2026-0001', daten, befunde: [] };
p.befunde = autoMaengelAnwenden(p).befunde;
const r = pruefberichtPdf({ pruefung: p, anlage: { bezeichnung: 'Musteranlage Tankstelle' }, kunde: { name: 'Muster-Auftraggeber GmbH' }, standort: null, firma: { name: 'Muster Prüfdienst GmbH' }, logoJpeg: null, stichtag: new Date('2026-11-20T00:00:00Z'), naechste: null, fotos: [], nachweise: { 5: [], 7: [] }, stil: null });
const pdf = join(aus, 'bericht.pdf'); writeFileSync(pdf, r.bytes);
const seiten = execFileSync('pdftotext', ['-layout', pdf, '-']).toString().split('\f');
const nr = seiten.findIndex((s) => s.includes('Grafik: Überhöhung')) + 1;
if (nr) execFileSync('pdftoppm', ['-f', String(nr), '-l', String(nr), '-scale-to-x', '1500', '-scale-to-y', '-1', '-png', '-singlefile', pdf, join(aus, 'ueberhoehung-seite')]);
console.log('Überhöhung auf Seite', nr);
const teile = schildTeile('LFA', [{ id: 's', art: 'schlammfang', hersteller: 'Musterhersteller', volumenL: 2000, herstellungsjahr: '2004' }, { id: 'a', art: 'klasse1', hersteller: 'Musterhersteller', nenngroesse: '10', abscheiderinhaltL: 1850, speicherL: 1000, schichtdickeMm: 150, verschluss: true, herstellungsjahr: '2004', material: 'SB' }], { zulassung: 'Z-54.1-000' });
const t = typenschildPdf({ teile, anlageZeile: 'Musteranlage Tankstelle · Beispielweg 1, 12345 Musterstadt', herkunft: 'Angaben aus der Generalinspektion vom 20.11.2026' });
const tp = join(aus, 'typenschild.pdf'); writeFileSync(tp, t.bytes || t);
execFileSync('pdftoppm', ['-f', '1', '-l', '1', '-scale-to-x', '1500', '-scale-to-y', '-1', '-png', '-singlefile', tp, join(aus, 'typenschild')]);
