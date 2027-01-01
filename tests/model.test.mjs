import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const { ratingOf, chipSpec, gpuFactor } = new Function(`${read('src/model.js')};return { ratingOf, chipSpec, gpuFactor };`)();
const catalog = JSON.parse(read('data/catalog.json'));

test('todos los chips del catálogo tienen nota de CPU y de gráfica', () => {
  for (const [name, chip] of Object.entries(catalog.chips)) {
    const r = ratingOf(chip);
    assert.ok(r && r.sc > 100 && r.mc > r.sc, name);
    // Sin datos fiables de la gráfica se deja vacía y el móvil no sale en esa tabla
    if (chip.gpu) assert.ok(r.gpu > 20, name); else assert.equal(r.gpu, null, name);
  }
});
test('todos los móviles apuntan a un chip del catálogo y no se repiten', () => {
  const ids = new Set();
  for (const d of catalog.devices) {
    assert.ok(catalog.chips[d.c], `${d.n}: ${d.c}`);
    assert.ok(!ids.has(d.id), d.id); ids.add(d.id);
  }
});
test('el catálogo solo guarda datos de ficha, ninguna puntuación', () => {
  const ok = new Set(['id', 'n', 'b', 'c', 'y', 'codes', 'scr', 'slug', 'g', 'add']);
  for (const d of catalog.devices) for (const k of Object.keys(d)) assert.ok(ok.has(k), `${d.n}: ${k}`);
  for (const c of Object.values(catalog.chips)) assert.deepEqual(Object.keys(c), ['cpu', 'gpu']);
});
test('cada generación supera a la anterior', () => {
  const chain = l => l.map(n => ratingOf(catalog.chips[n]));
  for (const l of [['Snapdragon 8 Gen 2', 'Snapdragon 8 Gen 3', 'Snapdragon 8 Elite', 'Snapdragon 8 Elite Gen 5', 'Snapdragon 8 Elite Extreme Gen 6'],
    ['A15 Bionic', 'A16 Bionic', 'A17 Pro', 'A18 Pro', 'A19 Pro', 'A20 Pro'], ['Tensor G2', 'Tensor G3', 'Tensor G4', 'Tensor G5', 'Tensor G6']]) {
    const r = chain(l);
    for (let i = 1; i < r.length; i++) for (const k of ['sc', 'mc', 'gpu']) assert.ok(r[i][k] > r[i - 1][k], `${l[i]} ${k}`);
  }
});
test('un chip nuevo se entiende a partir de su ficha en TechAPI', () => {
  assert.deepEqual(chipSpec({ name: 'MediaTek Dimensity 9400', cpu_config: { architecture: '1x Cortex-X925 + 3x X4 + 4x A720', clocks_ghz: [3.62, 3.3, 2.4] }, gpu_name: 'Immortalis-G925 MC12', gpu_clock_mhz: 1612 }),
    { cpu: '1xX925@3.62+3xX4@3.3+4xA720@2.4', gpu: 'Mali-G925 MC12@1.612' });
  assert.equal(chipSpec({ name: 'Qualcomm Snapdragon 8 Elite Gen 7', cpu_config: { architecture: '2x Oryon Prime + 6x Oryon Performance', clocks_ghz: [5.4, 4.2] }, gpu_name: 'Adreno 860', gpu_clock_mhz: 1500 }).cpu, '2xORYON4P@5.4+6xORYON4M@4.2');
  assert.equal(chipSpec({ name: 'Apple A21 Pro', cpu_config: { performance: 2, efficiency: 4, architecture: 'Apple custom', clocks_ghz: [5.1, 2.8] }, gpu_name: 'Apple GPU (7-core)', gpu_cores: 7, gpu_clock_mhz: 1700 }).gpu, 'Apple 7@1.7');
});
test('los Kirin de Huawei se entienden y quedan en orden', () => {
  assert.deepEqual(chipSpec({ name: 'HiSilicon Kirin 9050 Pro', cpu_config: { architecture: '1x Taishan Big + 2x Taishan Mid + 4x Taishan Mid + 2x Taishan Little', clocks_ghz: [3.1, 2.7, 2.2, 1.7] }, gpu_name: 'HiSilicon Maleoon 955', gpu_clock_mhz: 1050 }),
    { cpu: '1xTS-BIG@3.1+2xTS-MID@2.7+4xTS-MID@2.2+2xTS-LITTLE@1.7', gpu: 'Maleoon 955@1.05' });
  const r = ['Kirin 9020', 'Kirin 9030', 'Kirin 9030 Pro', 'Kirin 9035', 'Kirin 9050 Pro'].map(n => ratingOf(catalog.chips[n]));
  for (let i = 1; i < r.length; i++) assert.ok(r[i].mc > r[i - 1].mc && r[i].sc >= r[i - 1].sc, String(i));
});
test('una ficha que no se entiende no produce nota', () => {
  for (const d of [{}, { name: 'X', cpu_config: null }, { name: 'Chip Raro', cpu_config: { architecture: '1x Nucleo Grande + 3x Nucleo Medio + 4x Nucleo Chico', clocks_ghz: [2.7, 2.3, 1.7] } }, { name: 'T606', cpu_config: { architecture: '(2+6)', clocks_ghz: [1.6] } }]) assert.equal(chipSpec(d), null);
  assert.equal(ratingOf({ cpu: '8xZ99@3' }), null);
});
test('la gráfica se reconoce tal como la nombra el navegador', () => {
  assert.equal(gpuFactor('Adreno (TM) 840'), 1);
  assert.equal(gpuFactor('Mali-G925-Immortalis MC12'), 0.62);
  assert.equal(gpuFactor('Samsung Xclipse 960'), 1.7);
  assert.equal(gpuFactor('Apple GPU'), 1);
});
