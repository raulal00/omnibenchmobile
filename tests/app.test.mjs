// Prueba la página ya generada en un Chrome real, con datos de TechAPI simulados.
// CHROME_PATH indica qué navegador usar.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';

const exe = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
const page = new URL('../index.html', import.meta.url).href;
const opts = { skip: !exe && 'No se encuentra Chrome: define CHROME_PATH' };
let browser;
before(async () => { if (exe) browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] }); });
after(() => browser && browser.close());

const day = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const phone = (slug, name, brand, soc, extra = {}) => ({ slug, base_model_slug: slug, name, brand, soc, release_date: day(-3), verified: true, model_numbers: [], ...extra });
const PHONES = [phone('galaxy-s99-ultra', 'Galaxy S99 Ultra', 'samsung', 'snapdragon-8-elite-gen-9', { model_numbers: ['SM-S999B/DS'] }),
  phone('raro', 'Vivo Raro', 'vivo', 'chip-raro'), phone('mal', 'Oppo <img src=x onerror=PWN=1>', 'oppo', 'chip-raro'), phone('rumor', 'Galaxy Rumor', 'samsung', 'chip-raro', { verified: false })];
const SOCS = {
  'snapdragon-8-elite-gen-9': { slug: 'snapdragon-8-elite-gen-9', name: 'Snapdragon 8 Elite Gen 9', manufacturer: 'qualcomm', release_date: '2026-10-01', cpu_config: { architecture: '2x Oryon Prime + 6x Oryon Performance', clocks_ghz: [5.6, 4.4] }, gpu_name: 'Adreno 860', gpu_clock_mhz: 1500 },
  'chip-raro': { slug: 'chip-raro', name: 'Chip Raro', manufacturer: 'otro', release_date: '2026-10-01' }
};
function techApi(url) {
  const p = url.split('/v1/')[1];
  if (p === 'index.json') return { data_version: 'futuro' };
  if (p === 'smartphones/search.json') { const f = ['slug', 'name', 'brand', 'year', 'base_model_slug', 'soc']; return { fields: f, rows: PHONES.map(d => f.map(k => (k === 'year' ? +d.release_date.slice(0, 4) : d[k]))) }; }
  if (p && p.startsWith('smartphones/')) { const d = PHONES.find(x => x.slug === p.split('/')[1]); return { ...d, soc: { slug: d.soc, name: SOCS[d.soc].name } }; }
  return SOCS[p ? p.split('/')[1] : url.split('/').pop().replace('.json', '')];
}
async function open(online, init = '') {
  const cx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, acceptDownloads: true, userAgent: 'Mozilla/5.0 (Linux; Android 16; SM-S999B) AppleWebKit/537.36 Chrome/146 Mobile Safari/537.36' });
  const pg = await cx.newPage(); pg.errors = []; pg.on('pageerror', e => pg.errors.push(String(e)));
  await pg.route('**/*', r => {
    const u = r.request().url();
    if (/^(file|blob|data):/.test(u)) return r.continue();
    const b = online && /TechAPI/.test(u) ? techApi(u) : null;
    return b ? r.fulfill({ json: b, headers: { 'access-control-allow-origin': '*' } }) : r.abort();
  });
  await pg.addInitScript(`localStorage.ob8_perm='1';${init}`);
  return pg;
}

