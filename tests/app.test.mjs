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
async function open(online, init = '', first = false) {
  const cx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, acceptDownloads: true, userAgent: 'Mozilla/5.0 (Linux; Android 16; SM-S999B) AppleWebKit/537.36 Chrome/146 Mobile Safari/537.36' });
  const pg = await cx.newPage(); pg.errors = []; pg.on('pageerror', e => pg.errors.push(String(e)));
  await pg.route('**/*', r => {
    const u = r.request().url();
    if (/^(file|blob|data):/.test(u)) return r.continue();
    const b = online && /TechAPI/.test(u) ? techApi(u) : null;
    return b ? r.fulfill({ json: b, headers: { 'access-control-allow-origin': '*' } }) : r.abort();
  });
  await pg.addInitScript(`${first ? '' : "localStorage.ob8_perm='1';"}${init}`);
  return pg;
}

test('sin conexión: abre, muestra el catálogo y no falla', opts, async () => {
  const pg = await open(false); await pg.goto(page); await pg.waitForTimeout(1500);
  assert.match(await pg.innerText('#sync-label'), /250 móviles/);
  await pg.click('[data-view=compare]'); assert.ok(await pg.locator('[data-dev]').count() >= 4);
  assert.deepEqual(pg.errors, []);
});
test('añade móviles nuevos, calcula su nota y descarta rumores', opts, async () => {
  const pg = await open(true); await pg.goto(page);
  await pg.waitForFunction("(localStorage.ob7_sync||'').includes('ok')"); await pg.waitForTimeout(300);
  assert.match(await pg.innerText('#sync-label'), /253 móviles/);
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
  assert.match(await off.innerText('#sync-label'), /253 móviles/); assert.equal(await off.innerText('#hw-name'), 'Galaxy S99 Ultra');
  assert.deepEqual(off.errors, []); await off.context().close();
  assert.deepEqual(pg.errors, []);
});
test('una versión nueva de la página manda sobre el catálogo guardado', opts, async () => {
  const old = { v: 2, ver: 'x', updatedAt: day(0), checkedAt: day(0), chips: { 'Snapdragon 8 Elite': { cpu: '8xA53@1', gpu: '' }, 'Chip Mío': { cpu: '2xA78@2.5+6xA55@2', gpu: 'Mali-G57 MC2@0.9' } },
    devices: [{ id: 'pocof7ultra-t', n: 'POCO F7 Ultra', b: 'Xiaomi', c: 'Snapdragon 8 Elite', y: 2025, add: day(-1) }, { id: 'extra-t', n: 'Extra 1', b: 'Honor', c: 'Chip Mío', y: 2026, add: day(-1) },
      ...Array.from({ length: 25 }, (_, i) => ({ id: `r${i}`, n: `Relleno ${i}`, b: 'Honor', c: 'Chip Mío', y: 2024 }))] };
  const pg = await open(false, `localStorage.ob7_refdb=${JSON.stringify(JSON.stringify(old))};localStorage.ob7_mydevice='"pocof7ultra-t"';`);
  await pg.goto(page); await pg.waitForTimeout(800);
  assert.match(await pg.innerText('#sync-label'), /276 móviles/); assert.equal(await pg.innerText('#hw-name'), 'Poco F7 Ultra');
  await pg.click('[data-view=compare]'); await pg.fill('#comp-q', 'F7 Ultra');
  assert.equal(await pg.locator('[data-dev]').count(), 1); assert.match(await pg.innerText('[data-dev]'), /\s6\d\d$/);
  assert.deepEqual(pg.errors, []);
});
test('agrupa los móviles que comparten chip y muestra la lista al tocar', opts, async () => {
  const pg = await open(false); await pg.goto(page); await pg.waitForTimeout(800);
  await pg.click('[data-view=compare]'); await pg.click('[data-cat=multi]');
  const chips = await pg.locator('[data-dev]').evaluateAll(l => l.map(b => b.querySelector('.block.text-\\[11px\\]').textContent.split(' · ')[0]));
  assert.equal(new Set(chips).size, chips.length, chips.join());
  await pg.locator('[data-dev^="chip:Snapdragon 8 Elite Gen 5|"]').click();
  assert.match(await pg.innerText('#modal-sub'), /^\d+ móviles/);
  await pg.locator('#modal-body [data-dev]', { hasText: 'Galaxy S26 Ultra' }).click();
  assert.equal(await pg.innerText('#modal-title'), 'Galaxy S26 Ultra');
  await pg.click('#modal-body [data-mine]'); await pg.click('[data-cat=multi]');
  assert.match(await pg.innerText('#leaderboard'), /Galaxy S26 Ultra\s+Tu modelo/);
  assert.deepEqual(pg.errors, []);
});
test('primera visita: un toque empieza la prueba y la bienvenida no vuelve a salir', { ...opts, timeout: 60000 }, async () => {
  const pg = await open(false, '', true); await pg.goto(page);
  await pg.waitForSelector('#hi-lite'); assert.equal(await pg.locator('#modal-body button').count(), 2);
  await pg.click('#hi-lite'); await pg.waitForTimeout(300);
  assert.equal(await pg.isVisible('#btn-stop'), true); assert.equal(await pg.isVisible('#modal-backdrop'), false);
  assert.equal(await pg.getAttribute('#sw-optical', 'aria-checked'), 'false'); assert.equal(await pg.getAttribute('#sw-mic', 'aria-checked'), 'false');
  await pg.click('#btn-stop'); await pg.waitForTimeout(600); await pg.reload(); await pg.waitForTimeout(1200);
  assert.equal(await pg.isVisible('#modal-backdrop'), false); assert.deepEqual(pg.errors, []);
});
test('ejecuta la prueba completa y coloca el móvil en la tabla', { ...opts, timeout: 120000 }, async () => {
  const pg = await open(false); await pg.goto(page); await pg.waitForTimeout(800);
  await pg.click('#btn-start');
  await pg.waitForFunction("document.querySelector('#stage-go') && !document.querySelector('#stage-go').classList.contains('hidden')", null, { timeout: 100000 });
  assert.ok(+(await pg.innerText('#score-val')).replace(/\D/g, '') > 0);
  assert.equal(await pg.evaluate("document.querySelector('#wave-canvas').parentElement.classList.contains('hidden')"), false);
  assert.match(await pg.innerText('#stage-title'), /^(Más rápido que \d+ de \d+ móviles|El más (rápido|lento) de la lista)$/);
  await pg.click('#stage-go'); assert.equal(await pg.locator('[aria-current=true][data-dev]').count(), 1);
  const cells = await pg.locator('[data-dev] > span:last-child').allInnerTexts();
  const v = cells.map(t => +t.replace(/\D/g, '')); assert.ok(cells.every(t => /^[\d.]+$/.test(t)), cells.join());
  for (let i = 1; i < v.length; i++) assert.ok(v[i] <= v[i - 1], `orden: ${cells}`);
  assert.deepEqual(pg.errors, []);
});
test('revisión guiada: colores, zonas táctiles, altavoces y salida a medias', opts, async () => {
  const pg = await open(false); await pg.goto(page); await pg.waitForTimeout(600);
  await pg.click('[data-view=lab]');
  const saved = () => pg.evaluate("JSON.parse(localStorage.ob9_check||'{}')");
  // Píxeles: seis toques y respuesta
  await pg.click('[data-check=pixels]'); await pg.waitForTimeout(400);
  for (let i = 0; i < 6; i++) { assert.equal(await pg.isVisible('#check-stage'), true); await pg.mouse.click(200, 300); await pg.waitForTimeout(40); }
  await pg.click('#ask-yes'); assert.equal((await saved()).pixels.ok, true);
  // Zonas: se pinta entera y se cierra sola
  await pg.click('[data-check=zones]'); await pg.waitForTimeout(500);
  const { w, h } = await pg.evaluate('({w:innerWidth,h:innerHeight})');
  await pg.mouse.move(4, 4); await pg.mouse.down();
  for (let y = 4, dir = 1; y < h + 20; y += 24, dir = -dir) { const yy = Math.min(y, h - 3); for (let k = 0; k <= 16; k++) await pg.mouse.move(dir > 0 ? 3 + (w - 6) * k / 16 : w - 3 - (w - 6) * k / 16, yy); if (!await pg.isVisible('#check-stage')) break; }
  await pg.mouse.up(); assert.equal(await pg.isVisible('#check-stage'), false); assert.equal((await saved()).zones.ok, true);
  // Zonas a medias: pregunta y puede marcarse como problema
  await pg.click('[data-check=zones]'); await pg.waitForTimeout(500); await pg.mouse.move(50, 50); await pg.mouse.down(); await pg.mouse.move(150, 50); await pg.mouse.up();
  await pg.click('#check-end'); assert.match(await pg.innerText('#modal-sub'), /^Has pintado el \d %$/); await pg.click('#ask-no');
  assert.equal((await saved()).zones.ok, false);
  // Con poco pintado no vale decir que está bien
  await pg.click('[data-check=zones]'); await pg.waitForTimeout(500); await pg.mouse.move(50, 50); await pg.mouse.down(); await pg.mouse.move(150, 50); await pg.mouse.up();
  await pg.click('#check-end'); await pg.click('#ask-yes'); assert.equal((await saved()).zones.ok, false); assert.match(await pg.innerText('#lab-check'), /1 problema/);
  await pg.click('[data-check=speakers]'); await pg.click('#ask-yes'); assert.equal((await saved()).speakers.ok, true);
  // Cerrar a mitad de «Repetir todo» no encadena el resto ni cambia lo guardado
  const before = JSON.stringify(await saved());
  await pg.click('[data-act=checks]'); await pg.waitForTimeout(300); await pg.keyboard.press('Escape'); await pg.waitForTimeout(500);
  assert.equal(await pg.isVisible('#check-stage'), false); assert.equal(await pg.isVisible('#modal-backdrop'), false); assert.equal(JSON.stringify(await saved()), before);
  assert.equal(await pg.evaluate("document.querySelector('main').inert"), false);
  await pg.click('[data-act=check-clear]'); assert.deepEqual(await saved(), {});
  assert.deepEqual(pg.errors, []);
});
test('compara dos móviles y el botón Atrás cierra la ventana', opts, async () => {
  const pg = await open(false); await pg.goto(page); await pg.waitForTimeout(600);
  await pg.click('[data-view=compare]'); await pg.fill('#comp-q', 'Galaxy S24 Ultra'); await pg.click('[data-dev]');
  await pg.click('#modal-body [data-with]'); await pg.fill('#pick-q', 'iPhone 16 Pro Max'); await pg.click('#pick-list button');
  assert.equal(await pg.innerText('#modal-title'), 'Galaxy S24 Ultra y iPhone 16 Pro Max'); assert.match(await pg.innerText('#modal-body'), /iPhone 16 Pro Max debería rendir un \d+\s% más/);
  assert.equal(await pg.locator('#modal-body', { hasText: 'No comparable entre iPhone y Android' }).count(), 1);
  await pg.click('#modal-body [data-with]'); await pg.fill('#pick-q', 'Galaxy S24+'); await pg.click('#pick-list button >> nth=0');
  await pg.goBack().catch(() => {}); await pg.waitForTimeout(200);
  assert.equal(await pg.isVisible('#modal-backdrop'), false); assert.equal(await pg.isVisible('#view-compare'), true); assert.match(pg.url(), /index\.html$/);
  assert.equal(await pg.evaluate('localStorage.ob7_mydevice||null'), null);
  assert.deepEqual(pg.errors, []);
});
test('la evolución compara con la prueba anterior y avisa si va mucho más lento', opts, async () => {
  const now = Date.now(), run = k => ({ cpuSingle: { raw: 2700 * k }, cpuMulti: { raw: 16000 * k }, gpu: { raw: 2500 * k }, ram: { raw: 18 * k }, storage: { raw: 200 * k }, ai: { raw: 2300 * k, kind: 'gpu' } });
  const last = run(0.7); for (const r of Object.values(last)) r.metrics = { primary: 'x' };
  const hist = [{ rev: 3, t: now, mode: 'quick', raws: run(0.7), d: null }, { rev: 3, t: now - 5e6, mode: 'quick', raws: run(1), d: null }, { rev: 3, t: now - 9e6, mode: 'quick', raws: { cpuSingle: { raw: 9000 } }, d: null }];
  const pg = await open(false, `localStorage.ob7_last=${JSON.stringify(JSON.stringify({ rev: 3, t: now, mode: 'quick', results: last, device: null }))};localStorage.ob7_history=${JSON.stringify(JSON.stringify(hist))};`);
  await pg.goto(page); await pg.waitForTimeout(600);
  assert.match(await pg.innerText('#stage-sub'), /−3\d\s% que la prueba anterior/);
  await pg.click('#stage-go'); await pg.click('#comp-place'); const t = await pg.innerText('#modal-body');
  assert.match(t, /Tus últimas pruebas/); assert.match(t, /más lento que en tu mejor prueba/);
  assert.deepEqual(pg.errors, []);
});
test('no hay restos de puntuaciones ajenas ni peticiones inesperadas', opts, async () => {
  const html = readFileSync(fileURLToPath(page), 'utf8');
  assert.doesNotMatch(html, /geekbench|antutu/i);
  const hosts = new Set([...html.matchAll(/https:\/\/([a-z0-9.-]+)/g)].map(m => m[1]));
  assert.deepEqual([...hosts].sort(), ['creativecommons.org', 'gettechapi.github.io', 'github.com', 'raulal00.github.io', 'raw.githubusercontent.com', 'speed.cloudflare.com']);
});
