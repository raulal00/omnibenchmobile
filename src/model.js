/* =====================================================================
 * MODELO: DE LA FICHA TÉCNICA DE UN CHIP A LO QUE DEBERÍA DAR EN ESTA PRUEBA
 * =====================================================================
 * El catálogo solo guarda datos de ficha (núcleos, frecuencias y gráfica). Las notas se calculan aquí.
 * CORES: Mops/s de esta prueba por GHz. GPUS: operaciones de 32 bits por ciclo (por núcleo si «n» es true)
 * y «f», cuánto de esa cifra teórica se nota en gráficos reales frente a una Adreno 840.
 * Son coeficientes redondeados y orientativos, uno por arquitectura. Se ajustaron comparando el modelo con
 * resultados públicos de móviles conocidos; aquí no se guarda ninguno de esos resultados. */
const CORES = {
  A20P: 780, A19P: 710, A18P: 680, A17P: 645, A16P: 640, A15P: 620, A20E: 360, A19E: 335, A18E: 310, A17E: 290, A16E: 280, A15E: 270,
  ORYON4P: 610, ORYON4M: 520, ORYON3P: 575, ORYON3M: 470, ORYON2P: 445, ORYON2M: 370,
  'C2-ULTRA': 610, 'C2-PREMIUM': 560, 'C2-PRO': 420, 'C1-ULTRA': 530, 'C1-PREMIUM': 500, 'C1-PRO': 390, 'C1-NANO': 170,
  X925: 480, X4: 440, X3: 430, X2: 405, X1: 400, A730: 400, A725: 385, A720: 365, A715: 325, A710: 315, A78: 330, A77: 300, A76: 270, A75: 220, A73: 190,
  'TS-BIG': 370, 'TS-MID': 400, 'TS-LITTLE': 150, // Kirin: los núcleos medios ganan por llevar dos hilos
  A530: 160, A520: 150, A510: 135, A55: 110, A53: 90
};
const GPUS = [
  [/adreno.*\b850/, 3072, 1.05], [/adreno.*\b84\d/, 3072, 1], [/adreno.*\b83\d/, 3072, 0.94], [/adreno.*\b82\d/, 2048, 0.9], [/adreno.*\b81\d/, 512, 0.9],
  [/adreno.*\b8[5-9]\d/, 3072, 1.05], [/adreno.*\b750/, 3072, 0.87], [/adreno.*\b740/, 3072, 0.84], [/adreno.*\b735/, 1536, 0.85], [/adreno.*\b732/, 1536, 0.8],
  [/adreno.*\b730/, 2048, 0.72], [/adreno.*\b725/, 2048, 0.85], [/adreno.*\b72\d/, 1024, 0.8], [/adreno.*\b71\d/, 512, 0.7], [/adreno.*\b6[4-9]\d/, 1024, 0.7], [/adreno.*\b61\d/, 256, 0.7],
  [/xclipse.*\b96\d/, 2048, 1.7], [/xclipse.*\b9[4-9]\d/, 1792, 1.2], [/xclipse.*\b9\d\d/, 768, 1.2], [/xclipse.*\b5[4-9]\d/, 512, 1], [/xclipse.*\b5\d\d/, 256, 1.4],
  [/\bg[1-4]\b|g720|g725|g925/, 256, 0.62, true], [/g[67]15|g625/, 256, 0.7, true], [/g[67]10/, 128, 1, true], [/g(57|68|7[678])/, 64, 1.1, true], [/g5[12]/, 48, 1, true],
  [/maleoon 9[3-9]\d/, 3072, 0.52], [/maleoon/, 2048, 0.52],
  [/(?:dxt|cxtp?|bxm|bxt)-\d+-(\d+)/, 0, 0.9], [/apple/, 256, 1, true]
];
const gpuRule = name => { const s = String(name || '').toLowerCase().replace(/\(tm\)|_/g, ' '); return GPUS.find(([re]) => re.test(s)) || null; };
const gpuFactor = name => { const r = gpuRule(name); return r ? r[2] : 1; };
// «Mali-G925 MC12@1.612» → GFLOPS equivalentes
function gpuPower(spec) {
  const m = /^(.+)@([\d.]+)$/.exec(spec || ''); if (!m) return null;
  const r = gpuRule(m[1]); if (!r) return null;
  const s = m[1].toLowerCase(), per = r[1] || +r[0].exec(s)[1];
  const n = r[3] ? +(/(?:mc|mp|apple )(\d+)/.exec(s) || [0, 0])[1] : 1;
  return n ? per * n * +m[2] * r[2] : null;
}
const CORE_RE = /(\d+)x([A-Z0-9-]+)@([\d.]+)/g;
// Con más núcleos no se gana en proporción: mismo exponente para el catálogo y para lo medido
const multiOf = (single, total) => single * Math.pow(Math.max(1, total / single), 0.72);
function ratingOf(chip, gpuSpec) {
  const cores = [...String(chip && chip.cpu || '').matchAll(CORE_RE)].map(([, n, k, f]) => ({ n: +n, v: (CORES[k] || NaN) * +f }));
  const top = Math.max(...cores.map(c => c.v)), sum = cores.reduce((s, c) => s + c.n * c.v, 0), g = gpuPower(gpuSpec || chip && chip.gpu);
  if (!cores.length || !(sum > 0)) return null;
  return { sc: Math.round(top), mc: Math.round(multiOf(top, sum)), gpu: g ? Math.round(g) : null };
}