test('sin conexión: abre, muestra el catálogo y no falla', opts, async () => {
  const pg = await open(false); await pg.goto(page); await pg.waitForTimeout(1500);
  assert.match(await pg.innerText('#sync-label'), /181 móviles/);
  await pg.click('[data-view=compare]'); assert.ok(await pg.locator('[data-dev]').count() >= 4);
  assert.deepEqual(pg.errors, []);
});
test('añade móviles nuevos, calcula su nota y descarta rumores', opts, async () => {
  const pg = await open(true); await pg.goto(page);
  await pg.waitForFunction("(localStorage.ob7_sync||'').includes('ok')"); await pg.waitForTimeout(300);
  assert.match(await pg.innerText('#sync-label'), /184 móviles/);
  assert.equal(await pg.innerText('#hw-name'), 'Galaxy S99 Ultra');
  const c = JSON.parse(await pg.evaluate('localStorage.ob7_refdb'));
  await pg.click('[data-view=compare]'); await pg.click('[data-cat=news]'); assert.match(await pg.innerText('#leaderboard'), /Vivo Raro\s+Nuevo|vivo Raro\s+Nuevo/i);
  assert.equal(c.chips['Snapdragon 8 Elite Gen 9'].cpu, '2xORYON4P@5.6+6xORYON4M@4.4');
  assert.ok(!c.devices.some(d => /Rumor/.test(d.n))); assert.equal(await pg.evaluate('window.PWN'), undefined);
  await pg.click('[data-view=compare]'); await pg.click('[data-cat=multi]');
  await pg.fill('#comp-q', 'S99'); assert.match(await pg.innerText('[data-dev]'), /^1\s/);
  await pg.fill('#comp-q', 'raro'); assert.match(await pg.innerText('#leaderboard'), /sin nota/);
  await pg.click('#btn-settings');
  const [dl] = await Promise.all([pg.waitForEvent('download'), pg.click('#set-save')]);
  // La copia descargada se abre sin red y conserva el móvil nuevo
  const copy = join(mkdtempSync(join(tmpdir(), 'omnibench-')), 'copia.html'); await dl.saveAs(copy); await pg.context().close();
  const off = await open(false); await off.goto(pathToFileURL(copy).href); await off.waitForTimeout(1200);
  assert.match(await off.innerText('#sync-label'), /184 móviles/); assert.equal(await off.innerText('#hw-name'), 'Galaxy S99 Ultra');
  assert.deepEqual(off.errors, []); await off.context().close();
  assert.deepEqual(pg.errors, []);
});
test('una versión nueva de la página manda sobre el catálogo guardado', opts, async () => {
  const old = { v: 2, ver: 'x', updatedAt: day(0), checkedAt: day(0), chips: { 'Snapdragon 8 Elite': { cpu: '8xA53@1', gpu: '' }, 'Chip Mío': { cpu: '2xA78@2.5+6xA55@2', gpu: 'Mali-G57 MC2@0.9' } },
    devices: [{ id: 'pocof7ultra-t', n: 'POCO F7 Ultra', b: 'Xiaomi', c: 'Snapdragon 8 Elite', y: 2025, add: day(-1) }, { id: 'extra-t', n: 'Extra 1', b: 'Honor', c: 'Chip Mío', y: 2026, add: day(-1) },
      ...Array.from({ length: 25 }, (_, i) => ({ id: `r${i}`, n: `Relleno ${i}`, b: 'Honor', c: 'Chip Mío', y: 2024 }))] };
  const pg = await open(false, `localStorage.ob7_refdb=${JSON.stringify(JSON.stringify(old))};localStorage.ob7_mydevice='"pocof7ultra-t"';`);
  await pg.goto(page); await pg.waitForTimeout(800);
  assert.match(await pg.innerText('#sync-label'), /207 móviles/); assert.equal(await pg.innerText('#hw-name'), 'Poco F7 Ultra');
  await pg.click('[data-view=compare]'); await pg.fill('#comp-q', 'F7 Ultra');
  assert.equal(await pg.locator('[data-dev]').count(), 1); assert.match(await pg.innerText('[data-dev]'), /6\d\d · 6\d\d|6\d\d · 7\d\d/);
  assert.deepEqual(pg.errors, []);
});
test('agrupa los móviles que comparten chip y muestra la lista al tocar', opts, async () => {
  const pg = await open(false); await pg.goto(page); await pg.waitForTimeout(800);
  await pg.click('[data-view=compare]'); await pg.click('[data-cat=multi]');
  const chips = await pg.locator('[data-dev]').evaluateAll(l => l.map(b => b.querySelector('.block.text-\\[11px\\]').textContent.split(' · ')[0]));
  assert.equal(new Set(chips).size, chips.length, chips.join());
  await pg.locator('[data-dev^="chip:Snapdragon 8 Elite Gen 5"]').click();
  assert.match(await pg.innerText('#modal-sub'), /^\d+ móviles/);
  await pg.locator('#modal-body [data-dev]', { hasText: 'Galaxy S26 Ultra' }).click();
  assert.equal(await pg.innerText('#modal-title'), 'Galaxy S26 Ultra');
  await pg.click('#modal-body [data-mine]'); await pg.click('[data-cat=multi]');
  assert.match(await pg.innerText('#leaderboard'), /Galaxy S26 Ultra\s+Tu modelo/);
  assert.deepEqual(pg.errors, []);
});
test('ejecuta la prueba completa y coloca el móvil en la tabla', { ...opts, timeout: 120000 }, async () => {
  const pg = await open(false); await pg.goto(page); await pg.waitForTimeout(800);
  await pg.click('#btn-start');
  await pg.waitForFunction("document.querySelector('#stage-go') && !document.querySelector('#stage-go').classList.contains('hidden')", null, { timeout: 100000 });
  assert.ok(+(await pg.innerText('#score-val')).replace(/\D/g, '') > 0);
  assert.equal(await pg.evaluate("document.querySelector('#wave-canvas').parentElement.classList.contains('hidden')"), false);
  await pg.click('#stage-go'); assert.equal(await pg.locator('[aria-current=true][data-dev]').count(), 1);
  const cells = await pg.locator('[data-dev] > span:last-child').allInnerTexts();
  const v = cells.map(t => t.split('·').map(x => +x.replace(/\D/g, ''))).map(([a, b]) => a * b);
  for (let i = 1; i < v.length; i++) assert.ok(v[i] <= v[i - 1] * 1.01, `orden: ${cells}`);
  assert.deepEqual(pg.errors, []);
});
test('no hay restos de puntuaciones ajenas ni peticiones inesperadas', opts, async () => {
  const html = readFileSync(fileURLToPath(page), 'utf8');
  assert.doesNotMatch(html, /geekbench|antutu/i);
  const hosts = new Set([...html.matchAll(/https:\/\/([a-z0-9.-]+)/g)].map(m => m[1]));
  assert.deepEqual([...hosts].sort(), ['creativecommons.org', 'gettechapi.github.io', 'github.com', 'raulal00.github.io', 'raw.githubusercontent.com', 'speed.cloudflare.com']);
});
