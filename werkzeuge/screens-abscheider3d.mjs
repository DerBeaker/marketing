// Frische Screens aus Abscheider 3D (gebaute Einzeldatei in gi-tool/app/3d/index.html): Vorlage wählen, 3D-Ansicht und Längsschnitt fotografieren.
// Aufruf: node werkzeuge/screens-abscheider3d.mjs <name>=<Teil des Vorlagennamens> …   → material/screens/abscheider3d-<name>.jpg und -<name>-schnitt.jpg
// Ohne Argumente: Liste der Vorlagen ausgeben.
import { createRequire } from 'node:module';
import { execSync, spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require(require.resolve('playwright', { paths: [execSync('npm root -g').toString().trim()] }));
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srv = spawn('python3', ['-m', 'http.server', '8377', '--bind', '127.0.0.1'], { cwd: '/home/user/gi-tool/app', stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1200));
const b = await chromium.launch();
try {
  const p = await (await b.newContext({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2, locale: 'de-DE' })).newPage();
  await p.goto('http://127.0.0.1:8377/3d/index.html'); await p.waitForTimeout(2500);
  await p.getByRole('button', { name: /Los geht/ }).click();
  const clip = { x: 360, y: 150, width: 660, height: 684 };
  const auftraege = process.argv.slice(2).map((a) => a.split('='));
  if (!auftraege.length) { await p.locator('button[data-cmd="neu"]').click(); await p.waitForTimeout(500); console.log(await p.locator('dialog[open]').innerText()); }
  for (const [name, vorlage] of auftraege) {
    await p.locator('button[data-cmd="neu"]').click(); await p.waitForTimeout(500);
    await p.locator('dialog[open]').getByText(vorlage, { exact: false }).first().click(); await p.waitForTimeout(800);
    const ja = p.locator('dialog[open]').getByRole('button', { name: /verwerfen|ja|ok|weiter|neu/i }).first();
    if (await ja.isVisible().catch(() => false)) { await ja.click(); await p.waitForTimeout(500); }
    await p.waitForTimeout(4500);
    await p.screenshot({ path: join(root, 'material', 'screens', `abscheider3d-${name}.jpg`), clip, type: 'jpeg', quality: 90 });
    await p.getByText('Schnitt', { exact: true }).first().click(); await p.waitForTimeout(1200);
    await p.screenshot({ path: join(root, 'material', 'screens', `abscheider3d-${name}-schnitt.jpg`), clip: { x: 360, y: 122, width: 660, height: 380 }, type: 'jpeg', quality: 90 });
    await p.getByText('3D-Modell', { exact: true }).first().click(); await p.waitForTimeout(600);
    console.log(name);
  }
} finally { await b.close(); srv.kill(); }