/* Ficha de un chip nuevo a partir de TechAPI. Si el texto no se entiende con seguridad, devuelve null y el
 * móvil entra «sin nota»: mejor un hueco que una cifra inventada. */
function coreName(txt, chip, first) {
  const s = txt.toUpperCase().replace(/CORTEX|ARM|KRYO/g, ' '), apple = /^A(\d+)\b/.exec(chip);
  if (apple) { const n = Math.min(20, +apple[1]); return n >= 15 ? `A${n}${first ? 'P' : 'E'}` : null; }
  if (/ORYON|PHOENIX/.test(s)) {
    const g = +(/GEN\s*(\d+)/i.exec(chip) || [0, 0])[1], v = g >= 6 ? 4 : g >= 5 ? 3 : 2;
    return `ORYON${v}${first ? 'P' : 'M'}`;
  }
  if (/TAI ?SHAN/.test(s)) return /LITTLE/.test(s) ? 'TS-LITTLE' : first && !/MID/.test(s) ? 'TS-BIG' : 'TS-MID';
  const c = /\bC(\d)-(ULTRA|PREMIUM|PRO|NANO)/.exec(s);
  if (c) return CORES[`C${c[1]}-${c[2]}`] ? c[0] : CORES[`C2-${c[2]}`] ? `C2-${c[2]}` : `C1-${c[2]}`;
  const m = /\b([AX]\d{1,3})\b/.exec(s);
  return m && CORES[m[1]] ? m[1] : null;
}
function chipSpec(d) {
  const name = String(d.name || d.slug || '').replace(/^(Qualcomm|MediaTek|Samsung|Apple|Google|HiSilicon)\s+/i, ''), c = d.cpu_config || {};
  const arch = String(c.architecture || ''), hz = (c.clocks_ghz || []).map(Number).filter(f => f > 0.5 && f < 8);
  let groups = [...arch.matchAll(/(\d+)\s*x\s+([^+()]+)/gi)].map(m => ({ n: +m[1], t: m[2] }));
  if (!groups.length && c.performance > 0 && c.efficiency > 0 && /oryon|apple/i.test(arch)) groups = [{ n: c.performance, t: arch }, { n: c.efficiency, t: arch }];
  if (!groups.length && /^(\D*)?all[ -]cortex/i.test(arch)) {
    const s = /\((\d+(?:\+\d+)+)\)/.exec(arch); if (s) groups = s[1].split('+').map(n => ({ n: +n, t: arch }));
  }
  if (!groups.length || !hz.length || groups.length > 5) return null;
  // Hay fichas con más grupos que frecuencias: los núcleos pequeños sin dato se cuentan a un 65 % del último
  const cpu = groups.map((g, i) => { const k = coreName(g.t, name, i === 0); return k && g.n > 0 && g.n < 13 ? `${g.n}x${k}@${i < hz.length ? hz[i] : +(hz[hz.length - 1] * 0.65).toFixed(2)}` : null; });
  if (cpu.includes(null)) return null;
  const total = groups.reduce((s, g) => s + g.n, 0); if (total < 4 || total > 12) return null;
  let gpu = String(d.gpu_name || '').replace(/ARM |Immortalis|IMG |Imagination |Qualcomm |HiSilicon /gi, m => (/immort/i.test(m) ? 'Mali' : '')).replace(/[^\w .-]/g, ' ').replace(/\s+/g, ' ').trim();
  const n = +(/(?:MC|MP)\s?(\d+)/i.exec(gpu) || [0, d.gpu_cores || 0])[1], f = +d.gpu_clock_mhz / 1000;
  if (/apple/i.test(gpu)) gpu = `Apple ${n}`; else if (/mali|\bG\d/i.test(gpu) && n) gpu = `${gpu.replace(/\s*(MC|MP)\s?\d+.*/i, '')} MC${n}`;
  gpu = f > 0.2 && f < 4 && gpuPower(`${gpu}@${f}`) ? `${gpu.slice(0, 30)}@${f}` : '';
  return { cpu: cpu.join('+'), gpu };
}
