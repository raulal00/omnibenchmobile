(() => {
  'use strict';
  // Copia intacta de este archivo, para poder guardarlo ya actualizado
  const SOURCE = document.documentElement.outerHTML;

  /* =====================================================================
   * 1. ICONOGRAFÍA VECTORIAL, CONSTANTES Y CATÁLOGO DE REFERENCIA
   * ===================================================================== */
  const ICONS = {
    speaker: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4zM15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    vibra: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="4" width="8" height="16" rx="1.5"/><path d="M4.5 9v6M2 11v2M19.500 9v6M22 11v2"/></svg>',
    tilt: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="4" width="10" height="16" rx="2" transform="rotate(18 12 12)"/><path d="M3 8a10 10 0 0 0 0 8M21 8a10 10 0 0 1 0 8"/></svg>',
    plug: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 5 13h6l-1 9 8-11h-6z"/></svg>',
    cpuSingle: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
    cpuMulti:  '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    gpu:       '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    ram:       '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10v4M10 10v4M14 10v4M18 10v4"/></svg>',
    storage:   '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    ai:        '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',
    display:   '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    network:   '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    camera:    '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    mic:       '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
    touch:     '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>',
    sensors:   '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
  };

  const KEYS = {
    THEME: 'ob7_theme',
    HISTORY: 'ob7_history',
    REF_DB: 'ob7_refdb',
    OPTS: 'ob8_opts',
    STRESS_CFG: 'ob7_stress_cfg',
    CHECK: 'ob9_check'
  };
  /* El catálogo viaja dentro del archivo (<script id="seed">). Al abrirse, la app busca móviles nuevos
   * en una base abierta y guarda el resultado en el navegador; siempre gana la copia más reciente. */
  const SEED = JSON.parse(document.getElementById('seed').textContent);

  // Versión de los núcleos de medida: los resultados de otra versión no son comparables y se descartan.
  const REV = 3, VERSION = '1.5';
  // flag = valor bruto que equivale a 1000 puntos (gama alta actual). La CPU usa la mediana del Top 10 del catálogo.
  const PERF = { entry: 0.22, mid: 0.38, high: 0.62, flagship: 1, desktop: 1.3 };
  const HWIO = { entry: 0.5, mid: 0.7, high: 0.9, flagship: 1, desktop: 1.1 };
  const TESTS = [
    { id: 'cpuSingle', name: 'CPU · Un núcleo',    short: 'CPU',  icon: 'cpuSingle', group: 'core', w: 22, unit: 'Mops/s',  dec: 0, tiers: PERF, desc: 'Lo rápido que va una sola tarea: abrir una app, cargar una web, responder al toque.' },
    { id: 'cpuMulti',  name: 'CPU · Multinúcleo',  short: 'CPU multi',  icon: 'cpuMulti',  group: 'core', w: 22, unit: 'Mops/s',  dec: 0, tiers: PERF, desc: 'Todos los núcleos trabajando a la vez: exportar vídeo, editar fotos, varias apps.' },
    { id: 'gpu',       name: 'Gráficos 3D',        short: 'Gráficos',     icon: 'gpu',       group: 'core', w: 26, unit: 'GFLOPS',  dec: 0, tiers: PERF, desc: 'La fuerza de la gráfica, la que usan los juegos. No la limitan los Hz de la pantalla.' },
    { id: 'ram',       name: 'Memoria RAM',        short: 'Memoria',     icon: 'ram',       group: 'core', w: 8, unit: 'GB/s',    dec: 1, flag: 20,  tiers: PERF, desc: 'Lo rápido que se mueven los datos por la memoria.' },
    { id: 'storage',   name: 'Almacenamiento',     short: 'Disco',   icon: 'storage',   group: 'core', w: 5,  unit: 'MB/s',    dec: 0, flag: 260, tiers: PERF, desc: 'Lo rápido que guarda y lee datos desde el navegador. Una app instalada puede ir más rápido.' },
    { id: 'ai',        name: 'Inteligencia artificial', short: 'IA', icon: 'ai',       group: 'core', w: 9,  unit: 'GFLOPS',  dec: 0, tiers: PERF, desc: 'Hace funcionar una red neuronal en la gráfica, como las apps de foto. El navegador no deja usar el chip de IA dedicado.' },
    { id: 'display',   name: 'Pantalla',           short: 'Pantalla',icon: 'display',   group: 'io',   w: 4,  unit: 'Hz',      dec: 0, flag: 120, tiers: { entry: 0.5, mid: 0.75, high: 1, flagship: 1, desktop: 1.2 }, desc: 'Cuántas imágenes por segundo muestra de verdad, su resolución y su color.' },
    { id: 'network',   name: 'Red',                short: 'Red',     icon: 'network',   group: 'io',   w: 0,  unit: 'Mbps',    dec: 0, flag: 200, tiers: { entry: 0.12, mid: 0.3, high: 0.6, flagship: 1, desktop: 1.2 }, desc: 'La velocidad de tu conexión ahora mismo. No cuenta para la nota.' },
    { id: 'camera',    name: 'Cámara',             short: 'Cámara',  icon: 'camera',    group: 'io',   w: 1,  unit: 'MP vídeo',dec: 1, flag: 8.3, tiers: HWIO, desc: 'Resolución, fluidez, lentes y flash de la cámara.' },
    { id: 'mic',       name: 'Altavoz y micro',    short: 'Sonido',     icon: 'mic',       group: 'io',   w: 1,  unit: 'dB',      dec: 0, flag: 50,  tiers: HWIO, desc: 'Suenan cuatro pitidos y se mira si el micrófono los oye bien. Sube el volumen.' },
    { id: 'touch',     name: 'Táctil',             short: 'Táctil',  icon: 'touch',     group: 'io',   w: 1,  unit: 'Hz',      dec: 0, flag: 120, tiers: HWIO, desc: 'Lo a menudo que la pantalla lee tu dedo y cuántos dedos reconoce.' },
    { id: 'sensors',   name: 'Audio y sensores',   short: 'Sensores',   icon: 'sensors',   group: 'io',   w: 1,  unit: '× RT',    dec: 0, flag: 400, tiers: PERF, desc: 'Sonido, batería, vibración y sensores de movimiento.' }
  ];
  const TEST = Object.fromEntries(TESTS.map(t => [t.id, t]));
  // Parte de la potencia teórica de la gráfica que una página web llega a usar: sombreadores y red neuronal.
  const REACH = { vulkan: { gpu: 0.7, ai: 0.65 }, metal: { gpu: 0.7, ai: 0.7 } };

/*MODEL*/

  const TIER_LONG = { entry: 'de entrada', mid: 'media', high: 'alta', flagship: 'más alta', desktop: 'de ordenador' };
  const TIER_NAMES = { entry: 'Entrada', mid: 'Media', high: 'Alta', flagship: 'Tope de gama', desktop: 'Pro / PC' };

  /* ---------- Utilidades ---------- */
  function loadStore(k, def) {
    try { const v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); } catch (e) { return def; }
  }
  function saveStore(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  const $ = id => document.getElementById(id);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function fmt(n, d = 0) {
    if (!Number.isFinite(n)) return '—';
    return n.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: n >= 10000 });
  }
  function fmtTime(sec) {
    const s = Math.max(0, Math.round(sec));
    return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
  }
  function fmtDate(iso) {
    const d = parseDay(iso);
    return d ? d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  }
  function parseDay(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function daysSince(iso) {
    const d = parseDay(iso);
    return d ? Math.max(0, Math.floor((Date.now() - d.getTime()) / 864e5)) : 9999;
  }
  function median(arr) {
    const a = arr.filter(Number.isFinite).sort((x, y) => x - y);
    if (!a.length) return NaN;
    const m = a.length >> 1;
    return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
  }
  function quantile(arr, q) {
    const a = arr.filter(Number.isFinite).sort((x, y) => x - y);
    return a.length ? a[Math.min(a.length - 1, Math.floor(q * a.length))] : NaN;
  }
  const fmtFlops = g => !(g > 0) ? '—' : g >= 1000 ? `${fmt(g / 1000, 2)} TFLOPS` : `${fmt(g, g < 100 ? 1 : 0)} GFLOPS`;
  function withTimeout(p, ms, fallback) {
    let t;
    return Promise.race([p, new Promise(r => { t = setTimeout(() => r(fallback), ms); })]).finally(() => clearTimeout(t));
  }
  function copyText(txt) {
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.cssText = 'position:fixed;opacity:0;top:0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    if (!ok && navigator.clipboard) { navigator.clipboard.writeText(txt).catch(() => {}); ok = true; }
    return ok;
  }

  /* ---------- Catálogo ---------- */
  // La marca forma parte de la clave: «OnePlus 15» y «Xiaomi 15» son móviles distintos
  const phoneKey = (s, b) => `${String(b).toUpperCase()}:` + String(s).toUpperCase().replace(/^(SAMSUNG|GOOGLE|XIAOMI|ONEPLUS|OPPO|VIVO|HONOR|MOTOROLA|SONY|NOTHING|ASUS|REALME|HUAWEI|ZTE|HMD|TECNO|INFINIX)\s+/, '').replace(/\b[45]G\b/g, '').replace(/PLUS/g, '+').replace(/[^A-Z0-9+]/g, '');
  // Todo lo que llega de fuera se valida: un catálogo dañado nunca sustituye al bueno.
  function cleanCatalog(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.devices) || !raw.chips || typeof raw.chips !== 'object' || !parseDay(raw.updatedAt)) return null;
    const chips = {}, seen = new Set(), devices = [];
    for (const [k, c] of Object.entries(raw.chips).slice(0, 600)) {
      const cpu = String(c && c.cpu || ''), gpu = String(c && c.gpu || '').slice(0, 48);
      if (k.length <= 50 && /^[\dA-Zx@.+-]{5,120}$/.test(cpu) && ratingOf({ cpu, gpu })) chips[k] = { cpu, gpu };
    }
    for (const d of raw.devices.slice(0, 1500)) {
      if (!d || typeof d !== 'object') continue;
      const n = String(d.n || '').trim().slice(0, 60), id = String(d.id || n).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 70);
      if (!n || seen.has(id)) continue;
      seen.add(id);
      const b = String(d.b || '').slice(0, 24), c = String(d.c || '').slice(0, 50), g = /^[\w .@-]{5,48}$/.test(d.g || '') ? d.g : '';
      const r = Object.hasOwn(chips, c) ? ratingOf(chips[c], g) : null, y = +d.y;
      devices.push({
        id, n, b, c, g, y: y > 2000 && y < 2200 ? Math.round(y) : 0, slug: String(d.slug || '').replace(/[^a-z0-9-]/g, '').slice(0, 80),
        codes: (Array.isArray(d.codes) ? d.codes : []).map(x => String(x).toUpperCase().slice(0, 24)).filter(x => x.length > 3),
        scr: typeof d.scr === 'string' ? d.scr.slice(0, 12) : '', add: parseDay(d.add) ? d.add.slice(0, 10) : '',
        est: r ? '' : 'none', api: b === 'Apple' ? 'metal' : 'vulkan', sc: r && r.sc, mc: r && r.mc, gpu: r && r.gpu, ai: r && r.gpu, cpu: r ? Math.sqrt(r.sc * r.mc) : 0
      });
    }
    if (devices.filter(d => d.cpu).length < 20) return null;
    devices.sort((a, b) => b.cpu - a.cpu || b.y - a.y || a.n.localeCompare(b.n));
    return {
      v: 2, ver: String(raw.ver || '').slice(0, 40), updatedAt: raw.updatedAt.slice(0, 10),
      checkedAt: parseDay(raw.checkedAt) ? raw.checkedAt.slice(0, 10) : raw.updatedAt.slice(0, 10),
      source: String(raw.source || '').slice(0, 80), chips, devices
    };
  }
  // Se guardan solo datos de ficha; las notas se recalculan siempre
  const packCatalog = c => ({ ...c, devices: c.devices.map(({ id, n, b, c: chip, y, g, slug, codes, scr, add }) => JSON.parse(JSON.stringify({ id, n, b, c: chip, y, g: g || undefined, slug: slug || undefined, codes: codes.length ? codes : undefined, scr: scr || undefined, add: add || undefined }))) });
  const seedCatalog = cleanCatalog(SEED);
  let catalog = seedCatalog;
  let catalogOrigin = 'incrustado';
  const moved = {}; // identificadores de móviles que antes venían de la actualización y ahora trae el archivo
  let flags = null;
  // Gama alta actual = mediana de los cinco chips más rápidos del catálogo. Sube sola cuando entran chips nuevos.
  function rebuildFlags() {
    const chips = [...new Map(catalog.devices.map(d => [`${d.c}|${d.g}`, d])).values()];
    const top = (k, api) => median(chips.filter(d => d[k] && (!api || d.api === api)).map(d => d[k]).sort((a, b) => b - a).slice(0, 5));
    flags = { sc: top('sc'), mc: top('mc'), cpu: 0, gpu: { metal: top('gpu', 'metal'), vulkan: top('gpu', 'vulkan') } };
    flags.cpu = Math.sqrt(flags.sc * flags.mc); flags.ai = flags.gpu;
  }
  // Cualquier valor del catálogo o medido, en puntos: 1000 = gama alta actual
  const pts = (k, d) => (d && d[k] ? Math.round(1000 * d[k] / (k === 'gpu' || k === 'ai' ? flags[k][d.api] : flags[k])) : null);
  {
    // Lo guardado en el navegador completa el catálogo del archivo, nunca lo tapa: si se publica una versión
    // nueva de la página, sus fichas mandan y los móviles que ya había traído la actualización se conservan
    const cached = cleanCatalog(loadStore(KEYS.REF_DB, null));
    if (cached) {
      const own = new Map(catalog.devices.map(d => [phoneKey(d.n, d.b), d.id])), late = (a, b) => (a > b ? a : b);
      const extra = cached.devices.filter(d => { const id = own.get(phoneKey(d.n, d.b)); if (id && id !== d.id) moved[d.id] = id; return !id; });
      const both = cleanCatalog({ ...cached, updatedAt: late(cached.updatedAt, catalog.updatedAt), checkedAt: late(cached.checkedAt, catalog.checkedAt), source: catalog.source, chips: { ...cached.chips, ...catalog.chips }, devices: [...catalog.devices, ...extra] });
      if (both) { catalog = both; catalogOrigin = 'guardado'; }
    }
    rebuildFlags();
  }
  const rawOpts = loadStore(KEYS.OPTS, { camera: true, mic: true });
  const savedOpts = (rawOpts && typeof rawOpts === 'object') ? rawOpts : { camera: true, mic: true };
  const rawStress = loadStore(KEYS.STRESS_CFG, null);
  const savedStress = (rawStress && typeof rawStress === 'object' && rawStress.parts)
    ? {
        seconds: Math.max(10, Math.min(3600, parseInt(rawStress.seconds, 10) || 60)),
        endless: !!rawStress.endless,
        parts: {
          cpu: !!rawStress.parts.cpu,
          gpu: !!rawStress.parts.gpu,
          ram: !!rawStress.parts.ram,
          ufs: !!rawStress.parts.ufs
        }
      }
    : { seconds: 60, endless: false, parts: { cpu: true, gpu: true, ram: false, ufs: false } };
  if (!savedStress.parts.cpu && !savedStress.parts.gpu && !savedStress.parts.ram && !savedStress.parts.ufs) {
    savedStress.parts.cpu = true;
  }

  const state = {
    view: 'bench',
    mode: 'quick',
    running: false,
    aborted: false,
    optCamera: savedOpts.camera !== false,
    optMic: savedOpts.mic !== false,
    hw: {},
    myDevice: (id => moved[id] || id)(loadStore('ob7_mydevice', null)),
    media: null,
    pgroup: 'core',
    labTab: 'check',
    cat: 'similar',
    page: -1,
    query: '',
    gpuApi: '',
    lastRun: null,
    lastStress: null,
    stressCfg: savedStress,
    stressSeries: [],
    stressViewChart: false,
    pressureState: null,
    wave: [],
    waveTemp: [],
    waveRefLine: null,
    labTouchResult: null,
    labMicResult: null,
    labCamResult: null
  };
  /* =====================================================================
   * 2. PUNTUACIÓN: SIEMPRE RELATIVA AL CATÁLOGO ACTUAL
   * ===================================================================== */
  const myApi = () => (myDevice() ? myDevice().api : state.hw.ios ? 'metal' : 'vulkan');
  const estMulti = (rawS, rawM) => multiOf(rawS, Math.max(rawS, rawM));
  // La potencia medida se lleva a la misma unidad que el catálogo: GFLOPS equivalentes de una Adreno 840
  const myGpuFactor = () => { const d = myDevice(), c = d && catalog.chips[d.c]; return gpuFactor(d && d.g || c && c.gpu || state.hw.gpuName); };
  const estGpu = raw => raw / REACH[myApi()].gpu * myGpuFactor();
  // Sin gráficos solo hay dato de CPU: 2,9 GFLOPS equivalen a la gama alta
  const estAi = r => (r.kind === 'gpu' ? r.raw / REACH[myApi()].ai * myGpuFactor() : flags.ai[myApi()] * r.raw / 2.9);
  function scoreOf(id, results) {
    const r = results && results[id];
    if (!r || !(r.raw > 0) || r.noScore) return null;
    if (id === 'cpuSingle') return 1000 * r.raw / flags.sc;
    if (id === 'cpuMulti') {
      const s = results.cpuSingle && results.cpuSingle.raw > 0 ? results.cpuSingle.raw : r.raw / Math.max(1, (state.hw.cores || 8) * 0.65);
      return 1000 * estMulti(s, r.raw) / flags.mc;
    }
    if (id === 'gpu') return 1000 * estGpu(r.raw) / flags.gpu[myApi()];
    if (id === 'ai') return 1000 * estAi(r) / flags.ai[myApi()];
    return 1000 * r.raw / TEST[id].flag;
  }
  function indexOf(results, group) {
    let s = 0, w = 0;
    TESTS.forEach(t => {
      if (group && t.group !== group) return;
      const v = scoreOf(t.id, results);
      if (v && t.w) { s += Math.log(v) * t.w; w += t.w; }
    });
    return w ? Math.round(Math.exp(s / w)) : null;
  }
  function deviceById(id) { return id ? catalog.devices.find(d => d.id === id) || null : null; }
  const myDevice = () => deviceById(state.myDevice);
  // El móvil probado, como una fila más de las tablas: sus cifras medidas pasadas a la escala del catálogo.
  const ME = '__medido';
  function measured() {
    const run = state.lastRun, r = run && run.results, ok = k => r && r[k] && r[k].raw > 0;
    if (!ok('cpuSingle') && !ok('gpu') && !ok('ai')) return null;
    const d = myDevice(), api = myApi();
    const sc = ok('cpuSingle') ? Math.round(r.cpuSingle.raw) : null;
    const mc = sc && ok('cpuMulti') ? Math.round(estMulti(r.cpuSingle.raw, r.cpuMulti.raw)) : null;
    const g = ok('gpu') ? estGpu(r.gpu.raw) : 0, ai = ok('ai') && r.ai.kind === 'gpu' ? Math.round(estAi(r.ai)) : null;
    const generic = state.hw.ios ? 'Tu iPhone' : state.hw.mobile === false ? 'Tu equipo' : 'Tu móvil';
    return { id: ME, me: true, n: d ? `Tu ${d.n}` : generic, b: '', c: d ? d.c : state.hw.model || state.hw.gpuName || '', y: 0, est: '', src: '', add: '', codes: [],
      sc, mc, gpu: g > 0 ? Math.round(g) : null, api, ai, cpu: sc && mc ? Math.sqrt(sc * mc) : 0, t: run.t, mode: run.mode };
  }
  // Android e iPhone usan motores gráficos distintos: cada familia tiene su clasificación de GPU y de IA
  const byApi = key => key === 'gpu' || key === 'ai';
  // Puesto en una tabla: cuántos móviles quedan por delante, y entre cuáles cae
  function placeOf(key, value) {
    if (!value) return null;
    const l = catalog.devices.filter(d => d[key] && (!byApi(key) || d.api === myApi())).sort((a, b) => b[key] - a[key]), n = l.filter(d => d[key] > value).length;
    return { pos: n + 1, total: l.length + 1, above: l[n - 1] || null, below: l[n] || null, beats: Math.round(100 * (l.length - n) / l.length) };
  }
  // Mi posición en el catálogo: la de tu modelo si lo conozco; si no, la de la prueba.
  function myStanding() {
    const d = myDevice();
    if (d && d.cpu) return { n: d.n, est: d.est, sc: d.sc, mc: d.mc, gpu: d.gpu, api: d.api, ai: d.ai, cpu: d.cpu, official: true };
    const m = measured();
    return m && m.cpu ? { ...m, official: false } : null;
  }
  function activeTier() {
    const me = myStanding();
    if (!me) return 'mid';
    const r = me.cpu / flags.cpu;
    return r >= 0.8 ? 'flagship' : r >= 0.48 ? 'high' : r >= 0.29 ? 'mid' : 'entry';
  }

  /* =====================================================================
   * 3. INTERFAZ BASE
   * ===================================================================== */
  function toast(msg) {
    $('toast-root').textContent = '';
    const el = document.createElement('div');
    el.setAttribute('role', 'status');
    el.className = 'sheet-in px-3 py-2 rounded-xl text-xs font-medium bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 shadow-lg max-w-sm text-center';
    el.textContent = msg;
    $('toast-root').appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  let modalReturn = null;
  // El botón Atrás del móvil cierra lo que esté abierto en vez de salir de la página
  const backOk = (() => { try { return window.top === window.self; } catch (e) { return false; } })();
  let backGuard = false;
  function guardBack() { if (backOk && !backGuard) { try { history.pushState({ ob: 1 }, ''); backGuard = true; } catch (e) {} } }
  // Con una ventana abierta, el teclado y el lector de pantalla no salen de ella
  const lockPage = on => document.querySelectorAll('body > header, body > main, body > nav').forEach(e => { e.inert = on; });
  let onModalClose = null;
  const endModal = () => { const f = onModalClose; onModalClose = null; if (f) f(); };
  function openModal(title, sub, html) {
    endModal(); guardBack();
    if ($('modal-backdrop').classList.contains('hidden')) modalReturn = document.activeElement;
    $('modal-title').textContent = title;
    $('modal-sub').textContent = sub || '';
    $('modal-body').innerHTML = html;
    $('modal-body').scrollTop = 0;
    $('modal-backdrop').classList.remove('hidden');
    lockPage(true);
    $('modal-close').focus({ preventScroll: true });
  }
  function closeModal() {
    $('modal-backdrop').classList.add('hidden');
    $('modal-body').innerHTML = '';
    lockPage(false); endModal();
    if (modalReturn && modalReturn.isConnected) modalReturn.focus({ preventScroll: true });
  }
  function setProg(pct, label) {
    $('prog-fill').style.width = `${Math.max(0, Math.min(100, pct))}%`;
    $('prog-pct').textContent = `${Math.round(pct)}%`;
    if (label) $('prog-label').textContent = label;
  }
  function setArc(pct, color) {
    const arc = $('score-arc');
    arc.style.strokeDashoffset = String(326.72 * (1 - Math.max(0, Math.min(100, pct)) / 100));
    if (color) arc.style.stroke = color;
  }
  function setStage(show, icon, title, sub) {
    const o = $('stage-overlay');
    o.style.opacity = show ? '1' : '0';
    o.style.pointerEvents = show ? '' : 'none';
    $('stage-go').classList.add('hidden');
    if (!show) return;
    if (icon && ICONS[icon]) $('stage-icon').innerHTML = ICONS[icon];
    if (title) $('stage-title').textContent = title;
    if (sub !== undefined) $('stage-sub').textContent = sub;
  }
  function assertActive() { if (state.aborted) throw new Error('ABORTED'); }
  function triggerAbort() { if (state.running) state.aborted = true; }

  function resizeCanvases() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const fit = (id, minW, minH) => {
      const c = $(id);
      if (!c || !c.parentElement) return;
      const r = c.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) return;
      const w = Math.max(minW, Math.round(r.width * dpr)), h = Math.max(minH, Math.round(r.height * dpr));
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    };
    fit('gpu-canvas', 220, 100);
    fit('stress-stage-canvas', 220, 100);
    fit('wave-canvas', 160, 28);
    fit('touch-pad', 220, 160);
    fit('mic-canvas', 220, 120);
    drawWave();
    if (state.stressSeries.length > 0 && !document.getElementById('stress-chart-wrap').classList.contains('hidden')) {
      drawStressChart(document.getElementById('stress-stage-canvas'), state.stressSeries, { compact: true });
    }
    const modalChart = document.getElementById('modal-stress-chart');
    if (modalChart && state.lastStress && state.lastStress.series) {
      fit('modal-stress-chart', 260, 130);
      drawStressChart(modalChart, state.lastStress.series, { compact: false });
    }
    if (state.view === 'lab' && state.labTab === 'touch') touchLab.draw();
  }

  function pushWave(v, refLine = null, tempVal = null) {
    state.wave.push(Math.max(4, Math.min(100, v)));
    if (state.wave.length > 68) state.wave.shift();
    if (tempVal !== null) {
      state.waveTemp.push(Math.max(25, Math.min(65, tempVal)));
      if (state.waveTemp.length > 68) state.waveTemp.shift();
    }
    state.waveRefLine = refLine;
    drawWave();
  }

  function drawWave() {
    const c = document.getElementById('wave-canvas'), idle = !state.running && state.wave.length < 2, strip = c && c.parentElement;
    if (strip && strip.classList.contains('hidden') !== idle) { strip.classList.toggle('hidden', idle); if (!idle) { resizeCanvases(); return; } }
    if (!c || c.width < 10) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const w = c.width, h = c.height;
    ctx.clearRect(0, 0, w, h);

    const isDark = document.documentElement.classList.contains('dark');
    if (state.waveRefLine !== null) {
      const ry = h - (state.waveRefLine / 100) * (h * 0.4) - h * 0.1;
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(245,158,11,0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, ry); ctx.lineTo(w, ry); ctx.stroke();
      ctx.restore();
    }

    if (state.wave.length < 2) return;
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    // Curva secundaria de temperatura estimada en modo Estrés (escala 25°C - 60°C)
    if (state.waveTemp.length >= 2) {
      ctx.beginPath();
      const tStep = w / Math.max(1, state.waveTemp.length - 1);
      state.waveTemp.forEach((tv, i) => {
        const x = i * tStep;
        const norm = Math.max(0, Math.min(1, (tv - 25) / 35));
        const y = h - norm * (h * 0.4) - h * 0.1;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = 'rgba(249,115,22,0.85)';
      ctx.lineWidth = Math.max(1.2, dpr * 0.95);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.stroke();
    }

    ctx.beginPath();
    const step = w / Math.max(1, state.wave.length - 1);
    state.wave.forEach((v, i) => {
      const x = i * step;
      const y = h - (v / 100) * (h * 0.4) - h * 0.1;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = state.mode === 'endless' && state.running
      ? '#0071e3'
      : (isDark ? 'rgba(255,255,255,0.78)' : 'rgba(24,24,27,0.78)');
    ctx.lineWidth = Math.max(1.5, dpr * 1.15);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke();
  }

  // Gráfico profesional multi-serie (Estabilidad %, Umbral 85%, Throttle y Temp. Est. °C)
  function drawStressChart(canvas, series, opts = {}) {
    if (!canvas || canvas.width < 20 || canvas.height < 20) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width, h = canvas.height;
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const compact = !!opts.compact;
    const isDark = compact ? true : document.documentElement.classList.contains('dark');
    ctx.clearRect(0, 0, w, h);

    const padL = Math.round((compact ? 28 : 34) * dpr);
    const padR = Math.round((compact ? 28 : 34) * dpr);
    const padT = Math.round((compact ? 22 : 16) * dpr);
    const padB = Math.round((compact ? 16 : 22) * dpr);
    const pw = Math.max(10, w - padL - padR);
    const ph = Math.max(10, h - padT - padB);

    const fontPx = Math.round((compact ? 8.5 : 9.5) * dpr);
    ctx.font = `500 ${fontPx}px "JetBrains Mono", ui-monospace, monospace`;

    // Guías horizontales (50%, 70%, 85%, 100%)
    const gridLevels = [100, 85, 70, 50];
    const minPctAxis = 40, maxPctAxis = 100;
    const minTempAxis = 28, maxTempAxis = 58;
    const yPct = v => padT + ph * (1 - Math.max(0, Math.min(1, (v - minPctAxis) / (maxPctAxis - minPctAxis))));
    const yTemp = t => padT + ph * (1 - Math.max(0, Math.min(1, (t - minTempAxis) / (maxTempAxis - minTempAxis))));

    gridLevels.forEach(lvl => {
      const y = yPct(lvl);
      ctx.save();
      ctx.beginPath();
      if (lvl === 85) {
        ctx.setLineDash([4 * dpr, 4 * dpr]);
        ctx.strokeStyle = 'rgba(245,158,11,0.55)';
      } else {
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
      }
      ctx.lineWidth = Math.max(1, dpr * 0.75);
      ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); ctx.stroke();
      ctx.restore();

      // Etiqueta izquierda (%)
      ctx.fillStyle = lvl === 85 ? 'rgba(245,158,11,0.85)' : (isDark ? 'rgba(161,161,170,0.8)' : 'rgba(113,113,122,0.85)');
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${lvl}%`, padL - 4 * dpr, y);
    });

    // Etiquetas eje derecho (°C)
    [30, 42, 54].forEach(tp => {
      const y = yTemp(tp);
      ctx.fillStyle = 'rgba(249,115,22,0.85)';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${tp}°`, padL + pw + 4 * dpr, y);
    });

    if (!series || series.length === 0) {
      ctx.fillStyle = isDark ? 'rgba(161,161,170,0.65)' : 'rgba(113,113,122,0.75)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Primer ciclo…', padL + pw / 2, padT + ph / 2);
      return;
    }

    const maxT = Math.max(1, series[series.length - 1].t);
    const xOf = (pt, i) => series.length === 1
      ? padL + pw * 0.5
      : padL + (pt.t / maxT) * pw;

    // Zona de Throttle sombreada entre 100% y la curva de estabilidad
    if (series.length >= 2) {
      const grad = ctx.createLinearGradient(0, padT, 0, padT + ph);
      grad.addColorStop(0, 'rgba(0,113,227,0.22)');
      grad.addColorStop(1, 'rgba(0,113,227,0.01)');
      ctx.beginPath();
      series.forEach((pt, i) => {
        const x = xOf(pt, i), y = yPct(pt.pct);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.lineTo(xOf(series[series.length - 1], series.length - 1), padT + ph);
      ctx.lineTo(xOf(series[0], 0), padT + ph);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }

    // Línea de Temperatura Estimada (°C)
    ctx.beginPath();
    series.forEach((pt, i) => {
      const x = xOf(pt, i), y = yTemp(pt.temp);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = Math.max(1.4, dpr * 1.3);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke();

    // Línea de Estabilidad (%)
    const last = series[series.length - 1];
    const stabColor = last.pct >= 88 ? '#10b981' : last.pct >= 76 ? '#f59e0b' : '#ef4444';
    ctx.beginPath();
    series.forEach((pt, i) => {
      const x = xOf(pt, i), y = yPct(pt.pct);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = stabColor;
    ctx.lineWidth = Math.max(1.8, dpr * 1.7);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke();

    // Puntos actuales
    const lx = xOf(last, series.length - 1);
    ctx.fillStyle = stabColor;
    ctx.beginPath(); ctx.arc(lx, yPct(last.pct), 2.8 * dpr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.arc(lx, yTemp(last.temp), 2.4 * dpr, 0, Math.PI * 2); ctx.fill();

    // Eje temporal inferior
    ctx.fillStyle = isDark ? 'rgba(161,161,170,0.75)' : 'rgba(113,113,122,0.8)';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillText('0s', padL, padT + ph + 4 * dpr);
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(maxT / 2)}s`, padL + pw / 2, padT + ph + 4 * dpr);
    ctx.textAlign = 'right';
    ctx.fillText(`${Math.round(maxT)}s`, padL + pw, padT + ph + 4 * dpr);
  }
  /* =====================================================================
   * 4. DETECCIÓN DE HARDWARE
   * ===================================================================== */
  async function detectHardware() {
    const hw = state.hw, ua = navigator.userAgent;
    hw.cores = navigator.hardwareConcurrency || 0;
    hw.ram = navigator.deviceMemory || 0;
    hw.dpr = window.devicePixelRatio || 1;
    const a = Math.min(screen.width, screen.height), b = Math.max(screen.width, screen.height);
    hw.css = `${a}x${b}`;
    hw.px = `${Math.round(a * hw.dpr)}×${Math.round(b * hw.dpr)}`;
    hw.ios = /iPhone/.test(ua);
    hw.model = '';
    try {
      if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
        const h = await withTimeout(navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']), 900, null);
        if (h) { hw.model = h.model || ''; hw.os = `${navigator.userAgentData.platform} ${String(h.platformVersion || '').split('.')[0]}`.trim(); }
      }
    } catch (e) {}
    if (!hw.model) {
      const m = /Android [\d.]+; ([^;)]+?)(?: Build|\))/.exec(ua);
      if (m && m[1].trim().length > 1 && m[1].trim() !== 'K') hw.model = m[1].trim();
    }
    if (!hw.os) hw.os = hw.ios ? `iOS ${(/OS (\d+)/.exec(ua) || [])[1] || ''}`.trim() : /Android/.test(ua) ? 'Android' : /Mac/.test(ua) ? 'macOS' : /Windows/.test(ua) ? 'Windows' : 'Linux';
    hw.mobile = hw.ios || /Android|Mobile/.test(ua);
    hw.gpuName = gpu.name();
    autoMatch();
    renderHardware();
  }

  // Empareja el código de modelo (SM-S938B…) o el nombre comercial con el catálogo.
  function matchModel(model) {
    const m = String(model || '').toUpperCase().trim();
    if (m.length < 3) return null;
    let best = null, len = 0;
    catalog.devices.forEach(d => d.codes.forEach(c => { if (m.startsWith(c) && c.length > len) { best = d; len = c.length; } }));
    if (best) return best;
    const norm = s => s.toUpperCase().replace(/^(SAMSUNG|GOOGLE|SONY|ASUS)\s+/, '').replace(/[^A-Z0-9+]/g, '');
    const x = norm(m);
    return catalog.devices.find(d => norm(d.n) === x) || null;
  }
  function autoMatch() {
    if (myDevice()) return;
    const d = matchModel(state.hw.model);
    if (d) state.myDevice = d.id;
  }
  function renderHardware() {
    const hw = state.hw, d = myDevice();
    $('hw-name').textContent = d ? d.n : hw.model || (hw.ios ? 'iPhone · toca para elegir modelo' : 'Toca para elegir tu modelo');
    const parts = [d ? d.c : hw.gpuName, hw.cores ? `${hw.cores} núcleos` : '', hw.ram ? `≥${hw.ram} GB` : '', hw.px].filter(Boolean);
    $('hw-meta').textContent = parts.join(' · ');
    $('hw-tier-pill').textContent = d ? 'Cambiar' : 'Elegir';
  }

  /* =====================================================================
   * 5. NÚCLEOS DE MEDIDA
   * ===================================================================== */
  // Repite «step» durante «ms» y devuelve el ritmo (operaciones/ms) de cada ventana de 80 ms.
  // Lo medido durante «warm» se tira: ahí el compilador y la frecuencia del procesador aún están subiendo.
  function measure(step, ms, warm) {
    const rates = [], t0 = performance.now();
    let w0 = t0, ops = 0, t = t0;
    do {
      ops += step();
      t = performance.now();
      if (t - w0 >= 80) { if (w0 - t0 >= warm) rates.push(ops / (t - w0)); w0 = t; ops = 0; }
    } while (t - t0 < ms + warm);
    if (!rates.length) rates.push(ops / Math.max(0.1, t - w0));
    return rates;
  }
  function cpuKernel(ms, warm) {
    const N = 4096, a = new Uint32Array(N), f = new Float64Array(N), h = new Int32Array(1024);
    // Estado en un array y copia local: una variable capturada por el cierre obligaría al motor a ir a memoria cada vez
    const st = new Float64Array(2); st[0] = 0x9e3779b9 | 0;
    const step = () => {
      let s = st[0] | 0, acc = 0;
      for (let r = 0; r < 4; r++) {
        for (let i = 0; i < N; i++) {
          s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
          a[i] = Math.imul(s, 0x5bd1e995) >>> 0;
          f[i] = (a[i] & 0xffff) * 1.0001 + 0.5;
        }
        for (let i = 1; i < N; i++) f[i] = Math.sqrt(f[i] * f[i - 1]) + f[i] / (1 + f[i - 1]);
        for (let i = 0; i < N; i++) {
          const k = a[i] & 1023;
          if (a[i] & 4096) h[k] += i; else h[k] ^= a[i];
        }
        const sub = a.slice(0, 256).sort();
        acc += f[N - 1] + h[s & 1023] + sub[7];
      }
      st[0] = s; st[1] += acc;
      return 4 * (N * 26 + 256 * 24);
    };
    return { rates: measure(step, ms, warm), acc: st[1] };
  }
  function aiKernel(ms, warm) {
    const n = 96, A = new Float32Array(n * n), B = new Float32Array(n * n), C = new Float32Array(n * n);
    for (let i = 0; i < n * n; i++) { A[i] = ((i * 7) % 13) / 13 - 0.5; B[i] = ((i * 11) % 17) / 17 - 0.5; }
    let q = 0;
    const step = () => {
      C.fill(0);
      for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) {
        const x = A[i * n + k], ci = i * n, bk = k * n;
        for (let j = 0; j < n; j++) C[ci + j] += x * B[bk + j];
      }
      for (let i = 0; i < n * n; i++) A[i] = C[i] > 0 ? Math.min(1, C[i]) : C[i] * 0.01;
      A[q++ % 97] += 0.01;
      return 2 * n * n * n + n * n;
    };
    return { rates: measure(step, ms, warm), acc: C[5] };
  }

  // Los hilos se crean una vez y se reutilizan. Si el navegador no los permite, se mide en el hilo principal.
  const pool = {
    list: [], ok: null, url: null,
    ensure(n) {
      if (this.ok === false) return 0;
      try {
        if (!this.url) {
          const src = `${measure}\n${cpuKernel}\n${aiKernel}\nonmessage=e=>{const k={cpu:cpuKernel,ai:aiKernel}[e.data.k];postMessage(k(e.data.ms,e.data.warm));}`;
          this.url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
        }
        while (this.list.length < n) this.list.push(new Worker(this.url));
        this.ok = true;
      } catch (e) { this.ok = false; }
      return Math.min(n, this.list.length);
    },
    run(k, ms, n, warm) {
      const got = this.ensure(n);
      if (!got) return Promise.resolve([(k === 'ai' ? aiKernel : cpuKernel)(ms, warm)]);
      const jobs = this.list.slice(0, got).map(w => new Promise((res, rej) => {
        w.onmessage = e => res(e.data);
        w.onerror = e => { e.preventDefault(); rej(new Error('WORKER')); };
        w.postMessage({ k, ms, warm });
      }));
      return withTimeout(Promise.all(jobs), (ms + warm) * 4 + 4000, null).then(r => {
        if (r) return r;
        throw new Error('WORKER');
      }).catch(() => {
        this.list.forEach(w => w.terminate());
        this.list = []; this.ok = false;
        return [(k === 'ai' ? aiKernel : cpuKernel)(ms, warm)];
      });
    }
  };
  // Suma de hilos en Mops/s. q: 0,5 = ritmo sostenido; 0,85 = ritmo a frecuencia plena, sin las interrupciones del sistema
  const mops = (rs, q) => rs.reduce((s, r) => s + quantile(r.rates, q), 0) / 1000;
  const waves = rs => { const all = rs[0].rates, top = Math.max(...all); all.slice(0, 40).forEach(v => pushWave(50 + 45 * v / top)); };

  async function testCpuSingle(ms) {
    const rs = await pool.run('cpu', ms, 1, 600);
    waves(rs); assertActive();
    // Algunos móviles relegan los hilos secundarios a núcleos lentos: se repite en el principal y cuenta el mejor
    const worker = mops(rs, 0.85);
    await sleep(30);
    const main = mops([cpuKernel(Math.min(500, ms * 0.4), 260)], 0.85), raw = Math.max(worker, main);
    return { raw, metrics: { mops: raw, worker, main, primary: `${fmt(raw)} Mops/s`, secondary: 'Un solo hilo, a frecuencia máxima' } };
  }
  async function testCpuMulti(ms, quick) {
    const n = Math.max(1, Math.min(16, navigator.hardwareConcurrency || 4));
    const rs = await pool.run('cpu', ms, n, quick ? 60 : 500);
    if (!quick) waves(rs);
    const raw = mops(rs, 0.5);
    return { raw, metrics: { mops: raw, threads: rs.length, primary: `${fmt(raw)} Mops/s`, secondary: rs.length > 1 ? `${rs.length} hilos` : 'Sin hilos en paralelo en este navegador' } };
  }
  /* GPU: cada píxel ejecuta 512 multiplicaciones-suma en coma flotante de 32 bits (4096 operaciones).
   * - Se dibuja en un búfer aparte y se espera a que acabe (readPixels): no depende de los Hz de la pantalla.
   * - Mezcla aditiva activada: sin ella, Apple y Mali descartarían las pasadas tapadas y el dato saldría inflado.
   * - Lotes de unos 30 ms sin pausas: si la GPU descansa entre fotogramas, baja de frecuencia y sale un dato pobre. */
  const gpu = {
    gl: null, tried: false, passes: 1, tile: 1, W: 1024, H: 512, FLOPS: 4096,
    init() {
      if (this.tried) return !!this.gl;
      this.tried = true;
      const c = $('gpu-canvas');
      const gl = c.getContext('webgl', { antialias: false, alpha: false, depth: false, powerPreference: 'high-performance' });
      if (!gl) return false;
      const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
      const load = `precision highp float;uniform vec4 k,q;uniform float t;
        void main(){vec4 a=vec4(gl_FragCoord.xy*.001,t,1.),b=a.yzwx,c=a.zwxy,d=a.wxyz;
          for(int i=0;i<16;i++){${'a=a*k+b;b=b*k+q;c=c*k+a;d=d*k+c;'.repeat(8)}}
          gl_FragColor=abs(fract(a+b+c+d))*.004;}`;
      const scene = `precision highp float;uniform vec2 r;uniform float t;
        float map(vec3 p){float c=cos(t*.5),s=sin(t*.5);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(t*.31);s=sin(t*.31);p.xy=mat2(c,-s,s,c)*p.xy;
          vec3 q=abs(p)-vec3(.78);float b=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.06;
          float g=abs(dot(sin(p*5.2),cos(p.zxy*5.2)))*.17-.035;return max(b,g);}
        void main(){vec2 u=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);vec3 o=vec3(0.,0.,-3.2),d=normalize(vec3(u,2.1));float z=0.,h=1.,g=0.;
          for(int i=0;i<56;i++){h=map(o+d*z);z+=clamp(h,.012,.22)*.85;g+=exp(-abs(h)*16.)*.018;}
          vec3 p=o+d*z;vec2 e=vec2(.004,0.);vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx))+1e-5);
          float hit=smoothstep(6.,4.4,z),l=max(dot(n,normalize(vec3(-.5,.8,-.6))),0.);
          vec3 k=mix(vec3(.02,.05,.1),vec3(.12,.52,.95),l)+pow(l,12.)*.5;
          gl_FragColor=vec4(mix(vec3(.039,.039,.051),k,hit*step(h,.05))+g*vec3(.05,.28,.6),1.);}`;
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = fs => {
        const p = gl.createProgram();
        gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
        gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn('WebGL', gl.getProgramInfoLog(p)); return null; }
        return p;
      };
      this.load = prog(load); this.scene = prog(scene);
      if (!this.load || !this.scene) return false;
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.W, this.H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      this.fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(this.load);
      gl.uniform4f(gl.getUniformLocation(this.load, 'k'), 0.41, 0.43, 0.37, 0.39);
      gl.uniform4f(gl.getUniformLocation(this.load, 'q'), 0.31, 0.27, 0.23, 0.29);
      this.uLoad = gl.getUniformLocation(this.load, 't');
      this.uRes = gl.getUniformLocation(this.scene, 'r'); this.uTime = gl.getUniformLocation(this.scene, 't');
      this.px = new Uint8Array(4);
      c.addEventListener('webglcontextlost', e => { e.preventDefault(); this.gl = null; nn.ok = null; });
      c.addEventListener('webglcontextrestored', () => { this.tried = false; });
      this.gl = gl;
      return true;
    },
    name() {
      try {
        if (!this.init()) return '';
        const gl = this.gl, x = gl.getExtension('WEBGL_debug_renderer_info');
        let s = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
        this.soft = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(s);
        const m = /ANGLE \([^,]*, ?([^,(]+(?:\(TM\))?[^,(]*)/.exec(s);
        if (m) s = m[1];
        return s.replace(/\(TM\)|\(R\)/g, '').replace(/^Vulkan [\d.]+\s*\(?/, '').replace(/\s+/g, ' ').trim().slice(0, 34);
      } catch (e) { return ''; }
    },
    // Devuelve GFLOPS de un lote. tile < 1 dibuja solo una franja, para GPUs muy lentas.
    batch() {
      const gl = this.gl, h = Math.max(8, Math.round(this.H * this.tile)), n = this.passes;
      gl.useProgram(this.load);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
      gl.viewport(0, 0, this.W, this.H);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, this.W, h);
      const t0 = performance.now();
      for (let i = 0; i < n; i++) { gl.uniform1f(this.uLoad, i * 0.01); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      gl.readPixels(4, 4, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, this.px);
      const ms = Math.max(0.05, performance.now() - t0);
      gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND);
      // Ajuste a unos 30 ms por lote
      if (ms < 22) { if (this.tile < 1) this.tile = Math.min(1, this.tile * 2); else this.passes = Math.min(400, Math.ceil(n * Math.min(4, 30 / ms))); }
      else if (ms > 48) { if (n > 1) this.passes = Math.max(1, Math.floor(n * 30 / ms)); else if (this.tile > 0.05) this.tile /= 2; }
      return { ms, g: this.W * h * n * this.FLOPS / ms / 1e6 };
    },
    show() {
      const gl = this.gl, c = gl.canvas;
      gl.useProgram(this.scene);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(this.uRes, c.width, c.height); gl.uniform1f(this.uTime, performance.now() / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, this.px); // que no contamine el lote siguiente
    }
  };
  const breathe = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });

  async function testGpu(ms, quick) {
    if (!gpu.init()) return { raw: 0, na: 'WebGL no disponible', metrics: { avgFps: 0, primary: 'N/D' } };
    const warm = quick ? 120 : Math.max(700, ms * 0.3), start = performance.now(), rates = [];
    let shown = 0, cost = 0;
    while (true) {
      assertActive();
      const now = performance.now(), el = now - start;
      if ((el >= ms + warm && rates.length >= 3) || el > ms * 3 + 5000) break;
      const b = gpu.batch();
      if (el >= warm) {
        rates.push(b.g);
        if (!quick) pushWave(50 + 45 * b.g / Math.max(...rates));
      }
      $('hud-right').textContent = fmtFlops(b.g);
      // La escena es solo visual: se dibuja poco para no quitar tiempo a la medida
      if (now - shown > Math.max(33, cost * 12)) { const s0 = performance.now(); gpu.show(); shown = performance.now(); cost = shown - s0; }
      await breathe();
    }
    const raw = quantile(rates, 0.8);
    return { raw, metrics: { avgFps: raw, passes: gpu.passes, primary: fmtFlops(raw), secondary: softGpu() ? 'Aceleración gráfica apagada: la está emulando la CPU' : [state.hw.gpuName, 'coma flotante de 32 bits'].filter(Boolean).join(' · ') } };
  }
  /* IA en la GPU: red convolucional real ejecutada con WebGL, disponible en cualquier navegador con gráficos.
   * 8 canales de 1024×1024 en dos texturas de media precisión. Cada capa aplica un filtro 5×5 que mezcla los 8 canales,
   * suma un atajo residual y pasa por una activación ReLU6, igual que las capas de una red de visión.
   * Cada capa lee lo que escribió la anterior, así que la GPU no puede saltarse trabajo. */
  const nn = {
    gl: null, N: 1024, OPS: 25 * 2 * 32, ok: null, passes: 2, cur: 0,
    source(out) {
      const taps = [];
      for (let y = -2, k = 0; y <= 2; y++) for (let x = -2; x <= 2; x++, k++) taps.push(`p=v+vec2(${x}.,${y}.)*s;o+=W[${k}]*texture2D(a,p)+W[${24 - k}]*texture2D(b,p);`);
      return `precision mediump float;precision mediump sampler2D;uniform sampler2D a,b;uniform highp float s;uniform mat4 W[25];uniform vec4 B;
        void main(){highp vec2 v=gl_FragCoord.xy*s,p;vec4 o=B;${taps.join('')}
          ${out ? 'gl_FragColor=vec4(o.rgb*.5,1.);' : 'gl_FragColor=clamp(o+texture2D(a,v)*.5,0.,6.);'}}`;
    },
    init(gl) {
      if (this.gl === gl && this.ok !== null) return this.ok;
      this.gl = gl; this.ok = false;
      const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
      const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
      const prog = fs => {
        const p = gl.createProgram();
        gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
        gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn('IA', gl.getProgramInfoLog(p)); return null; }
        return p;
      };
      this.layer = prog(this.source(false));
      this.seed = prog('precision highp float;uniform float t;void main(){vec2 c=gl_FragCoord.xy*.013;gl_FragColor=.5+.5*sin(vec4(c.x+t,c.y*1.3,c.x*c.y*.07+t,c.x-c.y));}');
      this.probe = prog('precision mediump float;uniform sampler2D a;void main(){gl_FragColor=texture2D(a,vec2(.5))/6.;}');
      if (!this.layer || !this.seed || !this.probe) return false;
      // Media precisión si se puede dibujar en ella; si no, 8 bits: el cálculo por píxel es el mismo
      const hf = gl.getExtension('OES_texture_half_float');
      gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('EXT_color_buffer_float'); gl.getExtension('WEBGL_color_buffer_float');
      const make = type => {
        const l = [];
        for (let i = 0; i < 4; i++) {
          const t = gl.createTexture(), f = gl.createFramebuffer();
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.N, this.N, 0, gl.RGBA, type, null);
          for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
          gl.bindFramebuffer(gl.FRAMEBUFFER, f);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
          l.push({ t, f });
          if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { l.forEach(x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); }); return null; }
        }
        return l;
      };
      this.half = true;
      this.tex = hf ? make(hf.HALF_FLOAT_OES) : null;
      if (!this.tex) { this.half = false; this.tex = make(gl.UNSIGNED_BYTE); }
      while (gl.getError()) { /* vaciar avisos de los formatos no admitidos */ }
      if (!this.tex) return false;
      // Pesos fijos y normalizados: los valores se mantienen en rango por muchas capas que se encadenen
      this.w = new Float32Array(25 * 16);
      for (let i = 0; i < this.w.length; i++) this.w[i] = Math.sin(i * 12.9898 + 4.1) * 0.0085 + 0.0006;
      gl.useProgram(this.layer);
      const u = n => gl.getUniformLocation(this.layer, n);
      gl.uniform1i(u('a'), 0); gl.uniform1i(u('b'), 1); gl.uniform1f(u('s'), 1 / this.N);
      gl.uniformMatrix4fv(u('W[0]') || u('W'), false, this.w); gl.uniform4f(u('B'), 0.06, 0.04, 0.05, 0.03);
      gl.useProgram(this.probe); gl.uniform1i(gl.getUniformLocation(this.probe, 'a'), 0);
      gl.useProgram(this.seed); const ut = gl.getUniformLocation(this.seed, 't');
      gl.viewport(0, 0, this.N, this.N);
      for (let i = 0; i < 2; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, this.tex[i].f); gl.uniform1f(ut, i * 2.1); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      this.cur = 0;
      return (this.ok = gl.getError() === 0);
    },
    // Una capa = dos pasadas, una por cada grupo de 4 canales de salida
    step(size) {
      const gl = this.gl, i = this.cur, o = 2 - i;
      for (let k = 0; k < 2; k++) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.tex[o + k].f);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex[i + k].t);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.tex[i + 1 - k].t);
        gl.viewport(0, 0, this.N, size);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      this.cur = o;
    },
    batch(sync) {
      const gl = this.gl, n = this.passes, size = this.rows || this.N;
      gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST);
      const t0 = performance.now();
      gl.useProgram(this.layer);
      for (let i = 0; i < n; i++) this.step(size);
      // Leer un píxel del resultado obliga a esperar a que termine toda la red
      gl.useProgram(this.probe);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sync); gl.viewport(0, 0, 1, 1);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex[this.cur].t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      this.px = this.px || new Uint8Array(4);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, this.px);
      const ms = Math.max(0.05, performance.now() - t0);
      if (ms < 22) { if (size < this.N) this.rows = Math.min(this.N, size * 2); else this.passes = Math.min(300, Math.ceil(n * Math.min(4, 30 / ms))); }
      else if (ms > 60) { if (n > 1) this.passes = Math.max(1, Math.floor(n * 30 / ms)); else if (size > 64) this.rows = size / 2; }
      return { ms, g: this.N * size * 2 * n * this.OPS / ms / 1e6 };
    }
  };
  // Primero la GPU; la CPU se mide como complemento y sirve de reserva si el navegador no tiene gráficos
  async function testAi(ms) {
    let g = 0;
    try {
      if (gpu.init() && !softGpu() && nn.init(gpu.gl)) {
        const start = performance.now(), warm = 400, rates = [];
        while (true) {
          assertActive();
          const el = performance.now() - start;
          if ((el >= ms + warm && rates.length >= 3) || el > ms * 3 + 5000) break;
          const b = nn.batch(gpu.fbo);
          if (el >= warm) { rates.push(b.g); pushWave(50 + 45 * b.g / Math.max(...rates)); }
          $('hud-right').textContent = fmtFlops(b.g);
          await breathe();
        }
        g = quantile(rates, 0.8);
      }
    } catch (e) { if (e.message === 'ABORTED') throw e; console.warn('IA en GPU', e); }
    assertActive();
    const c = mops(await pool.run('ai', Math.max(350, ms * 0.4), 1, 300), 0.85) / 1000;
    if (g > 0) return { raw: g, kind: 'gpu', metrics: { cpu: c, half: nn.half, primary: fmtFlops(g), secondary: `Red neuronal en la GPU${nn.half ? ' a media precisión' : ''} · CPU ${fmt(c, 1)} GFLOPS` } };
    return { raw: c, kind: 'cpu', metrics: { cpu: c, primary: fmtFlops(c), secondary: softGpu() ? 'Medida en la CPU: la aceleración gráfica del navegador está apagada' : 'Medida en la CPU: este navegador no tiene gráficos activos' } };
  }
  async function testRam(ms) {
    const r = await testRamStress(ms);
    r.metrics.secondary = state.hw.ram ? `El navegador declara ≥${state.hw.ram} GB` : 'Lectura y escritura combinadas';
    return r;
  }
  async function testStorage(ms) {
    const r = await testUfsStress(ms);
    try {
      const e = navigator.storage && navigator.storage.estimate ? await withTimeout(navigator.storage.estimate(), 600, null) : null;
      if (e && e.quota) r.metrics.secondary = `Cuota del navegador: ${fmt(e.quota / 1e9, 0)} GB`;
    } catch (e) {}
    return r;
  }
  async function testDisplay(ms) {
    const stamps = [];
    const end = performance.now() + Math.max(700, ms);
    await new Promise(res => {
      const kill = setTimeout(res, ms + 2500);
      const f = t => { stamps.push(t); if (stamps.length % 3 === 0) pushWave(70 + 20 * Math.sin(t / 160)); if (performance.now() < end && !state.aborted) requestAnimationFrame(f); else { clearTimeout(kill); res(); } };
      requestAnimationFrame(f);
    });
    assertActive();
    const d = stamps.slice(1).map((t, i) => t - stamps[i]).filter(x => x > 1);
    // Las pantallas adaptativas tardan en subir de 60 a 120 Hz: cuenta la mejor racha de 24 fotogramas
    let m = NaN;
    for (let i = 0; i + 24 <= d.length; i += 4) { const x = median(d.slice(i, i + 24)); if (!(x >= m)) m = x; }
    if (!m) m = median(d);
    if (!m) return { raw: 0, na: 'Página en segundo plano', metrics: { primary: 'N/D' } };
    const meas = 1000 / m, hz = [48, 60, 72, 90, 96, 120, 144, 165, 185, 240].reduce((a, b) => Math.abs(b - meas) < Math.abs(a - meas) ? b : a);
    const jank = 100 * d.filter(x => x > m * 1.6).length / d.length;
    const mq = q => window.matchMedia && matchMedia(q).matches;
    const tags = [state.hw.px, mq('(color-gamut: p3)') ? 'P3' : 'sRGB', mq('(dynamic-range: high)') ? 'HDR' : ''].filter(Boolean);
    const capped = state.hw.ios && hz === 60;
    return { raw: hz, noScore: capped, na: capped ? 'Safari limita a 60 Hz' : undefined, metrics: { hz, jank, primary: `${hz} Hz`, secondary: `${tags.join(' · ')} · ${fmt(jank, 1)}% saltos` } };
  }
  async function testNetwork(ms) {
    const get = async (url, limit) => {
      const ac = new AbortController(), to = setTimeout(() => ac.abort(), limit);
      try {
        const t0 = performance.now(), r = await fetch(url, { cache: 'no-store', signal: ac.signal, credentials: 'omit' });
        if (!r.ok) throw new Error('HTTP');
        const n = (await r.arrayBuffer()).byteLength;
        return { ms: performance.now() - t0, n };
      } finally { clearTimeout(to); }
    };
    const conn = navigator.connection || {};
    const kind = [conn.type && conn.type !== 'unknown' ? conn.type : '', conn.effectiveType || ''].filter(Boolean).join(' · ');
    try {
      const cf = 'https://speed.cloudflare.com/__down?bytes=';
      const pings = [];
      for (let i = 0; i < 4; i++) { assertActive(); pings.push((await get(`${cf}0&r=${Math.random()}`, 2500)).ms); }
      let size = 1e6, best = 0; const end = performance.now() + Math.max(1500, ms);
      while (performance.now() < end) {
        assertActive();
        const g = await get(`${cf}${size}&r=${Math.random()}`, 6000);
        best = Math.max(best, g.n * 8 / Math.max(1, g.ms - Math.min(...pings) * 0.5) / 1000);
        if (g.ms < 350 && size < 2.5e7) size = Math.min(2.5e7, size * 3);
      }
      return { raw: best, metrics: { primary: `${fmt(best)} Mbps`, secondary: [`${fmt(Math.min(...pings.slice(1)))} ms`, kind].filter(Boolean).join(' · ') } };
    } catch (e) { if (e.message === 'ABORTED') throw e; }
    // Si la vista bloquea servidores externos, se mide la descarga de esta misma página
    if (/^https?:$/.test(location.protocol)) {
      try {
        const own = location.href.split('#')[0]; let ping = 1e9, best = 0;
        for (let i = 0; i < 5; i++) { assertActive(); const g = await get(own + (own.includes('?') ? '&' : '?') + 'r=' + Math.random(), 5000); ping = Math.min(ping, g.ms); best = Math.max(best, g.n * 8 / g.ms / 1000); }
        if (best > 0.5) return { raw: best, noScore: true, na: 'Medida con esta página', metrics: { primary: `≥${fmt(best)} Mbps`, secondary: [`${fmt(ping)} ms`, kind].filter(Boolean).join(' · ') } };
      } catch (e) { if (e.message === 'ABORTED') throw e; }
    }
    assertActive();
    if (conn.downlink) return { raw: conn.downlink, metrics: { primary: `~${fmt(conn.downlink)} Mbps`, secondary: `Dato del sistema (tope 10) · ${conn.rtt || '—'} ms` }, noScore: true, na: 'Estimación del sistema' };
    return { raw: 0, na: navigator.onLine === false ? 'Sin conexión' : 'Bloqueada en esta vista', metrics: { primary: 'N/D' } };
  }

  /* ---------- Cámara y micrófono ----------
   * Un solo aviso para las dos piezas: se abren juntas, se miden con ese mismo acceso y se cierran.
   * Así no se repite la pregunta, algo que ocurre en cada apertura cuando la página es un archivo suelto. */
  const AUDIO = { echoCancellation: false, noiseSuppression: false, autoGainControl: false };
  // De más a menos exigente: hay móviles que fallan al pedir 4K a 60 y sí abren a 1080p
  const videoSteps = facing => [
    { facingMode: { ideal: facing }, width: { ideal: 3840 }, height: { ideal: 2160 }, frameRate: { ideal: 60 } },
    { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1080 } },
    { facingMode: { ideal: facing } }, true
  ];
  const permissionText = (e, what) => {
    const n = e && e.name;
    if (['NotFoundError', 'DevicesNotFoundError', 'OverconstrainedError'].includes(n)) return `Sin ${what}`;
    if (n === 'NotReadableError' || n === 'AbortError' || n === 'TrackStartError') return `Ocupad${what === 'cámara' ? 'a' : 'o'} por otra app`;
    if (env.kind) return env.short;
    if (n === 'NotAllowedError' || n === 'SecurityError') return 'Permiso denegado';
    return 'El navegador no lo permite';
  };
  async function openVideo(facing, audio) {
    const steps = videoSteps(facing);
    for (let i = 0; ; i++) {
      try { return await perm.open({ video: steps[i], audio: audio || false }); }
      catch (e) { if (i === steps.length - 1 || !['NotReadableError', 'OverconstrainedError', 'AbortError', 'TypeError'].includes(e.name)) throw e; }
    }
  }
  const stopStream = s => { if (s) s.getTracks().forEach(t => t.stop()); };
  // Devuelve { cam, mic, err }. Si falta una pieza o está ocupada, sigue con la otra.
  async function grabMedia(cam, mic) {
    const out = { cam: null, mic: null, err: {}, asked: perm.s.camera !== 'granted' || location.protocol !== 'https:', ms: 0 };
    const t0 = performance.now();
    const video = async a => { const s = await openVideo('environment', a); out.ms = performance.now() - t0; perm.s.camera = 'granted'; return s; };
    try {
      if (cam && mic) {
        try {
          const s = await video(AUDIO);
          out.cam = new MediaStream(s.getVideoTracks()); out.mic = new MediaStream(s.getAudioTracks()); perm.s.mic = 'granted';
          return out;
        } catch (e) {
          if (e.message === 'ABORTED') throw e;
          if (['NotAllowedError', 'SecurityError', 'Insecure', 'NO_API', 'NotSupportedError', 'InvalidStateError'].includes(e.name)) { out.err = { camera: e, mic: e }; perm.fail('camera', e); perm.fail('mic', e); return out; }
        }
      }
      if (cam) try { out.cam = await video(false); } catch (e) { if (e.message === 'ABORTED') throw e; out.err.camera = e; perm.fail('camera', e); }
      if (mic) try { out.mic = await perm.open({ audio: AUDIO }); perm.s.mic = 'granted'; } catch (e) { if (e.message === 'ABORTED') throw e; out.err.mic = e; perm.fail('mic', e); }
      return out;
    } catch (e) { stopStream(out.cam); stopStream(out.mic); throw e; }
  }

  // «start» solo es fiable si el tiempo no incluye al usuario respondiendo al aviso
  async function measureCamera(stream, video, start) {
    video.muted = true; video.playsInline = true; video.setAttribute('playsinline', ''); video.srcObject = stream;
    await withTimeout(Promise.resolve(video.play()).catch(() => {}), 3000);
    for (let i = 0; i < 40 && !video.videoWidth; i++) { assertActive(); await sleep(50); }
    const track = stream.getVideoTracks()[0], s = track.getSettings ? track.getSettings() : {};
    const w = Math.max(video.videoWidth || s.width || 0, video.videoHeight || s.height || 0), h = Math.min(video.videoWidth || s.width || 0, video.videoHeight || s.height || 0);
    if (!w || !h) throw Object.assign(new Error('SIN_IMAGEN'), { name: 'NotReadableError' });
    let fps = 0;
    if (video.requestVideoFrameCallback) {
      let n = 0, a = 0, b = 0, on = true;
      const cb = t => { if (!on) return; if (!n) a = t; b = t; n++; video.requestVideoFrameCallback(cb); };
      video.requestVideoFrameCallback(cb);
      await sleep(1100); on = false;
      if (n > 5 && b > a) fps = (n - 1) * 1000 / (b - a);
    }
    assertActive();
    if (!fps) fps = s.frameRate || 0;
    let lenses = 0, caps = {}, photo = 0;
    try { lenses = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput').length; } catch (e) {}
    try { caps = track.getCapabilities ? track.getCapabilities() : {}; } catch (e) {}
    try { if (window.ImageCapture) { const c = await withTimeout(new ImageCapture(track).getPhotoCapabilities(), 900, null); if (c && c.imageWidth && c.imageHeight) photo = c.imageWidth.max * c.imageHeight.max / 1e6; } } catch (e) {}
    const extra = [fps ? `${fmt(fps)} FPS` : '', photo ? `fotos de ${fmt(photo, 1)} MP` : '', lenses ? `${lenses} ${lenses === 1 ? 'lente' : 'lentes'}` : '', caps.zoom && caps.zoom.max > 1 ? `zoom ${fmt(caps.zoom.max, caps.zoom.max % 1 ? 1 : 0)}×` : '', caps.torch ? 'flash' : '', start ? `${fmt(start)} ms` : ''].filter(Boolean).join(' · ');
    return { raw: w * h / 1e6, metrics: { w, h, fps, lenses, start: start || null, photo, primary: `${w}×${h}`, secondary: extra } };
  }
  const failed = (e, what) => ({ raw: 0, na: permissionText(e, what), metrics: { primary: 'N/D', error: e && (e.name + ': ' + e.message).slice(0, 120) } });
  async function testCamera(ms) {
    if (state.labCamResult) return state.labCamResult;
    if (!state.optCamera) return { raw: 0, na: 'Desactivada por ti', metrics: { primary: '—' } };
    const media = state.media || await grabMedia(true, false), v = $('suite-video');
    try {
      if (!media.cam) return failed(media.err.camera, 'cámara');
      v.classList.remove('hidden'); setStage(false);
      const r = await measureCamera(media.cam, v, media.asked ? 0 : media.ms);
      stopStream(media.cam); media.cam = null;
      // Frontal: solo en https con permiso guardado; de otro modo volvería a salir el aviso
      if (ms > 1000 && r.metrics.lenses > 1 && !media.asked) {
        let f = null;
        try { const t0 = performance.now(); f = await openVideo('user'); const x = await measureCamera(f, v, performance.now() - t0); r.metrics.front = x.metrics; r.metrics.secondary += ` · frontal ${x.metrics.primary}`; }
        catch (e) { if (e.message === 'ABORTED') throw e; } finally { stopStream(f); }
      }
      return r;
    } catch (e) { if (e.message === 'ABORTED') throw e; return failed(e, 'cámara'); }
    finally { stopStream(media.cam); media.cam = null; v.classList.add('hidden'); v.srcObject = null; }
  }

  // El audio debe arrancar dentro del toque del usuario (Safari). Se crea ahí y se reutiliza.
  const audio = {
    ctx: null,
    wake() {
      try {
        if (!this.ctx || this.ctx.state === 'closed') this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (this.ctx.state !== 'running' && this.ctx.resume) this.ctx.resume().catch(() => {});
      } catch (e) { this.ctx = null; }
      return this.ctx;
    }
  };
  async function openMic(given) {
    const stream = given || await perm.open({ audio: AUDIO });
    perm.s.mic = 'granted';
    const ctx = audio.wake();
    if (!ctx) { stopStream(stream); throw new Error('SIN_AUDIO'); }
    for (let i = 0; i < 20 && ctx.state !== 'running'; i++) { await sleep(50); }
    const an = ctx.createAnalyser(); an.fftSize = 2048; an.smoothingTimeConstant = 0.6;
    const src = ctx.createMediaStreamSource(stream); src.connect(an);
    // Safari solo procesa lo que acaba en la salida: se enlaza con volumen cero para que el analizador reciba datos
    const mute = ctx.createGain(); mute.gain.value = 0; an.connect(mute); mute.connect(ctx.destination);
    const buf = new Float32Array(an.fftSize), levels = [];
    return {
      an, ctx, levels,
      read() {
        an.getFloatTimeDomainData(buf.length === an.fftSize ? buf : buf.subarray(0, an.fftSize));
        let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
        const dbv = Math.max(-120, 20 * Math.log10(Math.sqrt(s / buf.length) + 1e-7));
        levels.push(dbv); if (levels.length > 900) levels.shift();
        return dbv;
      },
      result() {
        const a = [...levels].filter(x => x > -119).sort((x, y) => x - y);
        if (a.length < 12) return null;
        const lo = a[Math.floor(a.length * 0.1)], hi = a[Math.floor(a.length * 0.98)], range = Math.max(1, hi - lo);
        return { raw: range, metrics: { range, sr: ctx.sampleRate, primary: `${fmt(range)} dB`, secondary: `${fmt(ctx.sampleRate / 1000, 1)} kHz · fondo ${fmt(lo)} dBFS` } };
      },
      close() { try { src.disconnect(); an.disconnect(); mute.disconnect(); } catch (e) {} stopStream(stream); }
    };
  }
  // Altavoz y micrófono a la vez: suena un tono y se mira cuánto destaca sobre el ruido de fondo en esa misma frecuencia
  async function toneTest(m) {
    const { an, ctx } = m, tones = [500, 1000, 2000, 4000];
    an.fftSize = 4096; an.smoothingTimeConstant = 0;
    const f = new Float32Array(an.frequencyBinCount);
    const at = hz => { const i = Math.round(hz * an.fftSize / ctx.sampleRate); let b = -160; for (let k = i - 3; k <= i + 3; k++) if (f[k] > b) b = f[k]; return b; };
    const noise = tones.map(() => []), sr = `${fmt(ctx.sampleRate / 1000, 1)} kHz`;
    for (let i = 0; i < 12; i++) { assertActive(); await sleep(45); an.getFloatFrequencyData(f); tones.forEach((hz, k) => noise[k].push(at(hz))); }
    const silent = noise.every(a => Math.max(...a) < -155);
    const snr = [];
    for (let k = 0; k < tones.length; k++) {
      assertActive();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.frequency.value = tones[k]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.35, t + 0.02); g.gain.setValueAtTime(0.35, t + 0.24); g.gain.linearRampToValueAtTime(0, t + 0.27);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.28);
      let best = -160;
      for (let i = 0; i < 8; i++) { await sleep(40); an.getFloatFrequencyData(f); best = Math.max(best, at(tones[k])); }
      snr.push(best - Math.max(-110, median(noise[k]))); pushWave(50 + Math.max(0, Math.min(45, snr[k])));
    }
    const raw = Math.max(0, median(snr));
    if (raw >= 6) return { raw, metrics: { snr, sr: ctx.sampleRate, primary: `${fmt(raw)} dB`, secondary: `Altavoz y micro · ${sr}` } };
    if (silent) return { raw: 0, na: ctx.state === 'running' ? 'El micrófono no da señal' : 'Audio en pausa: toca Empezar otra vez', metrics: { snr, primary: 'N/D', error: `audio ${ctx.state} ${ctx.currentTime.toFixed(2)}` } };
    return { raw: 1, noScore: true, na: 'Funciona, pero sube el volumen', metrics: { snr, primary: 'Activo', secondary: `Micro a ${sr}; no oye el altavoz` } };
  }
  async function testMic() {
    if (state.labMicResult) return state.labMicResult;
    if (!state.optMic) return { raw: 0, na: 'Desactivado por ti', metrics: { primary: '—' } };
    const media = state.media || await grabMedia(false, true);
    let m = null;
    try {
      if (!media.mic) return failed(media.err.mic, 'micrófono');
      m = await openMic(media.mic); await sleep(200);
      return await toneTest(m);
    } catch (e) { if (e.message === 'ABORTED') throw e; return failed(e, 'micrófono'); }
    finally { if (m) m.close(); stopStream(media.mic); media.mic = null; }
  }
  // Táctil dentro de la prueba: unos segundos deslizando el dedo, con opción de saltar
  function sampleRate(stamps) {
    const d = stamps.slice(1).map((t, i) => t - stamps[i]).filter(x => x > 0.5 && x < 60);
    return d.length > 12 ? d.length * 1000 / d.reduce((a, b) => a + b, 0) : 0;
  }
  async function testTouch() {
    if (state.labTouchResult) return state.labTouchResult;
    if (!(navigator.maxTouchPoints > 0)) return { raw: 0, na: 'Sin pantalla táctil', metrics: { primary: 'N/D' } };
    const el = $('touch-step'), bar = $('touch-step-bar'), stamps = [];
    let id = null, skip = false, moved = 0, max = 0, last = 0;
    const live = new Set();
    const down = e => { if (e.target.closest('button')) return; live.add(e.pointerId); max = Math.max(max, live.size); if (id === null) id = e.pointerId; try { el.setPointerCapture(e.pointerId); } catch (x) {} };
    const move = e => {
      if (e.pointerId !== id) return;
      const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      (ev.length ? ev : [e]).forEach(p => stamps.push(p.timeStamp));
      const now = performance.now(); if (now - last < 100) moved += now - last; last = now;
      bar.style.width = `${Math.min(100, moved / 20)}%`;
    };
    const up = e => { live.delete(e.pointerId); if (e.pointerId === id) { id = null; stamps.push(NaN); } };
    const stop = () => { skip = true; };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); $('touch-step-skip').addEventListener('click', stop);
    bar.style.width = '0'; el.classList.remove('hidden');
    try {
      const t0 = performance.now();
      while (!skip && moved < 2000) { assertActive(); const t = performance.now() - t0; if ((!stamps.length && t > 9000) || t > 16000) break; await sleep(60); }
      const hz = sampleRate(stamps);
      if (!hz) return { raw: 0, na: 'Saltada: no has deslizado', metrics: { primary: '—' } };
      return { raw: hz, metrics: { hz, primary: `${fmt(hz)} Hz`, secondary: `Admite ${plural(navigator.maxTouchPoints, 'dedo')} · ${fmt(1000 / hz, 1)} ms entre muestras` } };
    } finally {
      el.classList.add('hidden'); $('touch-step-skip').removeEventListener('click', stop);
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
    }
  }
  async function testSensors() {
    const parts = [];
    let dspX = 0, batPct = null, charging = null, motionHz = 0;
    try {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, sec = 12;
      const run = async () => {
        const c = new OAC(2, 44100 * sec, 44100);
        for (let i = 0; i < 6; i++) {
          const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
          o.type = 'sawtooth'; o.frequency.value = 110 * (i + 1); f.frequency.value = 500 + i * 300; g.gain.value = 0.1;
          o.connect(f); f.connect(g); g.connect(c.destination); o.start();
        }
        const t0 = performance.now();
        await withTimeout(c.startRendering(), 5000);
        return sec * 1000 / Math.max(0.5, performance.now() - t0);
      };
      await run();
      dspX = median([await run(), await run(), await run()]);
    } catch (e) {}
    assertActive();
    if (navigator.getBattery) {
      const b = await withTimeout(navigator.getBattery().catch(() => null), 400, null);
      if (b) { batPct = Math.round(b.level * 100); charging = b.charging; parts.push(`Batería ${batPct}%${charging ? ' (cargando)' : ''}`); }
    }
    if ((await perm.read()).motion === 'granted') {
      let n = 0, gyro = false;
      const h = e => { if (e.accelerationIncludingGravity && e.accelerationIncludingGravity.x !== null) n++; if (e.rotationRate && e.rotationRate.alpha !== null) gyro = true; };
      window.addEventListener('devicemotion', h);
      await sleep(500);
      window.removeEventListener('devicemotion', h);
      motionHz = n * 2;
      if (motionHz) parts.push(`Acelerómetro${gyro ? ' y giroscopio' : ''} ${motionHz} Hz`);
    }
    try { if (navigator.vibrate && state.hw.mobile && navigator.vibrate(25)) parts.push('Vibración'); } catch (e) {}
    if (!parts.length) parts.push('Batería y movimiento no expuestos');
    const raw = dspX;
    if (!raw) return { raw: 0, na: 'Audio no disponible', metrics: { primary: 'N/D' } };
    return {
      raw,
      metrics: { dspX, batPct, charging, motionHz, primary: `DSP ${fmt(dspX, 1)}× RT`, secondary: parts.join(' · ') }
    };
  }

  // Kernels sostenidos por tiempo exacto para RAM y UFS dentro del modo Estrés personalizado
  async function testRamStress(ms) {
    const len = (state.hw.ram && state.hw.ram <= 3) ? 1048576 : 2097152;
    const a = new Float32Array(len), b = new Float32Array(len), c = new Float32Array(len);
    for (let i = 0; i < len; i += 4) { b[i] = (i & 1023) * 0.5 + 1; c[i] = (i & 511) * 0.25 + 2; }
    const wallStart = performance.now();
    let passes = 0, computeMs = 0, best = 0;
    while (performance.now() - wallStart < ms) {
      assertActive();
      const t0 = performance.now();
      for (let i = 0; i < len; i++) a[i] = b[i] + 3.14159 * c[i];
      const pass = Math.max(0.2, performance.now() - t0);
      computeMs += pass; if (passes) best = Math.max(best, (len * 12) / (1024 ** 3) / (pass / 1000));
      passes++;
      if (passes % 2 === 0) await sleep(0);
    }
    const gbSec = best || ((len * 12 * passes) / (1024 ** 3)) / Math.max(0.005, computeMs / 1000);
    return { raw: gbSec, metrics: { gbSec, primary: `${fmt(gbSec, 1)} GB/s` } };
  }

  async function testUfsStress(ms) {
    const dbName = 'OmniBench_Stress_IO';
    const wallStart = performance.now();
    try {
      if (typeof indexedDB === 'undefined') throw new Error('NO_IDB');
      const db = await Promise.race([
        new Promise((res, rej) => {
          const rq = indexedDB.open(dbName, 1);
          rq.onupgradeneeded = () => { if (!rq.result.objectStoreNames.contains('s')) rq.result.createObjectStore('s'); };
          rq.onsuccess = () => res(rq.result);
          rq.onerror = () => rej(rq.error);
        }),
        new Promise((_, rej) => setTimeout(() => rej(new Error('IO_TO')), 1400))
      ]);

      const blk = new Uint8Array(256 * 1024);
      for (let i = 0; i < blk.length; i += 64) blk[i] = (i * 13) & 255;
      let bytes = 0, slot = 0;
      const ioStart = performance.now();
      while (performance.now() - wallStart < ms) {
        assertActive();
        const ok = await withTimeout(new Promise((res, rej) => {
          const tx = db.transaction('s', 'readwrite');
          tx.objectStore('s').put(blk, `st_${slot % 8}`);
          tx.oncomplete = () => res(true);
          tx.onerror = () => rej(tx.error);
        }), 1200, false);
        if (!ok) break;
        bytes += blk.length;
        const rd = await withTimeout(new Promise((res, rej) => {
          const tx = db.transaction('s', 'readonly');
          const rq = tx.objectStore('s').get(`st_${slot % 8}`);
          rq.onsuccess = () => res(rq.result);
          rq.onerror = () => rej(rq.error);
        }), 1200, null);
        if (rd && rd.byteLength) bytes += rd.byteLength;
        slot++;
      }
      db.close();
      try { indexedDB.deleteDatabase(dbName); } catch (e) {}
      const mbSec = (bytes / (1024 * 1024)) / Math.max(0.02, (performance.now() - ioStart) / 1000);
      return { raw: mbSec, metrics: { mbSec, primary: `${fmt(mbSec, 0)} MB/s` } };
    } catch (err) {
      if (err.message === 'ABORTED') throw err;
      return { raw: 0, na: 'El navegador lo bloquea así', metrics: { mbSec: 0, primary: 'N/D' } };
    }
  }

  // Ejecutar una pieza individual (para el botón "Re-evaluar pieza" desde su ficha)
  const RUNNERS = {
    cpuSingle: testCpuSingle, cpuMulti: testCpuMulti, gpu: testGpu, ram: testRam, storage: testStorage, ai: testAi,
    display: testDisplay, network: testNetwork, camera: testCamera, mic: testMic, touch: testTouch, sensors: testSensors
  };
  const MODES = {
    quick:  { cpuSingle: 900,  cpuMulti: 1100, gpu: 1800, ram: 500,  storage: 700,  ai: 900,  display: 1100, network: 1500, mic: 1900, camera: 900 },
    medium: { cpuSingle: 2000, cpuMulti: 2400, gpu: 4000, ram: 1000, storage: 1500, ai: 1800, display: 1600, network: 2500, mic: 1900, camera: 2400 },
    full:   { cpuSingle: 3600, cpuMulti: 4500, gpu: 8000, ram: 1800, storage: 2600, ai: 3200, display: 2500, network: 4000, mic: 1900, camera: 2400 }
  };
  async function runTest(id, mode) {
    try { return await RUNNERS[id](MODES[mode][id] || 800); }
    catch (e) {
      if (e.message === 'ABORTED') throw e;
      console.error(id, e);
      return { raw: 0, na: 'Error en la prueba', metrics: { primary: 'N/D' } };
    }
  }
  async function runSinglePiece(id) {
    if (state.running) { toast('Espera a que termine la prueba en curso.'); return; }
    if (id === 'touch' || id === 'camera' || id === 'mic') { closeModal(); setView('lab'); setLab(id); return; }
    closeModal();
    state.running = true; state.aborted = false; perm.awake(true);
    toast(`Midiendo: ${TEST[id].name}…`);
    try {
      const r = await runTest(id, 'medium');
      const results = { ...(state.lastRun ? state.lastRun.results : {}), [id]: r };
      saveRun(results, state.lastRun ? state.lastRun.mode : 'piece', false);
      renderAll();
      openPieceModal(id);
    } catch (e) {} finally { state.running = false; state.aborted = false; perm.awake(false); }
  }
  function saveRun(results, mode, log) {
    state.lastRun = { rev: REV, t: Date.now(), mode, results, device: state.myDevice };
    state.page = -1;
    saveStore('ob7_last', state.lastRun);
    if (!log) return;
    const raws = {};
    TESTS.forEach(t => { const r = results[t.id]; if (r && r.raw > 0) raws[t.id] = { raw: +r.raw.toPrecision(5), noScore: r.noScore || undefined, kind: r.kind }; });
    const hist = loadStore(KEYS.HISTORY, []);
    const list = (Array.isArray(hist) ? hist : []).filter(h => h && h.raws && h.rev === REV);
    list.unshift({ rev: REV, t: state.lastRun.t, mode, raws, d: state.myDevice });
    saveStore(KEYS.HISTORY, list.slice(0, 30));
  }
  async function runStandardSuite(motion) {
    state.running = true;
    state.aborted = false;
    state.wave = [];
    state.waveTemp = [];
    state.waveRefLine = null;
    document.getElementById('stress-chart-wrap').classList.add('hidden');
    document.getElementById('btn-stage-mode').classList.add('hidden');
    document.getElementById('wave-label').textContent = 'Estabilidad';
    document.getElementById('wave-metric').textContent = '';
    saveStore('ob8_perm', 1);
    const mode = state.mode in MODES ? state.mode : 'quick';
    const results = {};
    setRunButtons(true, 'Detener');
    $('score-caption').textContent = 'Índice';
    $('score-val').textContent = '···';
    $('score-badge').textContent = 'Midiendo';
    setArc(0, '#0071e3');
    $('hud-right').textContent = '';
    renderBenchMatrix({}, null);
    const EXTRA = id => ({ cpuSingle: 1200, cpuMulti: 500, gpu: 800, ai: 1100 }[id] || 0);
    // Lo que necesita al usuario va primero; después, todo corre solo
    const lead = ['camera', 'mic', 'touch'], order = [...lead.map(id => TEST[id]), ...TESTS.filter(t => !lead.includes(t.id))];
    const total = order.reduce((s, t) => s + ((MODES[mode][t.id] || 300) + EXTRA(t.id)), 0);
    let done = 0;
    try {
      await motion;
      const cam = state.optCamera && !state.labCamResult, mic = state.optMic && !state.labMicResult;
      if ((cam || mic) && !env.kind) {
        setStage(true, 'camera', 'Permisos', 'Elige Permitir en el aviso del navegador.');
        setProg(0, 'Esperando tu permiso para cámara y micro…');
        state.media = await grabMedia(cam, mic);
      } else state.media = { cam: null, mic: null, err: { camera: { name: 'NotAllowedError' }, mic: { name: 'NotAllowedError' } } };
      for (const t of order) {
        assertActive();
        setProg(100 * done / total, `${t.name}…`);
        $('hud-left').textContent = t.short;
        if (t.id === 'touch' && state.media) { stopStream(state.media.cam); stopStream(state.media.mic); }
        if (t.id === 'gpu') { resizeCanvases(); setStage(false); }
        else setStage(true, t.icon, t.name, t.desc);
        renderBenchMatrix(results, t.id);
        await sleep(t.id === 'gpu' ? 220 : 90);
        results[t.id] = await runTest(t.id, mode);
        done += (MODES[mode][t.id] || 300) + EXTRA(t.id);
        const idx = indexOf(results);
        if (idx) { $('score-val').textContent = fmt(idx); setArc(Math.min(100, idx / 10)); }
      }
      const miss = TESTS.filter(t => !(results[t.id].raw > 0));
      setProg(100, miss.length ? `${TESTS.length - miss.length} de ${TESTS.length} medidas · faltan: ${miss.map(t => t.short).join(', ')}` : 'Las 12 pruebas, completadas');
      saveRun(results, mode, true);
      showDone('Prueba completada');
    } catch (e) {
      if (e.message !== 'ABORTED') console.error(e);
      setProg(0, 'Prueba detenida: no se ha guardado nada');
      setStage(true, 'sensors', 'Detenida', 'Pulsa Empezar para hacerla de nuevo.');
      $('hud-left').textContent = 'LISTO';
    } finally {
      if (state.media) { stopStream(state.media.cam); stopStream(state.media.mic); state.media = null; }
      state.running = false; state.aborted = false;
      setRunButtons(false);
      renderAll();
    }
  }
  // El resultado en palabras: cuántos móviles deja atrás y para qué da
  const USES = [[850, 'Va sobrado para juegos y vídeo.'], [550, 'Va bien con juegos y apps pesadas.'], [330, 'Bien para el día a día y juegos sencillos.'], [0, 'Para lo básico: mensajes, web y vídeos.']];
  function plainResult() {
    const m = measured(), p = m && placeOf('cpu', m.cpu); if (!p) return null;
    const behind = p.total - p.pos, t = trend();
    return {
      title: p.pos === 1 ? 'El más rápido de la lista' : behind ? `Más rápido que ${behind} de ${p.total - 1} móviles` : 'El más lento de la lista',
      sub: t && Math.abs(t.diff) >= 5 ? `${signed(t.diff)} que la prueba anterior.` : USES.find(([n]) => (indexOf(state.lastRun.results) || 0) >= n)[1]
    };
  }
  function showDone(title) {
    const r = plainResult();
    setStage(true, 'cpuSingle', r ? r.title : title, r ? r.sub : 'Mira Piezas para ver el detalle.');
    $('stage-go').classList.toggle('hidden', !r);
    $('hud-left').textContent = $('hud-right').textContent = '';
  }
  function startRun() {
    if (state.running) return;
    // Audio y movimiento tienen que activarse dentro de este mismo toque
    audio.wake();
    const motion = perm.motion();
    if (state.mode === 'endless') runEndlessStress(); else runStandardSuite(motion);
  }
  // MODO ESTRÉS PERSONALIZADO: CPU / GPU / RAM / UFS + Segundos o Sin Fin + Gráfico Estabilidad/Throttle/Temp
  async function runEndlessStress() {
    const cfg = state.stressCfg;
    const activeParts = ['cpu', 'gpu', 'ram', 'ufs'].filter(k => cfg.parts[k]);
    if (activeParts.length === 0) {
      toast('Selecciona al menos un componente (CPU, GPU, RAM o disco).');
      return;
    }

    const targetSec = cfg.endless ? 0 : Math.max(10, Math.min(3600, parseInt(cfg.seconds, 10) || 60));
    const partLabels = { cpu: 'CPU', gpu: 'GPU', ram: 'RAM', ufs: 'Disco' };
    const partLoad = { cpu: 0.38, gpu: 0.48, ram: 0.14, ufs: 0.16 };
    const partWeights = { cpu: 0.34, gpu: 0.38, ram: 0.14, ufs: 0.14 };

    state.running = true;
    state.aborted = false;
    state.wave = [];
    state.waveTemp = [];
    state.waveRefLine = 85;
    state.stressSeries = [];
    state.stressViewChart = !cfg.parts.gpu; // Si GPU está off, mostrar gráfico en vivo a pantalla completa
    state.pressureState = null;

    setRunButtons(true, 'Parar y evaluar');
    document.getElementById('wave-label').textContent = 'Estab.';
    document.getElementById('wave-metric').textContent = '';
    document.getElementById('score-caption').textContent = 'Estabilidad';
    document.getElementById('score-val').textContent = '100%';
    document.getElementById('score-badge').textContent = 'Iniciando';
    document.getElementById('score-subline').textContent = '~32°C · 0%';
    setArc(100, '#10b981');

    const stageModeBtn = document.getElementById('btn-stage-mode');
    stageModeBtn.classList.toggle('hidden', !cfg.parts.gpu);
    updateStressStageView();

    // Observar presión térmica real del sistema si el navegador soporta Compute Pressure API
    let pressureObs = null;
    if (typeof PressureObserver !== 'undefined') {
      try {
        pressureObs = new PressureObserver(records => {
          const r = records[records.length - 1];
          if (r && r.state) state.pressureState = r.state;
        });
        pressureObs.observe('cpu', { sampleInterval: 1000 }).catch(() => {});
      } catch (e) { pressureObs = null; }
    }

    // Comprobar si está cargando (añade calor real al chasis)
    let isCharging = false;
    if (navigator.getBattery) {
      try {
        const b = await Promise.race([navigator.getBattery(), new Promise(r => setTimeout(() => r(null), 300))]);
        if (b) isCharging = !!b.charging;
      } catch (e) {}
    }

    const totalLoad = activeParts.reduce((s, k) => s + partLoad[k], 0);
    const baseTemp = 31.5 + (isCharging ? 2.2 : 0);
    const tStart = performance.now();

    // Temporizador de precisión para corte exacto al alcanzar los segundos configurados
    let timedFinished = false;
    const clockTimer = setInterval(() => {
      if (state.aborted || !state.running) return;
      const el = (performance.now() - tStart) / 1000;
      if (targetSec > 0) {
        const rem = Math.max(0, targetSec - el);
        const pct = Math.min(100, (el / targetSec) * 100);
        setProg(pct, `Estrés ${activeParts.map(k => partLabels[k]).join('+')} · ${fmtTime(el)} / ${fmtTime(targetSec)} (-${Math.ceil(rem)}s)`);
        if (el >= targetSec) {
          timedFinished = true;
          triggerAbort();
        }
      } else {
        setProg(100, `Estrés ${activeParts.map(k => partLabels[k]).join('+')} · ${fmtTime(el)} · Sin fin`);
      }
    }, 250);

    let cycle = 0, minPct = 100, sumPct = 0, maxTemp = baseTemp, lastTemp = baseTemp;
    let sumFps = 0, fpsCount = 0;
    const partStats = {};
    activeParts.forEach(k => { partStats[k] = { peak: 0, last: 0, minPct: 100, lastPct: 100, primary: '—' }; });

    // Ajuste inteligente de duración por ciclo para tener suficientes muestras en tests cortos
    const sliceMs = targetSec > 0 && targetSec <= 25
      ? Math.max(320, Math.round(950 / activeParts.length))
      : Math.max(450, Math.round(1450 / activeParts.length));

    const renderStressMatrix = (curPct, curTemp, elapsedSec) => {
      const drop = Math.max(0, 100 - curPct);
      const partTiles = activeParts.map(k => {
        const st = partStats[k];
        const cCls = st.lastPct >= 88 ? 'text-emerald-500' : st.lastPct >= 76 ? 'text-amber-500' : 'text-red-500';
        return `
          <div class="rounded-lg bg-zinc-50 dark:bg-surface-950 border border-black/[0.05] dark:border-white/[0.06] px-1.5 py-1 text-center min-w-0">
            <div class="text-[10px] uppercase text-zinc-600 truncate dark:text-zinc-400">${partLabels[k]} · ${st.lastPct}%</div>
            <div class="text-[11px] font-semibold font-mono tnum truncate ${cCls}">${st.primary}</div>
          </div>
        `;
      }).join('');

      document.getElementById('bench-matrix').innerHTML = `
        <div class="rounded-lg bg-zinc-50 dark:bg-surface-950 border border-black/[0.05] dark:border-white/[0.06] px-1.5 py-1 text-center">
          <div class="text-[10px] uppercase text-zinc-600 dark:text-zinc-400">Caída</div>
          <div class="text-[11px] font-semibold font-mono tnum ${drop <= 10 ? 'text-emerald-500' : drop <= 22 ? 'text-amber-500' : 'text-red-500'}">-${drop}%</div>
        </div>
        <div class="rounded-lg bg-zinc-50 dark:bg-surface-950 border border-black/[0.05] dark:border-white/[0.06] px-1.5 py-1 text-center">
          <div class="text-[10px] uppercase text-zinc-600 dark:text-zinc-400">Temp est.</div>
          <div class="text-[11px] font-semibold font-mono tnum text-orange-500">~${fmt(curTemp, 1)}°C</div>
        </div>
        ${partTiles}
      `;
    };

    renderStressMatrix(100, baseTemp, 0);

    try {
      while (!state.aborted) {
        cycle++;
        const elapsedBefore = (performance.now() - tStart) / 1000;
        if (targetSec > 0 && elapsedBefore >= targetSec) { timedFinished = true; break; }
        document.getElementById('hud-left').textContent = `Ciclo ${cycle}`;

        let weightedSum = 0, wTotal = 0;

        for (const part of activeParts) {
          assertActive();
          const remMs = targetSec > 0 ? Math.max(250, (targetSec * 1000) - (performance.now() - tStart)) : sliceMs;
          const runMs = Math.min(sliceMs, remMs);
          let r = null;

          if (part === 'gpu') {
            r = await testGpu(runMs, true);
            if (r.metrics && r.metrics.avgFps) { sumFps += r.metrics.avgFps; fpsCount++; }
            partStats.gpu.primary = r.metrics.primary.replace('FLOPS', 'F');
          } else if (part === 'cpu') {
            r = await testCpuMulti(runMs, true);
            partStats.cpu.primary = `${fmt(r.metrics.mops || 0, 0)} Mops`;
          } else if (part === 'ram') {
            r = await testRamStress(runMs);
            partStats.ram.primary = r.metrics.primary;
          } else if (part === 'ufs') {
            r = await testUfsStress(runMs);
            partStats.ufs.primary = r.metrics.primary;
          }

          if (r && r.raw > 0) {
            const st = partStats[part];
            if (r.raw > st.peak) st.peak = r.raw;
            st.last = r.raw;
            st.lastPct = Math.max(1, Math.min(100, Math.round((r.raw / st.peak) * 100)));
            st.minPct = Math.min(st.minPct, st.lastPct);
            weightedSum += (r.raw / st.peak) * partWeights[part];
            wTotal += partWeights[part];
          }
        }

        if (wTotal === 0) break;
        // Cada pieza se compara con su propio máximo sin comprimir: una caída del 30% se ve como 30%
        const curPct = Math.max(1, Math.min(100, Math.round((weightedSum / wTotal) * 100)));
        const curThrottle = Math.max(0, 100 - curPct);
        const elapsedSec = (performance.now() - tStart) / 1000;

        // Modelo térmico calibrado por carga real, tiempo, caída por throttle y Compute Pressure API
        const pressureBoost = { nominal: 0, fair: 3.2, serious: 6.8, critical: 10.5 }[state.pressureState] || 0;
        const loadHeat = Math.min(14.5, totalLoad * 12.2) * (1 - Math.exp(-elapsedSec / 48));
        const throttleHeat = curThrottle * 0.24;
        const targetTemp = Math.min(56.5, baseTemp + loadHeat + throttleHeat + pressureBoost);
        lastTemp = Math.round((lastTemp * 0.55 + targetTemp * 0.45) * 10) / 10;
        maxTemp = Math.max(maxTemp, lastTemp);

        minPct = Math.min(minPct, curPct);
        sumPct += curPct;

        const sample = {
          cycle, t: Math.round(elapsedSec * 10) / 10, pct: curPct, throttle: curThrottle, temp: lastTemp,
          parts: Object.fromEntries(activeParts.map(k => [k, partStats[k].lastPct]))
        };
        state.stressSeries.push(sample);

        const drop = Math.max(0, 100 - minPct);
        const color = curPct >= 88 ? '#10b981' : curPct >= 76 ? '#f59e0b' : '#ef4444';

        document.getElementById('score-val').textContent = `${curPct}%`;
        document.getElementById('score-badge').textContent = drop <= 8 ? 'Estable' : drop <= 20 ? 'Baja un poco' : 'Baja mucho';
        document.getElementById('score-subline').textContent = `~${fmt(lastTemp, 0)}°C · −${curThrottle}%`;
        document.getElementById('hud-right').textContent = `${curPct}% · ~${fmt(lastTemp, 1)}°C`;
        document.getElementById('wave-metric').textContent = `mín ${minPct}% · ~${fmt(maxTemp, 0)}°C`;
        setArc(curPct, color);
        pushWave(curPct, 85, lastTemp);
        renderStressMatrix(curPct, lastTemp, elapsedSec);

        if (state.stressViewChart) {
          drawStressChart(document.getElementById('stress-stage-canvas'), state.stressSeries, { compact: true });
        }
      }
    } catch (err) {
      if (err.message !== 'ABORTED') console.error(err);
    } finally {
      clearInterval(clockTimer);
      if (pressureObs) { try { pressureObs.disconnect(); } catch (e) {} }
      state.running = false;
      state.aborted = false;
      setRunButtons(false);
      stageModeBtn.classList.add('hidden');

      const totalSec = Math.max(1, Math.round((performance.now() - tStart) / 1000));
      if (state.stressSeries.length > 0) {
        const avgPct = Math.round(sumPct / state.stressSeries.length);
        const avgFps = fpsCount > 0 ? (sumFps / fpsCount) : null;
        const maxDrop = Math.max(0, 100 - minPct);
        const verdict = minPct >= 90 ? 'Muy estable' : minPct >= 78 ? 'Baja algo al calentarse' : 'Baja mucho al calentarse';
        const partSummary = activeParts.map(k => ({
          id: k, label: partLabels[k], minPct: partStats[k].minPct, lastPct: partStats[k].lastPct,
          drop: Math.max(0, 100 - partStats[k].minPct), primary: partStats[k].primary
        }));

        state.lastStress = {
          cycles: state.stressSeries.length, totalSec, targetSec, avgPct, minPct, maxDrop,
          avgFps, maxTemp, finalTemp: lastTemp, pressure: state.pressureState,
          verdict, parts: partSummary, series: [...state.stressSeries]
        };

        state.stressViewChart = true;
        updateStressStageView();
        drawStressChart(document.getElementById('stress-stage-canvas'), state.lastStress.series, { compact: true });
        setProg(100, `${timedFinished ? 'Estrés completado' : 'Estrés evaluado'} (${state.stressSeries.length} ciclos · ${fmtTime(totalSec)})`);
        document.getElementById('hud-left').textContent = 'INFORME';
        document.getElementById('hud-right').textContent = `Media ${avgPct}%`;
        openStressModal(state.lastStress);
      } else {
        document.getElementById('stress-chart-wrap').classList.add('hidden');
        setProg(0, 'Estrés detenido antes de completar el primer ciclo');
        setStage(true, 'sensors', 'Detenido', 'Modo Estrés cancelado.');
      }
      renderBenchMatrix(state.lastRun ? state.lastRun.results : {}, null);
      if (state.stressSeries.length === 0) renderScore();
    }
  }

  function updateStressStageView() {
    const wrap = document.getElementById('stress-chart-wrap');
    const btn = document.getElementById('btn-stage-mode');
    if (state.stressViewChart) {
      wrap.classList.remove('hidden');
      setStage(false);
      if (btn) btn.textContent = 'Ver 3D';
      requestAnimationFrame(() => {
        resizeCanvases();
        drawStressChart(document.getElementById('stress-stage-canvas'), state.stressSeries, { compact: true });
      });
    } else {
      wrap.classList.add('hidden');
      if (state.running) setStage(false);
      if (btn) btn.textContent = 'Gráfico';
    }
  }

  function openStressModal(s) {
    const tone = s.minPct >= 90 ? 'text-emerald-500' : s.minPct >= 78 ? 'text-amber-500' : 'text-red-500';
    const partsList = Array.isArray(s.parts) ? s.parts : [];
    const partsHtml = partsList.length > 0 ? `
      <div class="grid grid-cols-2 gap-1.5">
        ${partsList.map(p => `
          <div class="rounded-lg bg-zinc-50 dark:bg-surface-950 border border-black/[0.05] dark:border-white/[0.06] px-2.5 py-1.5 flex items-center justify-between gap-1">
            <div class="min-w-0">
              <div class="text-[11px] font-semibold">${p.label}</div>
              <div class="text-[10.5px] font-mono text-zinc-600 truncate dark:text-zinc-400">${p.primary}</div>
            </div>
            <div class="text-right shrink-0">
              <div class="text-[12px] font-mono font-semibold tnum ${p.minPct >= 88 ? 'text-emerald-500' : p.minPct >= 76 ? 'text-amber-500' : 'text-red-500'}">${p.minPct}%</div>
              <div class="text-[10.5px] font-mono text-zinc-600 tnum dark:text-zinc-400">-${p.drop}%</div>
            </div>
          </div>
        `).join('')}
      </div>
    ` : '';

    openModal(
      'Informe de estrés',
      `${s.cycles} ciclos · ${fmtTime(s.totalSec)}${s.targetSec > 0 ? ` / ${fmtTime(s.targetSec)}` : ' · Sin fin'}${{ fair: ' · carga media', serious: ' · carga alta', critical: ' · carga máxima' }[s.pressure] || ''}`,
      `
      <div class="rounded-xl bg-zinc-50 dark:bg-surface-950 border border-black/[0.06] dark:border-white/[0.07] p-2.5 text-center">
        <div class="text-[10.5px] text-zinc-600 dark:text-zinc-400">Resultado</div>
        <div class="text-sm font-semibold mt-0.5 ${tone}">${s.verdict}</div>
      </div>

      <!-- Gráfico completo Estabilidad % + Temp Est. °C -->
      <div class="rounded-xl bg-zinc-50 dark:bg-surface-950 border border-black/[0.06] dark:border-white/[0.07] p-2 space-y-1.5">
        <div class="flex items-center justify-between px-1 text-[10.5px] font-mono text-zinc-600 dark:text-zinc-400">
          <span class="flex items-center gap-1.5">
            <span class="inline-block w-2 h-0.5 bg-emerald-500 rounded"></span>Estabilidad (%)
            <span class="inline-block w-2 h-0.5 bg-orange-500 rounded ml-1"></span>Temp. est. (°C)
          </span>
          <span class="text-amber-500">Umbral 85%</span>
        </div>
        <div class="w-full h-32">
          <canvas id="modal-stress-chart" class="block w-full h-full"></canvas>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-1.5">
        <div class="rounded-xl bg-zinc-50 dark:bg-surface-950 border border-black/[0.05] dark:border-white/[0.06] p-2">
          <div class="text-[10.5px] uppercase text-zinc-600 dark:text-zinc-400">Estabilidad media</div>
          <div class="text-sm font-semibold font-mono tnum">${s.avgPct}% <span class="text-[11px] text-zinc-600 dark:text-zinc-400">(mín. ${s.minPct}%)</span></div>
        </div>
        <div class="rounded-xl bg-zinc-50 dark:bg-surface-950 border border-black/[0.05] dark:border-white/[0.06] p-2">
          <div class="text-[10.5px] uppercase text-zinc-600 dark:text-zinc-400">Caída máxima</div>
          <div class="text-sm font-semibold font-mono tnum">-${s.maxDrop}%</div>
        </div>
        <div class="rounded-xl bg-zinc-50 dark:bg-surface-950 border border-black/[0.05] dark:border-white/[0.06] p-2">
          <div class="text-[10.5px] uppercase text-zinc-600 dark:text-zinc-400">Temp. estimada</div>
          <div class="text-sm font-semibold font-mono tnum text-orange-500">~${fmt(s.maxTemp || 36, 1)}°C <span class="text-[11px] text-zinc-600 dark:text-zinc-400">pico</span></div>
        </div>
        <div class="rounded-xl bg-zinc-50 dark:bg-surface-950 border border-black/[0.05] dark:border-white/[0.06] p-2">
          <div class="text-[10.5px] uppercase text-zinc-600 dark:text-zinc-400">${s.avgFps ? 'GPU media' : 'Piezas'}</div>
          <div class="text-sm font-semibold font-mono tnum">${s.avgFps ? fmtFlops(s.avgFps) : `${partsList.length} a la vez`}</div>
        </div>
      </div>

      ${partsHtml}

      <p class="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
        ${s.minPct >= 90
          ? 'Tu móvil disipa bien: mantuvo el rendimiento durante toda la prueba.'
          : s.minPct >= 78
          ? 'El móvil reduce velocidad para no calentarse. Es normal en una prueba larga.'
          : 'El móvil pierde mucha velocidad con el calor. Quita la funda, baja el brillo y repite sin cargarlo.'}
        La temperatura es una estimación: el navegador no da acceso al sensor.
      </p>

      <button id="m-stress-copy" type="button" class="w-full py-2 rounded-xl border border-black/[0.08] dark:border-white/[0.1] text-xs font-medium hover:bg-zinc-100 dark:hover:bg-surface-800 transition">
        Copiar datos
      </button>
    `);

    requestAnimationFrame(() => {
      const mc = document.getElementById('modal-stress-chart');
      if (mc && mc.parentElement) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const r = mc.parentElement.getBoundingClientRect();
        mc.width = Math.max(240, Math.round(r.width * dpr));
        mc.height = Math.max(120, Math.round(r.height * dpr));
        drawStressChart(mc, s.series || [], { compact: false });
      }
    });

    const btnCopy = document.getElementById('m-stress-copy');
    if (btnCopy) {
      btnCopy.addEventListener('click', () => {
        const ok = copyText(JSON.stringify({ app: 'OmniBench Stress', hw: state.hw, stress: s }, null, 2));
        toast(ok ? 'Informe de estrés copiado.' : 'No se pudo copiar.');
      });
    }
  }
  /* =====================================================================
   * 7. VISTAS
   * ===================================================================== */
  const box = 'rounded-lg bg-zinc-50 dark:bg-surface-950 border border-black/[0.05] dark:border-white/[0.06]';
  const btnGhost = 'w-full py-2.5 rounded-xl border border-black/[0.08] dark:border-white/[0.1] text-xs font-medium hover:bg-zinc-100 dark:hover:bg-surface-800 transition';
  const btnMain = 'w-full py-2.5 rounded-xl text-xs font-semibold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 transition';

  function renderBenchMatrix(results, activeId) {
    $('bench-matrix').innerHTML = TESTS.map(t => {
      const r = results[t.id], s = scoreOf(t.id, results);
      const val = s ? fmt(s) : r && r.raw > 0 ? esc(r.metrics.primary) : r ? 'Falta' : activeId === t.id ? '···' : '·';
      return `<button type="button" data-piece="${t.id}" class="${box} px-1 py-1 text-center min-w-0 ${activeId === t.id ? 'ring-1 ring-[#0071e3]' : ''}">
        <span class="block text-[10px] text-zinc-600 dark:text-zinc-400 truncate">${t.short}</span>
        <span class="block text-[12px] font-semibold font-mono tnum truncate ${r && !(r.raw > 0) ? 'text-amber-800 dark:text-amber-400 font-sans' : ''}">${val}</span></button>`;
    }).join('');
  }
  function renderScore() {
    const res = state.lastRun && state.lastRun.results, idx = res ? indexOf(res) : null;
    $('score-caption').textContent = 'Índice';
    if (!idx) { $('score-val').textContent = '—'; $('score-badge').textContent = 'Listo'; $('score-subline').textContent = '1000 = gama alta'; setArc(0, '#0071e3'); return; }
    $('score-val').textContent = fmt(idx);
    $('score-badge').textContent = idx >= 850 ? 'Gama alta' : idx >= 550 ? 'Media-alta' : idx >= 330 ? 'Gama media' : 'Entrada';
    $('score-subline').textContent = '1000 = gama alta';
    setArc(Math.min(100, idx / 10), '#0071e3');
  }

  // Si conozco tu modelo, la CPU se juzga contra lo que debería dar su chip, no contra una gama genérica
  function ownRef(id) {
    const d = myDevice(), k = { cpuSingle: 'sc', cpuMulti: 'mc' }[id];
    return d && !d.est && k ? { points: pts(k, d), name: d.n } : null;
  }
  function ratioOf(t, results) {
    const s = scoreOf(t.id, results);
    if (!s) return null;
    const own = ownRef(t.id);
    return s / (own ? own.points : 1000 * t.tiers[activeTier()]);
  }
  function verdictOf(q) {
    if (q === null) return { txt: 'Sin medir', cls: 'text-zinc-600 dark:text-zinc-400', bar: '#a1a1aa' };
    if (q >= 1.25) return { txt: 'Muy bien', cls: 'text-sky-700 dark:text-sky-400', bar: '#0ea5e9' };
    if (q >= 0.8) return { txt: 'Bien', cls: 'text-emerald-700 dark:text-emerald-400', bar: '#10b981' };
    if (q >= 0.55) return { txt: 'Algo justo', cls: 'text-amber-800 dark:text-amber-400', bar: '#f59e0b' };
    return { txt: 'Bajo', cls: 'text-red-600 dark:text-red-400', bar: '#ef4444' };
  }
  function renderPieces() {
    const results = state.lastRun ? state.lastRun.results : {};
    const wide = window.matchMedia('(min-width: 768px)').matches;
    $('pieces-grid').innerHTML = TESTS.filter(t => wide || t.group === state.pgroup).map(t => {
      const r = results[t.id], q = ratioOf(t, results), v = verdictOf(q);
      return `<button type="button" data-piece="${t.id}" class="panel-card rounded-xl p-2.5 text-left flex flex-col justify-between min-h-0 overflow-hidden">
        <span class="flex items-center justify-between gap-1 text-zinc-600 dark:text-zinc-400"><span class="flex items-center gap-1.5 min-w-0">${ICONS[t.icon]}<span class="text-[11px] font-medium truncate">${t.name}</span></span></span>
        <span class="block min-w-0"><span class="piece-val block text-base font-semibold font-mono tnum truncate">${scoreOf(t.id, results) ? fmt(scoreOf(t.id, results)) : esc(r ? r.metrics.primary : '—')}</span>${scoreOf(t.id, results) ? `<span class="block text-[10.5px] text-zinc-600 dark:text-zinc-400 truncate">${esc(r.metrics.primary)}</span>` : ''}</span>
        <span class="block"><span class="flex justify-between gap-1 text-[10.5px]"><span class="${v.cls} font-medium truncate">${r && r.na ? esc(r.na) : v.txt}</span><span class="font-mono tnum text-zinc-600 dark:text-zinc-400">${q ? `${Math.round(q * 100)}%` : ''}</span></span>
        <span class="block h-1 mt-1 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden"><span class="block h-full rounded-full" style="width:${q ? Math.min(100, q * 80) : 0}%;background:${v.bar}"></span></span></span>
      </button>`;
    }).join('');
    document.querySelectorAll('.pgroup-btn').forEach(b => segStyle(b, b.dataset.pgroup === state.pgroup));
    const low = TESTS.filter(t => { const q = ratioOf(t, results); return q !== null && q < 0.55; });
    const any = TESTS.some(t => scoreOf(t.id, results));
    $('pieces-verdict').textContent = !any ? 'Sin pruebas todavía' : low.length ? `${low.length} por debajo: ${low.map(t => t.short).join(', ')}` : 'Todo dentro de lo esperado';
    $('pieces-dot').style.background = !any ? '#a1a1aa' : low.length ? '#f59e0b' : '#10b981';
    $('pieces-sub').textContent = !any ? 'Haz la prueba para ver cada pieza' : `Comparado con la gama ${TIER_LONG[activeTier()]}`;
    $('pieces-go').classList.toggle('hidden', any || state.running);
  }
  function openPieceModal(id) {
    const t = TEST[id], results = state.lastRun ? state.lastRun.results : {}, r = results[id];
    const s = scoreOf(id, results), v = verdictOf(ratioOf(t, results));
    const cur = activeTier();
    const scale = Object.entries(t.tiers).map(([k, f]) => {
      let ref = '';
      if (t.w > 5 && id !== 'ram') ref = `${fmt(1000 * f)} puntos`;
      else ref = `${fmt(t.flag * f, t.dec)} ${t.unit}`;
      return `<div class="flex items-center justify-between py-1.5 text-[12px] ${k === cur ? 'font-semibold' : 'text-zinc-600 dark:text-zinc-400'}"><span>${TIER_NAMES[k]}${k === cur ? ' · tu gama' : ''}</span><span class="font-mono tnum">${ref}</span></div>`;
    }).join('');
    const lab = ['touch', 'camera', 'mic'].includes(id), own = ownRef(id), q = ratioOf(t, results);
    const mine = own && s ? `<div class="${box} p-3 text-[12px] flex justify-between gap-2"><span class="text-zinc-600 dark:text-zinc-400">Esperado en ${esc(own.name)}</span><span class="shrink-0 font-mono tnum font-semibold">${fmt(own.points)} · tú ${fmt(s)} (${Math.round(q * 100)}%)</span></div>` : '';
    const tip = q !== null && q < 0.7 && ['cpuSingle', 'cpuMulti', 'gpu', 'ai'].includes(id) ? '<p class="text-[12px] leading-relaxed text-amber-800 dark:text-amber-400">Más bajo de lo esperado. Suele deberse al ahorro de batería, al móvil caliente o cargando, o a otras apps abiertas. Desactiva el ahorro, espera un minuto y repite.</p>' : '';
    openModal(t.name, r && r.na ? r.na : v.txt, `
      <div class="${box} p-3 text-center"><div class="text-xl font-semibold font-mono tnum">${esc(r ? r.metrics.primary : '—')}</div>
        <div class="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1">${esc(r && r.metrics.secondary || (r ? '' : 'Aún sin medir'))}</div>
        ${s ? `<div class="text-[12px] font-mono mt-1.5 ${v.cls}">${fmt(s)} puntos</div>` : ''}</div>
      ${mine}${tip}
      <p class="text-[12px] leading-relaxed text-zinc-600 dark:text-zinc-300">${t.desc}</p>
      <div class="${box} px-3 py-1 divide-y divide-black/[0.05] dark:divide-white/[0.06]">${scale}</div>
      ${id.startsWith('cpu') || id === 'gpu' || id === 'ai' ? '<p class="text-[11px] text-zinc-600 dark:text-zinc-400">Estas referencias suben solas cuando entran móviles más rápidos en el catálogo.</p>' : '<p class="text-[11px] text-zinc-600 dark:text-zinc-400">Referencias orientativas propias de OmniBench, medidas dentro del navegador.</p>'}
      <button type="button" data-rerun="${id}" class="${btnMain}">${lab ? 'Medir en el Lab' : r ? 'Volver a medir' : 'Medir ahora'}</button>`);
  }
  function segStyle(b, on) {
    ['bg-white', 'dark:bg-surface-800', 'text-zinc-900', 'dark:text-white', 'shadow-sm'].forEach(c => b.classList.toggle(c, on));
    ['text-zinc-600', 'dark:text-zinc-400'].forEach(c => b.classList.toggle(c, !on));
    b.setAttribute('aria-pressed', String(on));
  }

  /* ---------- Equipos ---------- */
  const CATS = {
    similar: { key: 'cpu', hint: 'Los más parecidos a ti · procesador' },
    news:    { key: 'cpu', hint: 'Lanzamientos recientes · procesador' },
    cpu:     { key: 'sc',  hint: 'Procesador, un núcleo' },
    multi:   { key: 'mc',  hint: 'Procesador, todos los núcleos' },
    gpu:     { key: 'gpu', hint: '' },
    ai:      { key: 'ai',  hint: '' }
  };
  const lastYear = () => Math.max(...catalog.devices.map(d => d.y));
  // «add» solo lo llevan los móviles que ha traído la actualización
  const isNew = d => !!d.add && daysSince(d.add) <= 60;
  const gpuApi = () => state.gpuApi || myApi();
  const inTable = (d, key) => d[key] && (!byApi(key) || d.api === gpuApi());
  function compareList() {
    const { key } = CATS[state.cat], q = state.query.trim().toLowerCase(), me = measured();
    const hit = d => `${d.b} ${d.n} ${d.c}`.toLowerCase().includes(q);
    if (state.cat === 'news' && !q) {
      const y = lastYear(), l = catalog.devices.filter(d => d[key] || d.est === 'none'), n = l.filter(d => isNew(d) || d.y === y).length;
      return l.filter(d => isNew(d) || d.y >= (n < 12 ? y - 1 : y)).sort((a, b) => b.y - a.y || isNew(b) - isNew(a) || b.cpu - a.cpu);
    }
    const all = me && (q || inTable(me, key)) ? [...catalog.devices, me] : catalog.devices;
    let l = q ? all.filter(hit) : all.filter(d => inTable(d, key));
    if (!q && state.cat === 'similar') {
      const own = me && me.cpu ? me : myStanding(), ref = own ? own.cpu : flags.cpu * PERF[activeTier()];
      l = byChip([...l].sort((a, b) => Math.abs(Math.log(a.cpu / ref)) - Math.abs(Math.log(b.cpu / ref)))).slice(0, 15);
    }
    const order = [...l].sort((a, b) => (b[key] || 0) - (a[key] || 0) || (b.me ? 1 : 0) - (a.me ? 1 : 0));
    return q || state.cat === 'similar' ? order : byChip(order);
  }
  // Los móviles con el mismo chip esperan la misma nota: ocupan una sola fila en vez de repetirla veinte veces
  const KNOWN = ['Samsung', 'Apple', 'Google', 'Xiaomi', 'OnePlus', 'Nothing', 'Motorola', 'Honor'];
  const fame = b => (KNOWN.indexOf(b) + 1) || 99;
  const chipId = d => `chip:${d.c}|${d.g}`;
  function chipGroup(id) {
    return catalog.devices.filter(d => d.cpu && chipId(d) === id).sort((a, b) => (b.id === state.myDevice) - (a.id === state.myDevice) || b.y - a.y || fame(a.b) - fame(b.b) || a.n.localeCompare(b.n, 'es', { numeric: true }));
  }
  function byChip(l) {
    const seen = new Set(), out = [];
    l.forEach(d => {
      const id = d.me ? '' : chipId(d); if (id && seen.has(id)) return;
      seen.add(id);
      const g = d.me ? [] : chipGroup(id);
      out.push(g.length > 1 ? { ...g[0], group: id, ids: g.map(x => x.id) } : d);
    });
    return out;
  }
  const lowScreen = window.matchMedia('(max-height: 600px)');
  function renderCompare() {
    const list = compareList(), { key, hint } = CATS[state.cat], board = $('leaderboard');
    const h = board.clientHeight || 360, per = lowScreen.matches ? 8 : Math.max(4, Math.floor(h / 52));
    const pages = Math.max(1, Math.ceil(list.length / per));
    const meas = measured(), mineAt = () => { const i = list.findIndex(d => d.me); return i >= 0 ? i : list.findIndex(d => d.id === state.myDevice || d.ids && d.ids.includes(state.myDevice)); };
    if (state.page < 0) state.page = Math.floor(Math.max(0, mineAt()) / per);
    state.page = Math.max(0, Math.min(pages - 1, state.page));
    const top = Math.max(1, ...catalog.devices.map(d => inTable(d, key) || state.query ? d[key] || 0 : 0));
    // La numeración es la de la tabla completa, con el móvil probado ocupando su puesto
    const ranked = [...catalog.devices, ...(meas ? [meas] : [])].filter(d => inTable(d, key)).sort((a, b) => b[key] - a[key] || (b.me ? 1 : 0) - (a.me ? 1 : 0));
    const rank = new Map(); let place = 0;
    // Dos móviles con el mismo chip esperan lo mismo: comparten puesto
    ranked.forEach((d, i) => { if (!i || d[key] < ranked[i - 1][key]) place = i + 1; rank.set(d.id, place); });
    renderPlace(meas, key, mineAt(), per);
    board.innerHTML = list.slice(state.page * per, (state.page + 1) * per).map(d => {
      const me = !!d.me, model = d.id === state.myDevice, val = d[key];
      const main = !val ? 'sin nota' : fmt(pts(key, d));
      const tag = !d.group && isNew(d) ? `<span class="px-1 rounded bg-[#0071e3] text-white text-[10px] font-semibold shrink-0">${d.y >= lastYear() ? 'Nuevo' : 'Añadido'}</span>` : d.est ? '<span class="px-1 rounded bg-black/[0.06] dark:bg-white/[0.09] text-[10px] shrink-0">sin nota</span>' : '';
      return `<button type="button" data-dev="${esc(d.group || d.id)}" class="dev-row flex-1 min-h-0 max-h-[60px] w-full px-3 flex items-center gap-2 text-left transition ${me ? 'bg-[#0071e3]/[0.14] dark:bg-[#0071e3]/25' : 'hover:bg-zinc-50 dark:hover:bg-surface-850'}"${me ? ' aria-current="true"' : ''}>
        <span class="w-6 text-[12px] font-mono tnum shrink-0 ${me ? 'font-semibold text-[#0058b0] dark:text-sky-300' : 'text-zinc-600 dark:text-zinc-400'}">${rank.get(d.id) || '—'}</span>
        <span class="flex-1 min-w-0"><span class="flex items-center gap-1.5"><span class="text-xs font-semibold truncate">${esc(d.n)}</span>${me ? '<span class="px-1 rounded bg-[#0071e3] text-white text-[10px] font-semibold shrink-0">Medido</span>' : model ? '<span class="px-1 rounded border border-[#0071e3]/60 text-[#0071e3] dark:text-sky-300 text-[10px] font-semibold shrink-0">Tu modelo</span>' : tag}${d.group ? `<span class="text-[11px] text-zinc-600 dark:text-zinc-400 shrink-0">+${d.ids.length - 1}</span>` : ''}</span>
          <span class="block text-[11px] text-zinc-600 dark:text-zinc-400 truncate">${me ? esc(whenRun(d)) : `${esc(d.c)}${d.group ? ` · ${d.ids.length} móviles` : d.y ? ` · ${d.y}` : ''}`}</span>
          <span class="block h-[3px] mt-1 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden"><span class="block h-full rounded-full ${me ? 'bg-[#0071e3]' : 'bg-zinc-500 dark:bg-zinc-400'}" style="width:${val ? Math.max(2, 100 * val / top) : 0}%"></span></span></span>
        <span class="text-[12px] font-mono font-semibold tnum shrink-0">${main}</span></button>`;
    }).join('') || '<div class="p-6 text-center text-xs text-zinc-600 dark:text-zinc-400">Nada coincide con la búsqueda.</div>';
    $('comp-count').textContent = `${list.filter(d => !d.me).length}`;
    $('page-indicator').textContent = `${state.page + 1}/${pages}`;
    $('btn-prev-page').disabled = state.page === 0;
    $('btn-next-page').disabled = state.page >= pages - 1;
    $('comp-hint').textContent = state.query ? 'Resultados de la búsqueda' : state.cat === 'similar' && !(meas && meas.cpu) && !myStanding() ? 'Cerca de la gama media · procesador' : byApi(key) ? `${gpuApi() === 'metal' ? 'iPhone' : 'Android'} · ${key === 'ai' ? 'IA en la gráfica' : 'gráficos'}` : hint;
    const sw = $('comp-api');
    sw.classList.toggle('hidden', !byApi(key) || !!state.query);
    sw.textContent = gpuApi() === 'metal' ? 'Ver Android' : 'Ver iPhone';
    const tabs = document.querySelector('.cats'), cur = tabs.querySelector(`[data-cat="${state.cat}"]`), lo = cur.offsetLeft - tabs.offsetLeft;
    if (lo < tabs.scrollLeft) tabs.scrollLeft = lo - 8; else if (lo + cur.offsetWidth > tabs.scrollLeft + tabs.clientWidth) tabs.scrollLeft = lo + cur.offsetWidth - tabs.clientWidth + 8;
    document.querySelectorAll('.cat-tab').forEach(b => {
      const on = b.dataset.cat === state.cat && !state.query;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('bg-zinc-900', on); b.classList.toggle('text-white', on);
      b.classList.toggle('dark:bg-zinc-100', on); b.classList.toggle('dark:text-zinc-950', on);
      b.classList.toggle('text-zinc-600', !on); b.classList.toggle('dark:text-zinc-300', !on);
    });
  }
  const MODE_NAMES = { quick: 'Rápido', medium: 'Medio', full: 'Completo' };
  function whenRun(m) {
    const d = new Date(m.t), day = d.toDateString() === new Date().toDateString() ? 'hoy' : d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    return `Probado ${day} a las ${d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}${MODE_NAMES[m.mode] ? ` · ${MODE_NAMES[m.mode].toLowerCase()}` : ''}`;
  }
  // Barra fija sobre la tabla: tu puesto, siempre a la vista y con un toque para ir a él
  function renderPlace(m, key, at, per) {
    const el = $('comp-place'), k = state.cat === 'news' ? 'cpu' : key, p = m && placeOf(k, m[k]);
    const here = at >= 0 && Math.floor(at / per) === state.page && !state.query && state.cat !== 'news';
    el.dataset.act = p ? 'mine' : 'run';
    el.innerHTML = p
      ? `<span class="text-xl font-semibold font-mono tnum leading-none">${p.pos}<span class="text-[12px] text-zinc-600 dark:text-zinc-400">/${p.total}</span></span>
         <span class="flex-1 min-w-0"><span class="block text-xs font-semibold truncate">${esc(m.n)}</span><span class="block text-[11px] text-zinc-600 dark:text-zinc-400 truncate">${p.beats > 0 ? `Supera al ${p.beats} % en ${PLACE[k]}` : `Último en ${PLACE[k]}`}</span></span>
         <span class="text-[12px] font-semibold text-[#0071e3] dark:text-sky-300 shrink-0">${here ? 'Detalle' : 'Ir a mi puesto'}</span>`
      : `<span class="flex-1 min-w-0 text-[12px] text-zinc-600 dark:text-zinc-300">${m && k === 'ai' && state.lastRun.results.ai && state.lastRun.results.ai.raw > 0 ? 'El navegador hizo la IA en el procesador, sin la gráfica: esa medida no se puede comparar aquí.' : m ? 'A tu última prueba le falta esta parte. Repítela para ver tu puesto.' : 'Tu móvil aparecerá aquí, en su puesto, cuando hagas la prueba.'}</span><span class="text-[12px] font-semibold text-[#0071e3] dark:text-sky-300 shrink-0">Probar</span>`;
    el.dataset.here = here ? '1' : '';
  }
  const PLACE = { get ai() { return `IA ${myApi() === 'metal' ? 'iPhone' : 'Android'}`; }, cpu: 'CPU', sc: 'un núcleo', mc: 'multinúcleo', get gpu() { return `gráficos ${myApi() === 'metal' ? 'iPhone' : 'Android'}`; } };
  /* Pruebas anteriores de este mismo móvil. Se compara solo la parte del chip, y solo entre pruebas con las mismas piezas:
   * si no, activar la cámara o quedarse sin gráfica parecería una mejora o un empeoramiento. */
  function trend() {
    const run = state.lastRun; if (!run) return null;
    const parts = r => TESTS.filter(t => t.group === 'core' && r[t.id] && r[t.id].raw > 0).map(t => t.id + (r[t.id].kind || '')).join(), mine = parts(run.results);
    // Añadir una medida suelta del Lab reescribe la última prueba: no hay que compararla consigo misma
    const same = r => r.cpuSingle && run.results.cpuSingle && r.cpuSingle.raw === +run.results.cpuSingle.raw.toPrecision(5);
    const list = (loadStore(KEYS.HISTORY, []) || []).filter(h => h && h.raws && h.rev === REV && h.t < run.t && !same(h.raws) && (h.d || null) === (run.device || null) && parts(h.raws) === mine);
    if (!mine || !list.length) return null;
    const now = indexOf(run.results, 'core'), old = list.map(h => ({ t: h.t, v: indexOf(h.raws, 'core') })), best = Math.max(...old.map(o => o.v));
    return { now, prev: old[0].v, diff: Math.round(100 * (now / old[0].v - 1)), best, slow: now < best * 0.85, all: [...old.slice(0, 9).reverse(), { t: run.t, v: now }] };
  }
  const signed = n => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}\u00a0%`;
  function trendCard() {
    const t = trend(); if (!t) return '';
    const top = Math.max(...t.all.map(o => o.v));
    return `<div class="${box} p-2.5"><div class="flex justify-between gap-2 text-[12px] font-semibold"><span>Tus últimas pruebas</span><span class="font-mono tnum">${t.diff ? signed(t.diff) : 'Igual'}</span></div>
      <div class="flex items-end gap-1 h-12 mt-2" role="img" aria-label="Notas del chip, de la más antigua a la última: ${t.all.map(o => o.v).join(', ')}">${t.all.map((o, i) => `<span class="flex-1 max-w-[28px] rounded-sm ${i === t.all.length - 1 ? 'bg-[#0071e3]' : 'bg-zinc-300 dark:bg-zinc-700'}" style="height:${Math.max(6, 100 * o.v / top)}%"></span>`).join('')}</div>
      <div class="flex justify-between gap-2 text-[11px] text-zinc-600 dark:text-zinc-400 mt-1.5"><span>Chip: ahora ${fmt(t.now)}</span><span>Anterior ${fmt(t.prev)} · mejor ${fmt(Math.max(t.best, t.now))}</span></div>
      ${t.slow ? '<p class="text-[11px] leading-relaxed text-amber-700 dark:text-amber-400 mt-1.5">Va bastante más lento que en tu mejor prueba. Mira si está caliente, cargando o en ahorro de batería, y repite.</p>' : ''}</div>`;
  }
  function openMine() {
    const m = measured(); if (!m) return;
    const d = myDevice();
    const rows = [['CPU combinada', 'cpu'], ['Un núcleo', 'sc'], ['Multinúcleo', 'mc'], [myApi() === 'metal' ? 'Gráficos · iPhone' : 'Gráficos · Android', 'gpu'], ['Inteligencia artificial', 'ai']].map(([label, k]) => {
      const p = placeOf(k, m[k]);
      if (!p) return `<div class="${box} p-2.5 flex justify-between text-[12px]"><span class="font-semibold">${label}</span><span class="text-zinc-600 dark:text-zinc-400">Sin medir</span></div>`;
      const off = d && !d.est && d[k] && k !== 'cpu' ? Math.round(100 * m[k] / d[k]) : 0;
      const near = [p.above ? `detrás de ${esc(p.above.n)}` : 'el primero', p.below ? `delante de ${esc(p.below.n)}` : ''].filter(Boolean).join(', ');
      return `<div class="${box} p-2.5"><div class="flex items-baseline justify-between gap-2"><span class="text-[12px] font-semibold">${label}</span><span class="font-mono tnum text-sm font-semibold">${p.pos}<span class="text-[11px] text-zinc-600 dark:text-zinc-400">/${p.total}</span></span></div>
        <div class="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">${near.charAt(0).toUpperCase() + near.slice(1)}</div>
        <div class="h-1 mt-1.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden"><div class="h-full rounded-full bg-[#0071e3]" style="width:${Math.max(2, p.beats)}%"></div></div>
        ${k === 'cpu' ? '' : `<div class="flex justify-between gap-2 text-[11px] mt-1.5"><span>Medido ${fmt(pts(k, m))}</span>${off ? `<span class="text-zinc-600 dark:text-zinc-400">Esperado ${fmt(pts(k, d))} · ${off}%</span>` : ''}</div>`}</div>`;
    }).join('');
    openModal(m.n, whenRun(m), `${rows}${trendCard()}
      <p class="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">Los demás móviles llevan la nota que debería dar su chip, así que los puestos son aproximados.${d ? '' : ' Elige tu modelo para compararte con lo que se espera de él.'}</p>
      <div class="grid grid-cols-2 gap-1.5"><button type="button" data-act="run" class="${btnMain}">Repetir prueba</button><button type="button" data-act="share" class="${btnGhost}">Compartir</button></div>
      <button type="button" data-act="pick" class="${btnGhost}">${d ? 'Cambiar modelo' : 'Elegir modelo'}</button>`);
  }
  async function shareMine() {
    const m = measured(); if (!m) return;
    const p = placeOf('cpu', m.cpu), g = placeOf('gpu', m.gpu);
    const text = [`${m.n.replace(/^Tu /, 'Mi ')} en OmniBench: índice ${fmt(indexOf(state.lastRun.results))} (1000 = gama alta actual)`, p && `CPU: puesto ${p.pos} de ${p.total}`, g && `Gráficos ${m.api === 'metal' ? 'iPhone' : 'Android'}: puesto ${g.pos} de ${g.total}`, checkLine()].filter(Boolean).join('\n');
    await shareText(text);
  }
  async function shareText(text) {
    const web = location.protocol === 'https:' && !env.kind && !(window.claude && window.claude.use);
    const data = { title: 'OmniBench', text, ...(web ? { url: location.origin + location.pathname } : {}) };
    if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e.name === 'AbortError') return; } }
    toast(copyText(web ? `${text}\n${data.url}` : text) ? 'Copiado.' : 'No se pudo copiar.');
  }
  function openDeviceModal(id) {
    if (id === ME) { openMine(); return; }
    const mates = id.startsWith('chip:') ? chipGroup(id) : [], d = mates.length ? { ...mates[0], id, n: mates[0].c } : deviceById(id); if (!d) return;
    const me = myStanding(), same = me && me.official && (d.id === state.myDevice || mates.some(x => x.id === state.myDevice)), mine = me && me.official ? measured() : null;
    const rows = [['Un núcleo', 'sc'], ['Multinúcleo', 'mc'], ['GPU', 'gpu'], ['IA (GPU)', 'ai']].map(([label, k]) => {
      const a = pts(k, d), b = me && !same ? pts(k, me) : null;
      if (!a) return '';
      const own = mine ? pts(k, mine) : null, max = Math.max(a, b || 0, own || 0);
      const cross = byApi(k) && (b || own) && d.api !== (b ? me : mine).api;
      const bar = (v, c, n) => `<div class="flex items-center gap-2 text-[11px]"><span class="w-24 truncate text-zinc-600 dark:text-zinc-400">${esc(n)}</span><span class="flex-1 h-1.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden"><span class="block h-full rounded-full" style="width:${100 * v / max}%;background:${c}"></span></span><span class="w-12 text-right font-mono tnum font-semibold">${fmt(v)}</span></div>`;
      const diff = b && !cross ? Math.round(100 * (a / b - 1)) : null;
      return `<div class="${box} p-2.5 space-y-1.5"><div class="flex justify-between text-[12px] font-semibold"><span>${label}${cross ? ' <span class="font-normal text-zinc-600 dark:text-zinc-400">(otra familia)</span>' : ''}</span>${diff === null ? '' : `<span class="font-mono tnum">${diff > 0 ? '+' : diff < 0 ? '−' : ''}${Math.abs(diff)}%</span>`}</div>
        ${bar(a, '#a1a1aa', d.n)}${b ? bar(b, me.official ? '#64748b' : '#0071e3', me.n) : ''}${own ? bar(own, '#0071e3', 'Tu medida') : ''}</div>`;
    }).join('');
    const chip = catalog.chips[d.c];
    const why = d.est ? 'Aún no hay una ficha completa de su chip. Se volverá a mirar en cada actualización.' : `Nota esperada, calculada con la ficha de su chip: ${chip.cpu.split('+').map(x => x.replace(/^(\d+)x.*@/, '$1 × ') + ' GHz').join(', ')}${d.g || chip.gpu ? ` y gráfica ${(d.g || chip.gpu).replace(/@.*/, '')}` : ''}. ${d.gpu ? '' : 'Aún no hay datos fiables de su gráfica, así que no sale en la tabla de GPU. '}El modelo real puede variar según refrigeración y memoria.`;
    if (mates.length) {
      openModal(d.c, `${mates.length} móviles con la misma nota esperada`, `
        ${rows}
        <div class="${box} divide-y divide-black/[0.05] dark:divide-white/[0.06]">${mates.map(x => `<button type="button" data-dev="${esc(x.id)}" class="w-full px-3 py-2.5 text-left flex justify-between gap-2 hover:bg-zinc-100 dark:hover:bg-surface-850"><span class="text-xs font-medium truncate">${esc(x.n)}</span><span class="text-[11px] text-zinc-600 dark:text-zinc-400 shrink-0">${x.id === state.myDevice ? 'Tu modelo' : x.y || ''}</span></button>`).join('')}</div>
        <p class="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">${esc(why)}</p>`);
      return;
    }
    openModal(d.n, `${d.b} · ${d.c}${d.y ? ` · ${d.y}` : ''}`, `
      ${rows}
      <p class="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">${esc(why)}</p>
      ${d.cpu ? `<button type="button" data-with="${esc(d.id)}" class="${btnGhost}">Comparar con otro móvil</button>` : ''}
      ${same ? `<button type="button" data-unset class="${btnGhost}">Ya no es mi móvil</button>` : `<button type="button" data-mine="${esc(d.id)}" class="${btnGhost}">Este es mi móvil</button>`}`);
  }
  function openPicker(q = '', against = '') {
    const rival = deviceById(against);
    openModal(rival ? 'Comparar con…' : '¿Qué móvil tienes?', rival ? rival.n : state.hw.model ? `Detectado: ${state.hw.model}` : 'El navegador no revela el modelo exacto', `
      <input id="pick-q" type="search" placeholder="Buscar modelo o chip" aria-label="Buscar modelo" autocomplete="off" class="w-full px-3 py-2.5 rounded-xl text-base bg-zinc-100 dark:bg-surface-850 border border-black/[0.06] dark:border-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#0071e3]">
      <div id="pick-list" class="${box} divide-y divide-black/[0.05] dark:divide-white/[0.06] max-h-[38dvh] overflow-y-auto"></div>
      <p class="text-[11px] text-zinc-600 dark:text-zinc-400">¿No aparece? Busca novedades desde el engranaje.</p>`);
    const input = $('pick-q'); input.value = q;
    const draw = () => {
      const s = input.value.trim().toLowerCase();
      let l = catalog.devices.filter(d => `${d.b} ${d.n} ${d.c}`.toLowerCase().includes(s) && !(rival && (d.id === rival.id || !d.cpu)));
      const guess = d => state.hw.ios && d.scr === state.hw.css ? 0 : state.hw.ios && d.b === 'Apple' ? 1 : 2;
      l = [...l].sort((a, b) => guess(a) - guess(b) || b.y - a.y || b.cpu - a.cpu);
      $('pick-list').innerHTML = l.slice(0, 60).map(d => `<button type="button" ${rival ? `data-vs="${esc(rival.id)}|${esc(d.id)}"` : `data-mine="${esc(d.id)}"`} class="w-full px-3 py-2.5 text-left flex justify-between gap-2 hover:bg-zinc-100 dark:hover:bg-surface-850"><span class="text-xs font-medium truncate">${esc(d.n)}</span><span class="text-[11px] text-zinc-600 dark:text-zinc-400 shrink-0">${!rival && guess(d) === 0 ? 'Coincide la pantalla' : d.y || ''}</span></button>`).join('')
        || '<div class="p-4 text-center text-xs text-zinc-600 dark:text-zinc-400">No está en el catálogo.</div>';
    };
    input.addEventListener('input', draw); draw();
  }
  function openVersus(ida, idb) {
    const a = deviceById(ida), b = deviceById(idb); if (!a || !b || !a.cpu || !b.cpu) return;
    const same = a.c === b.c && a.g === b.g, cross = a.api !== b.api;
    const rows = [['Un núcleo', 'sc'], ['Multinúcleo', 'mc'], ['Gráficos', 'gpu']].map(([label, k]) => {
      const x = pts(k, a), y = pts(k, b); if (!x || !y) return '';
      const apart = cross && byApi(k), top = Math.max(x, y), bar = (v, n, win) => `<div class="flex items-center gap-2 text-[11px]"><span class="w-28 truncate ${win ? 'font-semibold' : 'text-zinc-600 dark:text-zinc-400'}">${esc(n)}</span><span class="flex-1 h-1.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden"><span class="block h-full rounded-full ${win ? 'bg-[#0071e3]' : 'bg-zinc-400'}" style="width:${100 * v / top}%"></span></span><span class="w-12 text-right font-mono tnum font-semibold">${fmt(v)}</span></div>`;
      if (apart) return `<div class="${box} p-2.5 text-[12px] flex justify-between gap-2"><span class="font-semibold">${label}</span><span class="text-right text-zinc-600 dark:text-zinc-400">No comparable entre iPhone y Android</span></div>`;
      return `<div class="${box} p-2.5 space-y-1.5"><div class="flex justify-between text-[12px] font-semibold"><span>${label}</span><span class="font-mono tnum">${x === y ? 'Igual' : `+${Math.round(100 * (top / Math.min(x, y) - 1))}%`}</span></div>${bar(x, a.n, x > y)}${bar(y, b.n, y > x)}</div>`;
    }).join('');
    const [hi, lo] = a.cpu >= b.cpu ? [a, b] : [b, a], gap = Math.round(100 * (hi.cpu / lo.cpu - 1));
    const verdict = same ? 'Llevan el mismo chip: deberían rendir igual.' : gap < 5 ? 'En procesador deberían ir muy parejos.' : `En procesador, ${hi.n} debería rendir un ${gap}\u00a0% más.`;
    openModal(`${a.n} y ${b.n}`, 'Nota esperada por su chip', `
      <p class="text-xs font-semibold">${esc(verdict)}</p>
      ${rows}
      <div class="${box} px-3 divide-y divide-black/[0.05] dark:divide-white/[0.06] text-[12px]">${[a, b].map(d => `<div class="py-2 flex justify-between gap-2"><span class="font-medium truncate">${esc(d.n)}</span><span class="text-zinc-600 dark:text-zinc-400 text-right shrink-0">${esc(d.c)}${d.y ? ` · ${d.y}` : ''}</span></div>`).join('')}</div>
      <p class="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">No tiene en cuenta cámara, batería, pantalla ni refrigeración.</p>
      <button type="button" data-with="${esc(a.id)}" class="${btnGhost}">Cambiar el segundo móvil</button>`);
  }
  function setMyDevice(id) {
    state.myDevice = id; state.page = -1; saveStore('ob7_mydevice', id);
    renderAll(); closeModal();
    toast(id ? `Tu móvil: ${deviceById(id).n}` : 'Modelo quitado.');
  }

  /* =====================================================================
   * 7b. PERMISOS Y ACCESO AL HARDWARE
   * =====================================================================
   * CPU, GPU, memoria y pantalla no necesitan permiso. Cámara, micrófono y (en iPhone) movimiento sí. */
  // ¿Esta forma de abrir la página impide pedir permisos? Se dice la causa real, no «permiso denegado».
  const env = (() => {
    const framed = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
    const pol = document.permissionsPolicy || document.featurePolicy;
    let barred = false; try { barred = framed && pol && pol.allowsFeature && !pol.allowsFeature('camera'); } catch (e) {}
    const claude = !!(window.claude && window.claude.use);
    const opaque = self.origin === 'null' && location.protocol !== 'file:';
    if (claude && barred) return { kind: 'claude', short: 'Aquí no: ábrela en el navegador', text: '<b>Esta vista de Claude no da acceso a cámara ni micrófono.</b> Abre este mismo enlace en claude.ai con el navegador del móvil o del ordenador, no en la app.' };
    if (barred || (framed && !claude && (opaque || window.isSecureContext === false))) return { kind: 'frame', short: 'Bloqueado en la vista previa', text: '<b>Estás en una vista previa incrustada</b>, que no deja usar cámara, micrófono ni sensores. Descarga el archivo y ábrelo directamente en Chrome, Safari o Firefox.' };
    if (window.isSecureContext === false || location.protocol === 'content:' || opaque) return { kind: 'insecure', short: 'Bloqueado al abrirse así', text: `<b>El navegador ha abierto la página en un modo sin permisos</b> (${location.protocol}//). No es un ajuste tuyo: así no se puede pedir cámara, micrófono, movimiento ni guardar datos. Necesita una dirección https. Mientras tanto puedes medir con una foto y una grabación.` };
    return { kind: '', short: '', text: '' };
  })();

  const perm = {
    asking: false, s: { camera: 'prompt', mic: 'prompt', motion: 'prompt' }, lock: null,
    api() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); },
    async read() {
      const q = async name => { try { return (await navigator.permissions.query({ name })).state; } catch (e) { return ''; } };
      for (const [k, name] of [['camera', 'camera'], ['mic', 'microphone']]) {
        if (env.kind) this.s[k] = 'blocked'; // en estos modos la consulta puede mentir y decir «granted»
        else if (!this.api()) this.s[k] = 'none';
        else { const st = await q(name); if (st === 'denied' || (st === 'granted' && this.s[k] !== 'missing') || (st === 'prompt' && this.s[k] === 'denied')) this.s[k] = st; }
      }
      if (!('DeviceMotionEvent' in window)) this.s.motion = 'none';
      else if (env.kind || window.isSecureContext === false) this.s.motion = 'blocked';
      else if (typeof DeviceMotionEvent.requestPermission !== 'function') this.s.motion = 'granted';
      else if (this.s.motion === 'prompt' && !state.hw.ios && (await q('accelerometer')) === 'granted') this.s.motion = 'granted';
      return this.s;
    },
    // Movimiento: iOS lo exige en cada visita y como primera acción del toque
    motion() {
      const D = window.DeviceMotionEvent;
      if (this.s.motion !== 'prompt' || !D || typeof D.requestPermission !== 'function') return Promise.resolve();
      return D.requestPermission().then(r => { this.s.motion = r === 'granted' ? 'granted' : 'denied'; }, () => { this.s.motion = 'denied'; });
    },
    // Abre cámara o micrófono sin quedarse colgado si se pulsa Detener con el aviso en pantalla
    async open(constraints) {
      if (!this.api()) throw Object.assign(new Error('Sin getUserMedia'), { name: window.isSecureContext === false ? 'Insecure' : 'NO_API' });
      this.asking = true;
      let dead = false, over = false;
      const p = navigator.mediaDevices.getUserMedia(constraints);
      p.then(s => { if (dead) stopStream(s); }, () => {});
      try {
        return await Promise.race([p, (async () => { while (!state.aborted && !over) await sleep(150); if (over) return; dead = true; throw new Error('ABORTED'); })()]);
      } finally { over = true; this.asking = false; }
    },
    fail(k, e) {
      const n = e && e.name;
      this.s[k] = n === 'NotFoundError' || n === 'OverconstrainedError' ? 'missing' : n === 'NotReadableError' || n === 'AbortError' ? 'busy' : env.kind || n === 'Insecure' ? 'blocked' : n === 'NO_API' ? 'none' : 'denied';
    },
    // Pantalla encendida mientras se mide: si se apaga, el sistema congela la prueba
    async awake(on) {
      this.want = on;
      try {
        if (on && !this.lock && navigator.wakeLock) {
          const l = await navigator.wakeLock.request('screen');
          if (!this.want) { l.release(); return; }
          this.lock = l; l.addEventListener('release', () => { if (this.lock === l) this.lock = null; });
        } else if (!on && this.lock) { const l = this.lock; this.lock = null; await l.release(); }
      } catch (e) {}
    }
  };
  const softGpu = () => !!gpu.soft;

  /* Se llama desde un toque. Pide todo de una vez y mide cámara y micro con ese mismo acceso. */
  async function askAndMeasure(note) {
    audio.wake();
    const motion = perm.motion();
    const P = window.claude && window.claude.use ? await withTimeout(window.claude.use('permissions').catch(() => null), 3000, null) : null;
    if (P && P.request) { try { await P.request(['camera', 'microphone', 'motion']); } catch (e) {} }
    await motion;
    // Dentro de Claude, aceptar recarga la página; si seguimos aquí es que esta vista no da acceso
    if (env.kind) { await sleep(600); return; }
    const media = await grabMedia(true, true);
    state.media = media;
    try {
      state.optCamera = state.optMic = true;
      if (media.cam) { note('Midiendo la cámara…'); const r = await testCamera(0); if (r.raw > 0) state.labCamResult = r; }
      if (media.mic) { note('Suenan cuatro pitidos…'); const r = await testMic(); if (r.raw > 0 && !r.noScore) state.labMicResult = r; }
    } finally { stopStream(media.cam); stopStream(media.mic); state.media = null; }
    saveStore(KEYS.OPTS, { camera: state.optCamera, mic: state.optMic }); renderSwitches();
    try { if (navigator.storage && navigator.storage.persist) withTimeout(navigator.storage.persist(), 1500, false).catch(() => {}); } catch (e) {}
  }

  async function openPermissions() {
    await perm.read();
    let bat = null;
    try { bat = navigator.getBattery ? await withTimeout(navigator.getBattery(), 400, null) : null; } catch (e) {}
    const s = perm.s, hw = state.hw, G = 'text-emerald-700 dark:text-emerald-400', B = 'text-sky-700 dark:text-sky-400', R = 'text-red-600 dark:text-red-400', A = 'text-amber-800 dark:text-amber-400', Z = 'text-zinc-600 dark:text-zinc-400';
    const T = { granted: ['Permitido', G], prompt: ['Por pedir', B], denied: ['Denegado', R], blocked: ['Bloqueado', A], none: ['No disponible', Z], missing: ['No detectado', Z], busy: ['Ocupado', A], ok: ['Listo', G], warn: ['Limitado', A], care: ['Aviso', A] };
    const row = (icon, name, why, st) => `<div class="px-3 py-2.5 flex items-center gap-2.5"><span class="text-zinc-600 dark:text-zinc-400 shrink-0">${ICONS[icon]}</span><span class="flex-1 min-w-0"><span class="block text-xs font-semibold">${name}</span><span class="block text-[11px] text-zinc-600 dark:text-zinc-400">${why}</span></span><span data-st class="text-[11px] font-semibold shrink-0 ${T[st][1]}">${T[st][0]}</span></div>`;
    const res = r => r ? esc([r.metrics.primary, r.metrics.secondary].filter(Boolean).join(' · ')) : '';
    const keys = ['camera', 'mic', 'motion'], ask = env.kind === 'claude' || !env.kind && keys.some(k => ['prompt', 'busy'].includes(s[k]) || (s[k] === 'granted' && ((k === 'camera' && !state.labCamResult) || (k === 'mic' && !state.labMicResult))));
    const denied = keys.some(k => s[k] === 'denied');
    const gpuOk = gpu.init() && !softGpu(), threads = typeof Worker !== 'undefined';
    const P = t => `<p class="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">${t}</p>`;
    openModal('Permisos', 'Lo que la app puede usar ahora mismo', `
      ${env.kind ? `<p class="text-[12px] leading-relaxed text-amber-800 dark:text-amber-400">${env.text}</p>` : ''}
      <div class="${box} divide-y divide-black/[0.05] dark:divide-white/[0.06]">
        ${row('camera', 'Cámara', res(state.labCamResult) || 'Resolución, FPS, lentes y flash', state.labCamResult && s.camera !== 'granted' ? 'ok' : s.camera)}
        ${row('mic', 'Altavoz y micro', res(state.labMicResult) || 'Cuatro pitidos breves: sube el volumen', state.labMicResult && s.mic !== 'granted' ? 'ok' : s.mic)}
        ${row('sensors', 'Movimiento', 'Acelerómetro y giroscopio', s.motion)}
      </div>
      ${ask ? `<button type="button" id="perm-ask" class="${btnMain}">Permitir y comprobar</button>${P(`Saldrá el aviso del navegador: elige Permitir. No se graba ni se envía nada.${location.protocol !== 'file:' ? '' : ' Al ser un archivo suelto, puede repetirse cada vez que lo abras.'}`)}` : ''}
      ${denied ? P('<b>Para desbloquear:</b> toca el icono a la izquierda de la dirección, entra en Permisos, activa cámara y micrófono y recarga. Si no aparecen, revisa en los ajustes del móvil los permisos de tu navegador.') : ''}
      ${env.kind || denied || s.camera === 'none' ? `<div class="grid grid-cols-2 gap-1.5"><label class="${btnGhost} block text-center cursor-pointer">Usar una foto<input type="file" data-photo accept="image/*" capture="environment" class="sr-only"></label><label class="${btnGhost} block text-center cursor-pointer">Usar una grabación<input type="file" data-voice accept="audio/*" capture class="sr-only"></label></div>` : ''}
      <div class="${box} divide-y divide-black/[0.05] dark:divide-white/[0.06]">
        ${row('cpuMulti', 'Procesador', threads ? `${hw.cores || '?'} hilos a la vez, sin permiso` : 'Este navegador no permite varios hilos', threads ? 'ok' : 'warn')}
        ${row('gpu', 'Gráficos', gpuOk ? esc(hw.gpuName || 'Aceleración activa, sin permiso') : gpu.gl ? 'La aceleración gráfica del navegador está apagada' : 'WebGL no disponible', gpuOk ? 'ok' : 'warn')}
        ${row('storage', 'Almacenamiento', diskOk ? 'Escritura y lectura, sin permiso' : 'El navegador lo bloquea en este modo', diskOk ? 'ok' : 'warn')}
        ${row('display', 'Pantalla encendida', navigator.wakeLock ? 'Se mantiene encendida durante las pruebas' : 'Tócala de vez en cuando en pruebas largas', navigator.wakeLock ? 'ok' : 'warn')}
        ${bat ? row('sensors', 'Batería', bat.charging ? `${Math.round(bat.level * 100)}% · cargando: el calor puede bajar la nota` : `${Math.round(bat.level * 100)}%${bat.level < 0.2 ? ' · muy baja, el móvil puede limitarse' : ''}`, bat.charging || bat.level < 0.2 ? 'care' : 'ok') : ''}
      </div>
      <button type="button" id="perm-close" class="${ask ? btnGhost : btnMain}">${ask ? 'Ahora no' : 'Entendido'}</button>`);
    $('perm-close').onclick = () => { saveStore('ob8_perm', 1); closeModal(); };
    if ($('perm-ask')) $('perm-ask').onclick = async e => {
      const b = e.currentTarget; b.disabled = true; b.textContent = 'Responde al aviso del navegador…';
      try { await askAndMeasure(t => { if (b.isConnected) b.textContent = t; }); } catch (x) { console.warn('permisos', x); }
      saveStore('ob8_perm', 1);
      if (state.labCamResult || state.labMicResult) {
        const r = { ...(state.lastRun ? state.lastRun.results : {}) };
        if (state.labCamResult) r.camera = state.labCamResult; if (state.labMicResult) r.mic = state.labMicResult;
        saveRun(r, state.lastRun ? state.lastRun.mode : 'piece', false); renderAll();
      }
      if (b.isConnected) openPermissions();
    };
  }
  function saveOpts() { saveStore(KEYS.OPTS, { camera: state.optCamera, mic: state.optMic }); renderSwitches(); }
  // Primera visita: una frase, un botón. El detalle de permisos queda en Ajustes
  function openWelcome() {
    const barred = env.kind && env.kind !== 'claude', P = t => `<p class="text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300">${t}</p>`;
    openModal('Prueba tu móvil', 'En menos de un minuto', `
      ${P(`Mide lo rápido que es y te dice qué puesto ocupa entre ${catalog.devices.length} móviles.`)}
      ${barred ? `<p class="text-[12px] leading-relaxed text-amber-800 dark:text-amber-400">${env.text}</p>` : P('También prueba la cámara y el micrófono: el navegador te pedirá permiso y sonarán unos pitidos. No se graba ni se envía nada.')}
      <button type="button" id="hi-go" class="${btnMain}">Empezar</button>
      ${barred ? '' : `<button type="button" id="hi-lite" class="${btnGhost}">Empezar sin cámara ni micrófono</button>`}`);
    onModalClose = () => saveStore('ob8_perm', 1);
    const go = media => { if (!media) { state.optCamera = state.optMic = false; saveOpts(); } closeModal(); startRun(); };
    $('hi-go').addEventListener('click', () => go(true));
    if ($('hi-lite')) $('hi-lite').addEventListener('click', () => go(false));
    $('hi-go').focus({ preventScroll: true });
  }
  let diskOk = true;
  function probeDisk() {
    return withTimeout(new Promise(res => {
      try { const r = indexedDB.open('ob8_probe'); r.onsuccess = () => { r.result.close(); try { indexedDB.deleteDatabase('ob8_probe'); } catch (e) {} res(true); }; r.onerror = () => res(false); }
      catch (e) { res(false); }
    }), 1500, false).then(v => { diskOk = v; });
  }

  /* Sin permisos: una foto revela el sensor y el modelo del móvil (EXIF); una grabación, el rango del micrófono. */
  function exifModel(buf) {
    const v = new DataView(buf), n = v.byteLength;
    const str = (o, l) => { let s = ''; for (let i = 0; i < l && o + i < n; i++) { const c = v.getUint8(o + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
    if (n < 4 || v.getUint16(0) !== 0xffd8) return '';
    let p = 2;
    while (p + 10 < n && v.getUint8(p) === 0xff) {
      const m = v.getUint8(p + 1), len = v.getUint16(p + 2);
      if (m === 0xe1 && str(p + 4, 4) === 'Exif') {
        const t = p + 10, le = v.getUint16(t) === 0x4949, ifd = t + v.getUint32(t + 4, le), c = v.getUint16(ifd, le);
        for (let i = 0; i < c && ifd + 14 + i * 12 <= n; i++) {
          const e = ifd + 2 + i * 12;
          if (v.getUint16(e, le) === 0x0110) { const l = v.getUint32(e + 4, le); return str(l > 4 ? t + v.getUint32(e + 8, le) : e + 8, Math.min(60, l)); }
        }
        return '';
      }
      if (m === 0xda) return '';
      p += 2 + len;
    }
    return '';
  }
  async function readPhoto(file) {
    if (!file) return;
    try {
      let model = ''; try { model = exifModel(await file.slice(0, 262144).arrayBuffer()); } catch (e) {}
      const url = URL.createObjectURL(file), img = new Image();
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
      const w = img.naturalWidth, h = img.naturalHeight; URL.revokeObjectURL(url);
      const r = { raw: w * h / 1e6, noScore: true, na: 'Medida con una foto', metrics: { w, h, primary: `${fmt(w * h / 1e6, 1)} MP`, secondary: [`Foto de ${w}×${h}`, model].filter(Boolean).join(' · ') } };
      $('cam-res').textContent = `${fmt(w * h / 1e6, 1)} MP`; $('cam-fps').textContent = 'Foto'; $('cam-start').textContent = '—';
      const d = model && !myDevice() ? matchModel(model) : null;
      if (model && !state.hw.model) state.hw.model = model;
      if (d) { state.myDevice = d.id; saveStore('ob7_mydevice', d.id); }
      applyLab('camera', r, 'labCamResult');
      if ($('perm-close')) openPermissions();
      toast(d ? `Foto de ${fmt(w * h / 1e6, 1)} MP. Móvil reconocido: ${d.n}.` : `Foto medida: ${fmt(w * h / 1e6, 1)} MP.`);
    } catch (e) { toast('No se pudo leer esa imagen.'); }
  }
  async function readVoice(file) {
    if (!file) return;
    try {
      const ctx = audio.wake(), b = await ctx.decodeAudioData(await file.arrayBuffer()), x = b.getChannelData(0), n = Math.round(b.sampleRate * 0.04), lv = [];
      for (let i = 0; i + n <= x.length; i += n) { let s = 0; for (let k = i; k < i + n; k++) s += x[k] * x[k]; lv.push(20 * Math.log10(Math.sqrt(s / n) + 1e-6)); }
      if (lv.length < 12) { toast('Graba al menos un segundo.'); return; }
      const range = quantile(lv, 0.98) - quantile(lv, 0.1);
      applyLab('mic', { raw: range, noScore: true, na: 'Medido con una grabación', metrics: { primary: `${fmt(range)} dB`, secondary: `Rango de la grabación · ${fmt(b.sampleRate / 1000, 1)} kHz` } }, 'labMicResult');
      if ($('perm-close')) openPermissions();
      toast(`Grabación medida: ${fmt(range)} dB de rango.`);
    } catch (e) { toast('No se pudo leer ese audio.'); }
  }

  /* =====================================================================
   * 8. ACTUALIZACIÓN: EL ARCHIVO SE PONE AL DÍA SOLO
   * =====================================================================
   * Móviles y chips: TechAPI (github.com/GetTechAPI, CC BY-SA 4.0), JSON estático abierto a cualquier página.
   * Solo se descargan datos de ficha; la nota de cada móvil la calcula el modelo de arriba. */
  const API = 'https://gettechapi.github.io/TechAPI/v1/';
  const RAW = 'https://raw.githubusercontent.com/GetTechAPI/TechAPI/HEAD/data/soc/';
  const WEEK = 6048e5;
  const BRANDS = { samsung: 'Samsung', apple: 'Apple', google: 'Google', xiaomi: 'Xiaomi', redmi: 'Xiaomi', poco: 'Xiaomi', oneplus: 'OnePlus', oppo: 'Oppo', vivo: 'vivo', iqoo: 'vivo', honor: 'Honor', huawei: 'Huawei', realme: 'Realme', motorola: 'Motorola', nothing: 'Nothing', cmf: 'Nothing', sony: 'Sony', asus: 'Asus', zte: 'ZTE', nubia: 'ZTE', infinix: 'Infinix', tecno: 'Tecno', hmd: 'HMD', fairphone: 'Fairphone', lenovo: 'Lenovo', meizu: 'Meizu', sharp: 'Sharp' };
  const sync = { busy: false, msg: '' };

  const chipKey = s => String(s).toLowerCase().replace(/-/g, ' ').replace(/qualcomm|mediatek|samsung|google|apple|hisilicon|\bsm\d+\w*\b|\bhi\d+\w*\b|\bv\d{3}\b|bionic|\b[45]g\b/g, '').replace(/plus/g, '+').replace(/[^a-z0-9+]/g, '');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const chipName = s => String(s || '').replace(/\s*@.*$/, '').replace(/^(Qualcomm|MediaTek|Samsung|Apple|Google|HiSilicon)\s+/i, '').replace(/\bSM\d+\w*\s+/i, '').trim();
  function prettyName(n, b) {
    let s = String(n).trim();
    if (['Samsung', 'Google', 'Sony', 'Asus'].includes(b)) s = s.replace(new RegExp(`^${b}\\s+`, 'i'), '');
    else if (!/^(iphone|iqoo|redmi|poco|nubia|cmf)/i.test(s) && !s.toLowerCase().startsWith(b.toLowerCase())) s = `${b} ${s}`;
    if (s.toLowerCase().startsWith(b.toLowerCase() + ' ')) s = b + s.slice(b.length);
    return s.replace(/^POCO\b/, 'Poco').replace(/^Motorola (?=Moto )/, '').replace(/\s5G$/, '').replace(/^(Galaxy) s(\d)/, '$1 S$2').replace(/\bfe\b/, 'FE');
  }
  async function getJson(url, ms = 20000) {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetch(url, { cache: 'no-cache', credentials: 'omit', signal: ac.signal });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    } finally { clearTimeout(t); }
  }
  async function mapLimit(list, n, fn) {
    const out = new Array(list.length); let i = 0;
    await Promise.all(Array.from({ length: Math.min(n, list.length) }, async () => { while (i < list.length) { const k = i++; try { out[k] = await fn(list[k]); } catch (e) { out[k] = undefined; } } }));
    return out;
  }

  // Un chip se busca primero en el catálogo; las variantes comerciales (Ultra, Turbo…) comparten ficha con el original
  function findChip(name) {
    const k = chipKey(name), base = k.replace(/(ultra|apex|turbo|ultimate|energy)$/, ''), all = Object.keys(catalog.chips);
    return all.find(c => chipKey(c) === k) || all.find(c => chipKey(c) === base) || null;
  }
  async function chipSpecs(list) {
    const out = {};
    await mapLimit([...new Map(list.map(d => [d.slug, d])).values()], 4, async ({ slug, c }) => {
      const s = await getJson(`${API}socs/${encodeURIComponent(slug)}/index.json`);
      const maker = s.manufacturer && s.manufacturer.slug || s.manufacturer, y = String(s.release_date || '').slice(0, 4);
      if (!/^[a-z0-9-]+$/.test(maker) || !/^\d{4}$/.test(y)) return;
      const spec = chipSpec(await getJson(`${RAW}${maker}/${y}/${encodeURIComponent(slug)}.json`));
      if (spec) out[c] = spec;
    });
    return out;
  }
  function commit(devices, extra, origin) {
    const c = cleanCatalog({ ...catalog, ...extra, devices });
    if (!c) return false;
    catalog = c; catalogOrigin = origin;
    if (state.myDevice && !myDevice()) state.myDevice = null;
    rebuildFlags(); saveStore(KEYS.REF_DB, packCatalog(c)); autoMatch();
    return true;
  }

  async function autoUpdate(manual) {
    if (window.claude && window.claude.use) { if (manual) toast('Esta vista no deja consultar la fuente. Usa el archivo descargado.'); return; }
    if (sync.busy || state.running) { if (manual) toast('Espera a que termine la tarea en curso.'); return; }
    const last = loadStore('ob7_sync', {}) || {};
    if (!manual) {
      if (navigator.onLine === false || (navigator.connection && (navigator.connection.saveData || navigator.connection.type === 'cellular'))) return;
      if (daysSince(catalog.checkedAt) < 7 && last.ok) return;
      if (Date.now() - (last.tried || 0) < 6 * 36e5) return;
    }
    sync.busy = true; sync.msg = 'Buscando móviles nuevos…'; renderFreshness();
    saveStore('ob7_sync', { ...last, tried: Date.now() });
    let note = 'No se pudo consultar la fuente. Se mantiene el catálogo actual.';
    try {
      const meta = await getJson(`${API}index.json`), ver = String(meta.data_version || meta.generated_at || '');
      const day = today();
      if (ver && ver === catalog.ver) {
        commit(catalog.devices, { checkedAt: day }, 'automático');
        note = 'Todo al día: no hay móviles nuevos.';
      } else {
        const t = await getJson(`${API}smartphones/search.json`, 60000);
        const at = Object.fromEntries((t.fields || []).map((f, i) => [f, i]));
        if (!Array.isArray(t.rows) || ['slug', 'name', 'brand', 'year', 'base_model_slug', 'soc'].some(f => at[f] === undefined)) throw new Error('FORMATO');
        const have = new Set(catalog.devices.map(d => phoneKey(d.n, d.b))), minYear = new Date().getFullYear() - 2;
        const cand = t.rows.filter(r => r[at.slug] === r[at.base_model_slug] && r[at.soc] && r[at.year] >= minYear && BRANDS[r[at.brand]]
          && String(r[at.name]).length <= 32 && !/TD-LTE|Dual SIM|Edition|\dGB|RAM|\//i.test(r[at.name]) && !have.has(phoneKey(r[at.name], BRANDS[r[at.brand]])))
          .sort((a, b) => b[at.year] - a[at.year]).slice(0, 90);
        sync.msg = `Comprobando ${cand.length} móviles…`; renderFreshness();
        let failed = 0;
        const info = (await mapLimit(cand, 6, async r => {
          try { return { r, d: await getJson(`${API}smartphones/${encodeURIComponent(r[at.slug])}/index.json`) }; } catch (e) { failed++; return null; }
        })).filter(x => x && x.d && x.d.verified === true && parseDay(x.d.release_date) && x.d.release_date <= day);
        const seen = new Set(have), fresh = [];
        info.sort((a, b) => a.d.release_date.localeCompare(b.d.release_date)).forEach(({ r, d }) => {
          const b = BRANDS[r[at.brand]], n = prettyName(d.name, b), k = phoneKey(n, b);
          if (seen.has(k)) return; seen.add(k);
          fresh.push({ id: k.toLowerCase().replace(/\+/g, '-plus') + '-t', n, b, c: chipName(d.soc && d.soc.name || r[at.soc]), slug: d.soc && d.soc.slug || r[at.soc], y: +d.release_date.slice(0, 4), add: day,
            codes: (d.model_numbers || []).map(x => String(x).split('/')[0].trim()).filter(x => /^[A-Za-z0-9-]{5,20}$/.test(x)) });
        });
        fresh.forEach(d => { d.c = findChip(d.c) || d.c; });
        const all = [...catalog.devices, ...fresh], orphan = all.filter(d => d.slug && !catalog.chips[d.c]);
        const chips = { ...catalog.chips, ...(orphan.length ? await chipSpecs(orphan) : {}) };
        const ok = commit(all, { chips, ver: failed ? '' : ver, updatedAt: fresh.length ? day : catalog.updatedAt, checkedAt: day }, 'automático');
        if (!ok) throw new Error('CATALOGO');
        note = fresh.length ? (fresh.length === 1 ? `Nuevo en el catálogo: ${fresh[0].n}.` : `${fresh.length} móviles nuevos en el catálogo.`) : 'Todo al día: no hay móviles nuevos.';
        if (fresh.length && !manual) toast(note);
      }
      saveStore('ob7_sync', { ok: Date.now(), tried: Date.now() });
    } catch (e) { console.warn('Actualización', e); }
    sync.busy = false; sync.msg = '';
    if (!state.running) renderAll(); else renderFreshness();
    if (manual) { toast(note); if ($('set-now')) openSettings(); }
  }

  // El archivo se reescribe a sí mismo con el catálogo de hoy dentro
  function saveCopy() {
    const data = JSON.stringify(packCatalog(catalog)).replace(/</g, '\\u003c');
    const open = '<script type="application/json" id="seed">', a = SOURCE.lastIndexOf(open + '{'), b = SOURCE.indexOf('</' + 'script>', a);
    if (a < 0 || b < 0) { toast('No se pudo preparar la copia.'); return; }
    const html = `<!DOCTYPE html>\n${SOURCE.slice(0, a)}${open}${data}${SOURCE.slice(b)}${/<\/html>\s*$/.test(SOURCE) ? '' : '</html>'}`;
    const l = document.createElement('a');
    l.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    l.download = 'OmniBench Mobile.html';
    document.body.appendChild(l); l.click(); l.remove();
    setTimeout(() => URL.revokeObjectURL(l.href), 6e4);
    toast('Copia guardada con el catálogo de hoy.');
  }
  function renderFreshness() {
    const d = daysSince(catalog.checkedAt), stale = d > 45;
    $('sync-dot').style.background = sync.busy ? '#0071e3' : stale ? '#f59e0b' : '#10b981';
    $('sync-label').textContent = sync.busy ? sync.msg : stale ? `Catálogo de hace ${d} días` : `${catalog.devices.length} móviles · ${d === 0 ? 'al día hoy' : d === 1 ? 'revisado ayer' : `revisado hace ${d} días`}`;
    $('db-ver').textContent = `v${VERSION}`;
  }
  function openAbout() {
    const L = (u, t) => `<a class="underline" target="_blank" rel="noopener" href="${u}">${t}</a>`;
    const S = (t, ...ps) => `<section class="space-y-1.5"><h3 class="text-xs font-semibold">${t}</h3>${ps.map(p => `<p class="text-[12px] text-zinc-600 dark:text-zinc-300 leading-relaxed">${p}</p>`).join('')}</section>`;
    openModal('Acerca de OmniBench', `Versión ${VERSION} · catálogo del ${fmtDate(catalog.updatedAt)}`, `
      ${S('Qué mide', 'Doce pruebas que se ejecutan de verdad en tu móvil, dentro del navegador. 1000 puntos equivalen a la gama alta actual.', 'El navegador no da acceso al chip de IA dedicado ni a los sensores de temperatura: la IA se mide en la gráfica y la temperatura del modo Estrés es una estimación.', 'Los demás móviles de las tablas no se han probado uno a uno: su nota es la que debería dar su chip en esta misma prueba, calculada con sus núcleos, frecuencias y gráfica. Es orientativa.')}
      ${S('Tu privacidad', 'No hay cuentas, anuncios ni seguimiento. El vídeo y el sonido se analizan en el móvil: no se guardan ni se envían.', 'Tus resultados, la revisión a mano y los ajustes se quedan en este navegador. Puedes borrar el historial en Ajustes y la revisión en el Lab.', 'Solo hay dos conexiones a internet: la prueba de red descarga datos de Cloudflare y la búsqueda de móviles nuevos consulta TechAPI en GitHub. Como en cualquier descarga, esos servicios ven tu dirección IP.')}
      ${S('Datos', `Móviles y chips: ${L('https://github.com/GetTechAPI/TechAPI', 'TechAPI')}, con licencia ${L('https://creativecommons.org/licenses/by-sa/4.0/deed.es', 'CC BY-SA 4.0')}, adaptados para este catálogo.`, 'Las notas son propias de OmniBench. El archivo no incluye puntuaciones de otros programas de medida.')}
      ${S('Marcas y licencias', 'OmniBench es un proyecto independiente, sin relación con los fabricantes que aparecen. Los nombres de móviles y chips son de sus dueños.', `Código y avisos de fallos: ${L('https://github.com/raulal00/omnibenchmobile', 'GitHub')}.`, `Tipografías ${L('https://github.com/rsms/inter', 'Inter')} y ${L('https://github.com/JetBrains/JetBrainsMono', 'JetBrains Mono')}, con licencia SIL Open Font 1.1.`)}
      <button type="button" id="about-back" class="${btnGhost}">Volver a Ajustes</button>`);
    $('about-back').addEventListener('click', openSettings);
  }
  function openSettings() {
    const hist = (loadStore(KEYS.HISTORY, []) || []).filter(h => h && h.raws && h.rev === REV);
        const H = t => `<h3 class="text-xs font-semibold pt-1">${t}</h3>`, P = t => `<p class="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">${t}</p>`;
    openModal('Ajustes', `${catalog.devices.length} móviles · ${Object.keys(catalog.chips).length} chips`, `
      <button type="button" id="set-pick" class="${btnGhost}">${myDevice() ? `Mi móvil: ${esc(myDevice().n)}` : 'Elegir mi modelo'}</button>
      <button type="button" id="set-perm" class="${btnGhost}">Permisos</button>
      ${H('Historial')}
      <div class="${box} divide-y divide-black/[0.05] dark:divide-white/[0.06]">${hist.slice(0, 8).map(h => `<div class="px-3 py-2 flex justify-between text-[12px]"><span class="text-zinc-600 dark:text-zinc-400">${new Date(h.t).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${esc({ quick: 'Rápido', medium: 'Medio', full: 'Completo' }[h.mode] || '')}</span><span class="font-mono font-semibold tnum">${fmt(indexOf(h.raws))}</span></div>`).join('') || '<div class="p-3 text-[12px] text-zinc-600 dark:text-zinc-400">Aún no hay pruebas guardadas en este navegador.</div>'}</div>
      ${hist.length ? `${P('El índice se recalcula con el catálogo de hoy: baja cuando salen móviles más rápidos.')}<div class="grid grid-cols-2 gap-1.5"><button type="button" id="set-report" class="${btnGhost}">Copiar informe</button><button type="button" id="set-clear" class="${btnGhost}">Borrar historial</button></div>` : ''}
      ${H('Móviles nuevos')}
      ${P(`Última revisión: ${fmtDate(catalog.checkedAt)}. Se buscan solos una vez por semana, al abrir la página con wifi.`)}
      <button type="button" id="set-now" class="${btnGhost}" ${sync.busy ? 'disabled' : ''}>${sync.busy ? 'Buscando…' : 'Buscar ahora'}</button>
      ${H('Usar sin conexión')}
      <button type="button" id="set-save" class="${btnGhost}">Descargar la app</button>
      ${P('Un solo archivo con el catálogo de hoy. También sirve para pasarla a otro móvil.')}
      <button type="button" id="set-about" class="${btnGhost}">Acerca de OmniBench</button>`);
    const on = (id, f, ev = 'click') => { const e = $(id); if (e) e.addEventListener(ev, f); };
    on('set-now', () => { autoUpdate(true); if (sync.busy) { $('set-now').disabled = true; $('set-now').textContent = 'Buscando…'; } });
    if (window.claude && window.claude.use) { const b = $('set-save'); b.nextElementSibling.remove(); b.previousElementSibling.remove(); b.remove(); }
    on('set-save', saveCopy);
    on('set-pick', () => openPicker());
    on('set-perm', () => openPermissions());
    on('set-about', openAbout);
    on('set-report', () => {
      const r = state.lastRun; if (!r) { toast('Haz antes la prueba.'); return; }
      const lines = TESTS.map(t => `${t.name}: ${r.results[t.id] ? r.results[t.id].metrics.primary : '—'}${scoreOf(t.id, r.results) ? ` (${fmt(scoreOf(t.id, r.results))})` : ''}`);
      toast(copyText([`OmniBench · ${$('hw-name').textContent}`, `Índice ${fmt(indexOf(r.results))} (1000 = gama alta a ${fmtDate(catalog.updatedAt)})`, ...lines, `Detalle: ${JSON.stringify({ cpu: r.results.cpuSingle && r.results.cpuSingle.metrics, multi: r.results.cpuMulti && r.results.cpuMulti.metrics, gpu: r.results.gpu && r.results.gpu.metrics, hw: state.hw, v: VERSION })}`].join('\n')) ? 'Informe copiado.' : 'No se pudo copiar.');
    });
    let armed = false;
    on('set-clear', e => {
      if (!armed) { armed = true; e.currentTarget.textContent = 'Pulsa otra vez para borrar'; return; }
      saveStore(KEYS.HISTORY, []); openSettings();
    });
  }

  /* =====================================================================
   * 9. LAB
   * ===================================================================== */
  const touchLab = {
    pts: new Map(), max: 0, stamps: [], hz: 0, trail: [],
    reset() { this.pts.clear(); this.max = 0; this.stamps = []; this.hz = 0; this.trail = []; $('touch-hint').classList.remove('hidden'); this.stats(); this.draw(); },
    event(e, kind) {
      const r = $('touch-pad').getBoundingClientRect();
      $('touch-hint').classList.add('hidden');
      if (kind === 'up') { this.pts.delete(e.pointerId); this.stats(); this.draw(); return; }
      if (kind === 'move' && !this.pts.has(e.pointerId)) return;
      // getCoalescedEvents devuelve todas las muestras del panel, no una por fotograma
      const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      (ev.length ? ev : [e]).forEach(p => {
        this.trail.push({ x: (p.clientX - r.left) / r.width, y: (p.clientY - r.top) / r.height, id: e.pointerId });
        if (kind === 'move' && e.pointerId === this.pts.keys().next().value) this.stamps.push(p.timeStamp);
      });
      if (this.trail.length > 400) this.trail.splice(0, this.trail.length - 400);
      if (this.stamps.length > 400) this.stamps.splice(0, this.stamps.length - 400);
      this.pts.set(e.pointerId, { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
      this.max = Math.max(this.max, this.pts.size);
      const d = this.stamps.slice(1).map((t, i) => t - this.stamps[i]).filter(x => x > 0.5 && x < 60);
      if (d.length > 12) this.hz = d.length * 1000 / d.reduce((a, b) => a + b, 0);
      this.stats(); this.draw();
    },
    stats() {
      $('touch-hz').textContent = this.hz ? `${fmt(this.hz)} Hz` : '— Hz';
      $('touch-pts').textContent = `${this.pts.size} / ${this.max}`;
      $('touch-ms').textContent = this.hz ? `${fmt(1000 / this.hz, 1)} ms` : '— ms';
    },
    draw() {
      const c = $('touch-pad'), x = c.getContext('2d'), w = c.width, h = c.height, dpr = Math.min(2, window.devicePixelRatio || 1);
      x.clearRect(0, 0, w, h);
      this.trail.forEach((p, i) => { x.globalAlpha = 0.5 * i / this.trail.length; x.fillStyle = '#0071e3'; x.beginPath(); x.arc(p.x * w, p.y * h, 3 * dpr, 0, 7); x.fill(); });
      x.globalAlpha = 1; x.strokeStyle = '#0071e3'; x.lineWidth = 2 * dpr;
      this.pts.forEach(p => { x.beginPath(); x.arc(p.x * w, p.y * h, 26 * dpr, 0, 7); x.stroke(); });
    }
  };
  function applyLab(id, r, key) {
    state[key] = r;
    saveRun({ ...(state.lastRun ? state.lastRun.results : {}), [id]: r }, state.lastRun ? state.lastRun.mode : 'piece', false);
    renderAll();
  }
  const micLab = {
    m: null, raf: 0,
    async toggle() {
      if (this.m) { this.stop(true); return; }
      const b = $('btn-mic-toggle'); b.disabled = true; audio.wake();
      try { this.m = await openMic(); }
      catch (e) { $('mic-status').firstElementChild.textContent = permissionText(e, 'micrófono'); perm.fail('mic', e); if (['denied', 'blocked', 'none'].includes(perm.s.mic)) openPermissions(); return; }
      finally { b.disabled = false; }
      b.textContent = 'Detener y guardar';
      $('mic-status').firstElementChild.textContent = 'Escuchando: alterna silencio y voz';
      $('mic-sr').textContent = `${fmt(this.m.ctx.sampleRate / 1000, 1)} kHz`;
      const loop = () => {
        if (!this.m) return;
        const c = $('mic-canvas'), x = c.getContext('2d'), an = this.m.an, f = new Uint8Array(an.frequencyBinCount);
        const lv = this.m.read(); an.getByteFrequencyData(f);
        $('mic-db').textContent = `${fmt(lv)} dBFS`;
        const r = this.m.result(); if (r) $('mic-snr').textContent = `${fmt(r.raw)} dB`;
        let pk = 0; f.forEach((v, i) => { if (v > f[pk]) pk = i; });
        $('mic-dom-freq').textContent = f[pk] > 60 ? `${fmt(pk * this.m.ctx.sampleRate / an.fftSize)} Hz` : '— Hz';
        x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#0071e3';
        const n = 56, bw = c.width / n;
        for (let i = 0; i < n; i++) { const v = f[Math.floor(Math.pow(i / n, 2) * f.length * 0.6)] / 255; x.fillRect(i * bw + 1, c.height * (1 - v * 0.9), Math.max(1, bw - 2), c.height * v * 0.9); }
        this.raf = requestAnimationFrame(loop);
      };
      loop();
    },
    stop(save) {
      if (!this.m) return;
      cancelAnimationFrame(this.raf);
      const r = this.m.result(); this.m.close(); this.m = null;
      $('btn-mic-toggle').textContent = 'Iniciar análisis de micrófono';
      $('mic-status').firstElementChild.textContent = 'Micrófono apagado';
      if (save && r) { applyLab('mic', r, 'labMicResult'); toast('Medida de micrófono guardada.'); }
    }
  };
  const camLab = {
    stream: null, facing: 'environment', busy: false,
    stop() {
      if (this.stream) this.stream.getTracks().forEach(t => t.stop());
      this.stream = null; $('cam-preview').srcObject = null;
      $('cam-preview').classList.add('hidden'); $('cam-placeholder').classList.remove('hidden');
      $('btn-cam-test').textContent = 'Probar cámara';
    },
    async toggle() {
      if (this.busy) return;
      if (this.stream) { this.stop(); return; }
      this.busy = true; $('btn-cam-test').textContent = 'Midiendo…';
      const v = $('cam-preview'); v.classList.remove('hidden'); $('cam-placeholder').classList.add('hidden');
      try {
        const known = perm.s.camera === 'granted' && location.protocol === 'https:', t0 = performance.now();
        this.stream = await openVideo(this.facing); perm.s.camera = 'granted';
        const result = await measureCamera(this.stream, v, known ? performance.now() - t0 : 0), m = result.metrics;
        $('cam-res').textContent = `${m.w}×${m.h}`;
        $('cam-fps').textContent = `${fmt(m.fps)} / ${m.lenses}`;
        $('cam-start').textContent = m.start ? `${fmt(m.start)} ms` : '—';
        applyLab('camera', result, 'labCamResult');
        if (state.view !== 'lab' || state.labTab !== 'camera') this.stop(); else $('btn-cam-test').textContent = 'Apagar cámara';
      } catch (e) { this.stop(); perm.fail('camera', e); if (['denied', 'blocked', 'none'].includes(perm.s.camera)) openPermissions(); else toast(permissionText(e, 'cámara')); }
      finally { this.busy = false; }
    }
  };
  /* =====================================================================
   * 9b. REVISIÓN GUIADA: LO QUE NINGUNA MEDIDA PUEDE JUZGAR SOLA
   * =====================================================================
   * Pensada para comprobar un móvil de segunda mano o uno que se ha caído. No da puntos: solo «bien» o «problema». */
  const stage = {
    open: false, done: null,
    show() {
      return new Promise(resolve => {
        this.open = true; guardBack(); lockPage(true);
        const el = $('check-stage'); el.classList.remove('hidden');
        try { const f = el.requestFullscreen && el.requestFullscreen({ navigationUI: 'hide' }); if (f && f.catch) f.catch(() => {}); } catch (e) {}
        this.done = v => {
          this.open = false; this.done = null; lockPage(false); el.classList.add('hidden'); el.style.background = '';
          el.onpointerdown = el.onpointermove = el.onpointerup = el.onpointercancel = $('check-end').onclick = null;
          $('check-end').classList.add('hidden'); $('check-canvas').width = 1;
          if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
          resolve(v);
        };
      });
    },
    close(v = null) { if (this.done) this.done(v); },
    hint(txt, color) { const h = $('check-hint'); h.textContent = txt; h.style.color = color; h.style.opacity = 1; clearTimeout(this.ht); this.ht = setTimeout(() => { h.style.opacity = 0; }, 1800); }
  };
  // Pregunta con dos respuestas. Las comprobaciones devuelven true (bien), false (problema), null (saltada) o undefined (salir)
  function ask(title, sub, html, yes = 'Va bien', no = 'Hay un problema') {
    return new Promise(resolve => {
      openModal(title, sub, `${html}<div class="grid grid-cols-2 gap-1.5"><button type="button" id="ask-no" class="${btnGhost}">${no}</button><button type="button" id="ask-yes" class="${btnMain}">${yes}</button></div>`);
      let v;
      onModalClose = () => resolve(v);
      $('ask-yes').addEventListener('click', () => { v = true; closeModal(); });
      $('ask-no').addEventListener('click', () => { v = false; closeModal(); });
    });
  }
  const para = t => `<p class="text-[12px] leading-relaxed text-zinc-600 dark:text-zinc-300">${t}</p>`;
  async function checkPixels() {
    const el = $('check-stage'), colors = [['#ffffff', '#3f3f46'], ['#000000', '#d4d4d8'], ['#ff0000', '#ffffff'], ['#00ff00', '#18181b'], ['#0000ff', '#ffffff'], ['#808080', '#ffffff']];
    let i = 0;
    const paint = () => { el.style.background = colors[i][0]; stage.hint(i ? `${i + 1} de ${colors.length}` : 'Busca puntos, líneas o manchas. Toca para cambiar de color.', colors[i][1]); };
    const p = stage.show(); paint();
    let armed = 0; setTimeout(() => { armed = 1; }, 250); // el toque que abre la prueba no debe pasar de color
    el.onpointerup = () => { if (!armed) return; if (++i < colors.length) paint(); else stage.close(true); };
    if (!await p) return undefined;
    return ask('Píxeles y manchas', '¿Se veía la pantalla limpia?', para('Un problema sería un punto que no cambia de color, una línea, una sombra o una zona con otro tono.'), 'Sí, limpia', 'He visto algo');
  }
  async function checkZones() {
    const el = $('check-stage'), cv = $('check-canvas'), end = $('check-end');
    const p = stage.show();
    await sleep(320); if (!stage.open) return undefined; // la pantalla completa cambia el tamaño
    let cols, rows, hit, left, idle = 0;
    const size = () => {
      const w = el.clientWidth, h = el.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
      cols = Math.max(5, Math.round(w / 48)); rows = Math.max(5, Math.round(h / 48)); hit = new Uint8Array(cols * rows); left = hit.length;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      const c = cv.getContext('2d'); c.fillStyle = '#18181b'; c.fillRect(0, 0, cv.width, cv.height);
      c.strokeStyle = '#3f3f46'; c.lineWidth = 1; c.beginPath();
      for (let i = 1; i < cols; i++) { const x = Math.round(cv.width * i / cols) + 0.5; c.moveTo(x, 0); c.lineTo(x, cv.height); }
      for (let i = 1; i < rows; i++) { const y = Math.round(cv.height * i / rows) + 0.5; c.moveTo(0, y); c.lineTo(cv.width, y); }
      c.stroke();
    };
    const mark = (x, y) => {
      const i = Math.floor(cols * x / el.clientWidth), j = Math.floor(rows * y / el.clientHeight), k = j * cols + i;
      if (i < 0 || j < 0 || i >= cols || j >= rows || hit[k]) return;
      hit[k] = 1; left--;
      const c = cv.getContext('2d'), a = Math.round(cv.width * i / cols), b = Math.round(cv.height * j / rows);
      c.fillStyle = '#0071e3'; c.fillRect(a + 1, b + 1, Math.round(cv.width * (i + 1) / cols) - a - 1, Math.round(cv.height * (j + 1) / rows) - b - 1);
    };
    size(); stage.hint('Pasa el dedo por toda la pantalla hasta pintarla entera', '#ffffff');
    const last = new Map(), wait = () => { clearTimeout(idle); idle = setTimeout(() => { if (stage.open) end.classList.remove('hidden'); }, 1500); };
    const move = e => {
      const from = last.get(e.pointerId); if (!from) return;
      // Entre dos muestras se pinta el camino recorrido; un salto grande (la pantalla ha dejado de sentir el dedo) no se rellena
      const dx = e.clientX - from.x, dy = e.clientY - from.y, d = Math.hypot(dx, dy), n = d > 160 ? 0 : Math.ceil(d / 12);
      for (let i = 1; i < n; i++) mark(from.x + dx * i / n, from.y + dy * i / n);
      mark(e.clientX, e.clientY); last.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (!left) { clearTimeout(idle); stage.close('full'); }
    };
    el.onpointerdown = e => { if (e.target === end) return; try { el.setPointerCapture(e.pointerId); } catch (x) {} last.set(e.pointerId, { x: e.clientX, y: e.clientY }); end.classList.add('hidden'); clearTimeout(idle); move(e); };
    el.onpointermove = move;
    el.onpointerup = el.onpointercancel = e => { last.delete(e.pointerId); if (!last.size) wait(); };
    end.onclick = () => stage.close('part'); wait();
    const r = await p; clearTimeout(idle);
    if (r === 'full') { toast('Toda la pantalla responde.'); return true; }
    if (!r) return undefined;
    const pct = Math.round(100 * (1 - left / hit.length));
    const ok = await ask('Zonas táctiles', `Has pintado el ${pct} %`, para('¿Alguna zona se quedó sin pintar aunque pasaras el dedo por encima? En los bordes puede ser la funda o el gesto del sistema.'), 'No, ninguna', 'Sí, no responde');
    // Sin haber pasado por casi toda la pantalla no se puede dar por buena
    if (ok === true && pct < 90) { toast('Sin guardar: pinta casi toda la pantalla para darla por buena.'); return null; }
    return ok;
  }
  function beep(pan) {
    const ctx = audio.wake(); if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + 0.05;
    o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(880, t + 0.7);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.5, t + 0.04); g.gain.setValueAtTime(0.5, t + 0.65); g.gain.linearRampToValueAtTime(0, t + 0.75);
    o.connect(g);
    if (ctx.createStereoPanner) { const s = ctx.createStereoPanner(); s.pan.value = pan; g.connect(s); s.connect(ctx.destination); } else g.connect(ctx.destination);
    o.start(t); o.stop(t + 0.8);
  }
  function checkSpeakers() {
    const side = (id, t) => `<div id="${id}" class="${box} py-4 text-center text-xs font-semibold transition">${t}</div>`;
    const answer = ask('Altavoces', 'Sube el volumen', `<div class="grid grid-cols-2 gap-1.5">${side('spk-l', 'Izquierda')}${side('spk-r', 'Derecha')}</div>${para('¿Suenan los dos lados, limpios y sin chasquidos? Con el móvil en horizontal se distinguen mejor. Algunos modelos tienen un solo altavoz.')}<button type="button" id="ask-again" class="${btnGhost}">Repetir el sonido</button>`, 'Suenan bien');
    const lit = (id, on) => { const e = $(id); if (e) e.style.outline = on ? '2px solid #0071e3' : ''; };
    let turn = 0;
    const play = async () => {
      const me = ++turn, alive = () => me === turn && $('spk-l');
      for (const [id, pan] of [['spk-l', -1], ['spk-r', 1]]) { if (!alive()) return; ['spk-l', 'spk-r'].forEach(x => lit(x, x === id)); beep(pan); await sleep(1100); }
      if (alive()) lit('spk-r', false);
    };
    $('ask-again').addEventListener('click', play); play();
    return answer.finally(() => { turn++; });
  }
  function checkVibration() {
    const buzz = () => { try { navigator.vibrate([250, 150, 250, 150, 500]); } catch (e) {} };
    const answer = ask('Vibración', 'Dos pulsos cortos y uno largo', `${para('¿Los has notado? Si no, mira que el móvil no tenga la vibración desactivada.')}<button type="button" id="ask-again" class="${btnGhost}">Repetir</button>`, 'Sí, vibra', 'No vibra');
    $('ask-again').addEventListener('click', buzz); buzz();
    return answer.finally(() => { try { navigator.vibrate(0); } catch (e) {} });
  }
  async function checkMotion() {
    await perm.motion();
    const line = (id, t) => `<div class="flex items-center gap-2 text-[12px]"><span class="w-32">${t}</span><span class="flex-1 h-1.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden"><span id="${id}" class="block h-full rounded-full bg-[#0071e3]" style="width:0"></span></span></div>`;
    let lo = [99, 99], hi = [-99, -99], seen = 0, over = false;
    const answer = ask('Giro y movimiento', 'Mueve el móvil', `<div class="${box} p-3 space-y-2.5">${line('mv-x', 'A los lados')}${line('mv-y', 'Adelante y atrás')}</div><p id="mv-txt" class="text-[12px] leading-relaxed text-zinc-600 dark:text-zinc-300">Inclínalo hacia cada lado hasta llenar las dos barras.</p>`, 'Saltar', 'No responde');
    const h = e => {
      const a = e.accelerationIncludingGravity; if (!a || a.x === null || a.y === null || over) return; seen++;
      [a.x, a.y].forEach((v, i) => { lo[i] = Math.min(lo[i], v); hi[i] = Math.max(hi[i], v); });
      const f = i => Math.min(1, (hi[i] - lo[i]) / 9);
      ['mv-x', 'mv-y'].forEach((id, i) => { const b = $(id); if (b) b.style.width = `${100 * f(i)}%`; });
      if (f(0) === 1 && f(1) === 1) { over = 'ok'; toast('El sensor de movimiento responde.'); closeModal(); }
    };
    window.addEventListener('devicemotion', h);
    const quiet = setTimeout(() => { const t = $('mv-txt'); if (t && !seen) t.textContent = perm.s.motion === 'denied' ? 'El navegador ha denegado el permiso de movimiento. Recarga la página y acéptalo.' : 'No llegan datos del sensor. Puede ser el navegador: prueba con Chrome o Safari antes de darlo por roto.'; }, 1800);
    const r = await answer; window.removeEventListener('devicemotion', h); clearTimeout(quiet);
    return over === 'ok' ? true : r === true ? null : r;
  }
  async function checkCharge() {
    const b = await withTimeout(navigator.getBattery().catch(() => null), 800, null); if (!b) return null;
    let ok = false;
    const answer = ask('Carga', b.charging ? 'Está cargando' : 'No está cargando', para(b.charging ? 'Desenchufa el cable. Si el móvil lo nota, esto se cierra solo.' : 'Enchufa el cargador. Si el móvil lo nota, esto se cierra solo.'), 'Saltar', 'No lo detecta');
    const h = () => { ok = true; toast(b.charging ? 'El conector de carga funciona.' : 'El móvil detecta el cable.'); closeModal(); };
    b.addEventListener('chargingchange', h);
    const r = await answer; b.removeEventListener('chargingchange', h);
    return ok ? true : r === true ? null : r;
  }
  const CHECKS = [
    { id: 'pixels', icon: 'display', n: 'Píxeles y manchas', d: 'Seis colores a pantalla completa', run: checkPixels, can: () => true },
    { id: 'zones', icon: 'touch', n: 'Zonas táctiles', d: 'Pinta la pantalla con el dedo', run: checkZones, can: () => navigator.maxTouchPoints > 0 },
    { id: 'speakers', icon: 'speaker', n: 'Altavoces', d: 'Un sonido a cada lado', run: checkSpeakers, can: () => !!(window.AudioContext || window.webkitAudioContext) },
    { id: 'vibra', icon: 'vibra', n: 'Vibración', d: 'Tres pulsos', run: checkVibration, can: () => !!navigator.vibrate && state.hw.mobile !== false },
    { id: 'motion', icon: 'tilt', n: 'Giro y movimiento', d: 'Inclina el móvil', run: checkMotion, can: () => 'DeviceMotionEvent' in window && !env.kind && navigator.maxTouchPoints > 0 },
    { id: 'charge', icon: 'plug', n: 'Carga', d: 'Enchufa o desenchufa el cable', run: checkCharge, can: () => !!navigator.getBattery && navigator.maxTouchPoints > 0 }
  ];
  const checkData = () => { const d = loadStore(KEYS.CHECK, {}); return d && typeof d === 'object' ? d : {}; };
  function checkLine() {
    const d = checkData(), done = CHECKS.filter(c => d[c.id]), bad = done.filter(c => !d[c.id].ok);
    return !done.length ? '' : `Revisión a mano: ${done.length - bad.length} bien${bad.length ? `, ${plural(bad.length, 'problema')} (${bad.map(c => c.n.toLowerCase()).join(', ')})` : ''}`;
  }
  function checkReport() {
    const d = checkData(), last = Math.max(...Object.values(d).map(x => +x.t || 0));
    return [`Revisión de ${$('hw-name').textContent} con OmniBench, ${new Date(last).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}`, ...CHECKS.map(c => `${c.n}: ${d[c.id] ? (d[c.id].ok ? 'bien' : 'PROBLEMA') : 'sin revisar'}`)].join('\n');
  }
  function renderChecks() {
    const d = checkData(), can = CHECKS.filter(c => c.can()), done = can.filter(c => d[c.id]), bad = done.filter(c => !d[c.id].ok);
    $('lab-check').innerHTML = `
      <div class="panel-card rounded-xl px-3 py-2.5 shrink-0 flex items-center justify-between gap-3"><div class="min-w-0"><div class="text-xs font-semibold">${!done.length ? 'Revisa lo que no se puede medir' : bad.length ? `${plural(bad.length, 'problema')} en ${done.length} de ${can.length}` : done.length === can.length ? 'Todo bien' : `${done.length} de ${can.length} revisadas, todo bien`}</div><div class="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">${done.length ? 'No cuenta para el índice' : 'Útil al comprar un móvil usado o tras un golpe'}</div></div>
        <button type="button" data-act="checks" class="shrink-0 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 transition">${done.length ? 'Repetir todo' : 'Empezar'}</button></div>
      <div class="panel-card rounded-2xl shrink-0 divide-y divide-black/[0.05] dark:divide-white/[0.06] overflow-hidden">${CHECKS.map(c => {
        const r = d[c.id], ok = c.can();
        return `<button type="button" ${ok ? `data-check="${c.id}"` : 'disabled'} class="w-full px-3 py-2.5 min-h-[52px] flex items-center gap-3 text-left transition ${ok ? 'hover:bg-zinc-50 dark:hover:bg-surface-850' : ''}"><span class="text-zinc-600 dark:text-zinc-400 shrink-0">${ICONS[c.icon]}</span><span class="flex-1 min-w-0"><span class="block text-xs font-semibold truncate">${c.n}</span><span class="block text-[11px] text-zinc-600 dark:text-zinc-400 truncate">${ok ? c.d : 'Este navegador no lo permite'}</span></span><span class="text-[12px] font-semibold shrink-0 ${!ok ? 'text-zinc-600 dark:text-zinc-400' : !r ? 'text-[#0071e3] dark:text-sky-300' : r.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}">${!ok ? '—' : !r ? 'Probar' : r.ok ? 'Bien' : 'Problema'}</span></button>`;
      }).join('')}</div>
      ${done.length ? `<div class="grid grid-cols-2 gap-1.5 shrink-0"><button type="button" data-act="check-clear" class="${btnGhost}">Borrar</button><button type="button" data-act="check-share" class="${btnGhost}">Compartir revisión</button></div>` : ''}`;
  }
  let checking = false;
  async function runChecks(ids) {
    if (checking || state.running) return;
    checking = true; perm.awake(true);
    try {
      for (const id of ids) {
        const c = CHECKS.find(x => x.id === id); if (!c || !c.can()) continue;
        const ok = await c.run();
        if (typeof ok === 'boolean') { const d = checkData(); d[id] = { ok, t: Date.now() }; saveStore(KEYS.CHECK, d); }
        renderChecks();
        if (ok === undefined || state.view !== 'lab' || document.hidden) break;
        if (ids.length > 1) await sleep(250);
      }
    } catch (e) { console.warn('Revisión', e); toast('No se pudo hacer esta comprobación.'); } finally { checking = false; perm.awake(false); }
  }
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement && !stage.open) document.exitFullscreen().catch(() => {}); // llegó tarde: ya se había cerrado
    if (!document.fullscreenElement && stage.open && stage.full) stage.close();
    stage.full = !!document.fullscreenElement;
  });

  function setLab(tab) {
    if (tab !== 'mic') micLab.stop(false);
    if (tab !== 'camera') camLab.stop();
    state.labTab = tab;
    ['check', 'touch', 'mic', 'camera'].forEach(k => $(`lab-${k}`).classList.toggle('hidden', k !== tab));
    document.querySelectorAll('.lab-btn').forEach(b => segStyle(b, b.dataset.lab === tab));
    if (tab === 'check') renderChecks();
    requestAnimationFrame(() => { resizeCanvases(); touchLab.draw(); });
  }
  function setView(v) {
    if (v !== state.view) document.querySelector('main').scrollTop = 0;
    state.view = v;
    ['bench', 'pieces', 'lab', 'compare'].forEach(k => $(`view-${k}`).classList.toggle('hidden', k !== v));
    document.querySelectorAll('.nav-btn').forEach(b => {
      const on = b.dataset.view === v;
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      b.classList.toggle('text-[#0071e3]', on); b.classList.toggle('dark:text-sky-400', on);
      b.classList.toggle('text-zinc-600', !on); b.classList.toggle('dark:text-zinc-400', !on);
    });
    if (v !== 'lab') { micLab.stop(false); camLab.stop(); } else setLab(state.labTab);
    if (v === 'pieces') renderPieces();
    if (v === 'compare') renderCompare();
    requestAnimationFrame(resizeCanvases);
  }
  function renderAll() {
    renderFreshness(); renderHardware();
    if (!state.running) { renderScore(); renderBenchMatrix(state.lastRun ? state.lastRun.results : {}, null); }
    if (state.view === 'pieces') renderPieces();
    if (state.view === 'compare') renderCompare();
  }
  function setTheme(t, save) {
    document.documentElement.classList.toggle('dark', t === 'dark');
    $('theme-color').content = t === 'dark' ? '#09090b' : '#ffffff';
    if (save) saveStore(KEYS.THEME, t);
    drawWave();
  }
  function setRunButtons(running, stopText = 'Detener') {
    document.getElementById('btn-start').classList.toggle('hidden', running);
    document.getElementById('btn-stop').classList.toggle('hidden', !running);
    perm.awake(running);
    document.getElementById('btn-stop-txt').textContent = stopText;
    document.querySelectorAll('.mode-btn, .stress-toggle, .ssec-btn').forEach(b => {
      b.disabled = running;
      b.classList.toggle('opacity-50', running);
    });
    const secInp = document.getElementById('stress-sec-input');
    if (secInp) secInp.disabled = running;
    if (state.mode === 'endless') document.getElementById('opts-stress-time').classList.toggle('hidden', running);
  }

  function renderSwitches() {
    const swCam = document.getElementById('sw-optical');
    const swMic = document.getElementById('sw-mic');
    if (swCam) swCam.setAttribute('aria-checked', String(state.optCamera));
    if (swMic) swMic.setAttribute('aria-checked', String(state.optMic));
  }

  function renderStressControls() {
    const cfg = state.stressCfg;
    document.querySelectorAll('[data-stress-part]').forEach(btn => {
      const k = btn.getAttribute('data-stress-part');
      btn.setAttribute('aria-checked', String(!!cfg.parts[k]));
    });

    document.querySelectorAll('.ssec-btn').forEach(btn => {
      const val = parseInt(btn.getAttribute('data-stress-sec'), 10);
      const active = (val === 0 && cfg.endless) || (!cfg.endless && val === cfg.seconds);
      btn.className = `ssec-btn px-1.5 py-1 rounded text-[11px] font-mono tnum transition ${
        active
          ? 'bg-white dark:bg-surface-800 text-zinc-900 dark:text-white shadow-sm font-semibold'
          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
      }`;
    });

    const inp = document.getElementById('stress-sec-input');
    if (inp) {
      if (document.activeElement !== inp) inp.value = cfg.endless ? '' : String(cfg.seconds);
      inp.placeholder = cfg.endless ? '∞' : '60';
    }
  }

  function renderModeButtons() {
    const isStress = state.mode === 'endless';
    document.querySelectorAll('.mode-btn').forEach(b => {
      const active = b.getAttribute('data-mode') === state.mode;
      b.className = `mode-btn py-1.5 rounded-md text-[12px] font-medium transition text-center ${
        active
          ? 'bg-white dark:bg-surface-800 text-zinc-900 dark:text-white shadow-sm'
          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
      }`;
    });

    document.getElementById('opts-standard').classList.toggle('hidden', isStress);
    document.getElementById('opts-stress').classList.toggle('hidden', !isStress);
    document.getElementById('opts-stress-time').classList.toggle('hidden', !isStress);

    if (!isStress && !state.running) {
      document.getElementById('stress-chart-wrap').classList.add('hidden');
      document.getElementById('btn-stage-mode').classList.add('hidden');
    }

    document.getElementById('btn-start-txt').textContent = 'Empezar';
    renderStressControls();

    if (!state.running) {
      const activeLabels = ['cpu', 'gpu', 'ram', 'ufs'].filter(k => state.stressCfg.parts[k]).map(k => k.toUpperCase()).join('+');
      const durTxt = state.stressCfg.endless ? 'Sin fin' : `${state.stressCfg.seconds}s`;
      const subMap = {
        quick: 'Rápido (unos 15 s)',
        medium: 'Medio (unos 22 s)',
        full: 'Completo (unos 35 s) · más preciso',
        endless: `Estrés ${activeLabels || 'CPU'} · ${durTxt}`
      };
      document.getElementById('prog-label').textContent = subMap[state.mode];
    }
  }
  /* =====================================================================
   * 10. EVENTOS Y ARRANQUE
   * ===================================================================== */
  function bindEvents() {
    document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
    document.querySelectorAll('.lab-btn').forEach(b => b.addEventListener('click', () => setLab(b.dataset.lab)));
    $('pieces-go').addEventListener('click', () => { setView('bench'); startRun(); });
    document.querySelectorAll('.pgroup-btn').forEach(b => b.addEventListener('click', () => { state.pgroup = b.dataset.pgroup; renderPieces(); }));
    document.querySelectorAll('.cat-tab').forEach(b => b.addEventListener('click', () => { state.cat = b.dataset.cat; state.page = -1; state.query = $('comp-q').value = ''; renderCompare(); }));
    $('comp-q').addEventListener('input', e => { state.query = e.target.value; state.page = 0; renderCompare(); });
    $('btn-prev-page').addEventListener('click', () => { state.page--; renderCompare(); });
    $('btn-next-page').addEventListener('click', () => { state.page++; renderCompare(); });
    $('btn-settings').addEventListener('click', openSettings);
    $('btn-theme').addEventListener('click', () => setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark', true));
    $('hw-band').addEventListener('click', () => openPicker());
    $('modal-close').addEventListener('click', closeModal);
    $('modal-backdrop').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (stage.open) stage.close(); else closeModal(); } });
    window.addEventListener('popstate', () => {
      if (!backGuard) return;
      backGuard = false;
      if (stage.open) stage.close();
      else if (!$('modal-backdrop').classList.contains('hidden')) closeModal();
      else if (state.view !== 'bench' && !state.running) setView('bench');
      else history.back();
    });
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-piece],[data-rerun],[data-dev],[data-mine],[data-unset],[data-with],[data-vs],[data-check]');
      if (!t) return;
      if (t.dataset.piece) { if (!state.running) openPieceModal(t.dataset.piece); }
      else if (t.dataset.rerun) runSinglePiece(t.dataset.rerun);
      else if (t.dataset.with) openPicker('', t.dataset.with);
      else if (t.dataset.vs) openVersus(...t.dataset.vs.split('|'));
      else if (t.dataset.check) runChecks([t.dataset.check]);
      else if (t.dataset.dev) openDeviceModal(t.dataset.dev);
      else if (t.dataset.mine) setMyDevice(t.dataset.mine);
      else setMyDevice(null);
    });
    document.addEventListener('change', e => { if (e.target.matches('[data-photo]')) { const f = e.target.files[0]; e.target.value = ''; readPhoto(f); } else if (e.target.matches('[data-voice]')) { const f = e.target.files[0]; e.target.value = ''; audio.wake(); readVoice(f); } });
    const act = a => {
      if (a === 'run') { closeModal(); setView('bench'); if (state.mode === 'endless') { state.mode = 'quick'; renderModeButtons(); } startRun(); }
      else if (a === 'pick') openPicker();
      else if (a === 'share') shareMine();
      else if (a === 'checks') { audio.wake(); perm.motion(); runChecks(CHECKS.filter(c => c.can()).map(c => c.id)); }
      else if (a === 'check-share') shareText(checkReport());
      else if (a === 'check-clear') { saveStore(KEYS.CHECK, {}); renderChecks(); }
      else if (a === 'mine') {
        if ($('comp-place').dataset.here) { openMine(); return; }
        state.gpuApi = ''; state.query = $('comp-q').value = ''; if (state.cat === 'news') state.cat = 'similar';
        state.page = -1; renderCompare();
      }
    };
    $('comp-api').addEventListener('click', () => { state.gpuApi = gpuApi() === 'metal' ? 'vulkan' : 'metal'; state.page = -1; renderCompare(); });
    $('comp-place').addEventListener('click', e => act(e.currentTarget.dataset.act));
    $('stage-go').addEventListener('click', () => { state.cat = 'similar'; state.query = $('comp-q').value = ''; state.page = -1; setView('compare'); });
    ['modal-body', 'lab-check'].forEach(id => $(id).addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) act(b.dataset.act); }));
    $('sw-optical').addEventListener('click', () => { if (!state.running) { state.optCamera = !state.optCamera; saveOpts(); } });
    $('sw-mic').addEventListener('click', () => { if (!state.running) { state.optMic = !state.optMic; saveOpts(); } });

    const pad = $('touch-pad');
    pad.addEventListener('pointerdown', e => { try { pad.setPointerCapture(e.pointerId); } catch (x) {} touchLab.event(e, 'down'); });
    pad.addEventListener('pointermove', e => touchLab.event(e, 'move'));
    ['pointerup', 'pointercancel'].forEach(n => pad.addEventListener(n, e => touchLab.event(e, 'up')));
    $('btn-touch-reset').addEventListener('click', () => touchLab.reset());
    $('btn-touch-save').addEventListener('click', () => {
      if (!touchLab.hz) { toast('Desliza un dedo unos segundos antes de guardar.'); return; }
      applyLab('touch', { raw: touchLab.hz, metrics: { primary: `${fmt(touchLab.hz)} Hz`, secondary: `${plural(touchLab.max, 'dedo')} a la vez · ${fmt(1000 / touchLab.hz, 1)} ms` } }, 'labTouchResult');
      toast('Medida táctil guardada.');
    });
    $('btn-mic-toggle').addEventListener('click', () => micLab.toggle());
    $('btn-cam-test').addEventListener('click', () => camLab.toggle());
    $('btn-cam-facing').addEventListener('click', () => {
      camLab.facing = camLab.facing === 'environment' ? 'user' : 'environment';
      $('btn-cam-facing').textContent = camLab.facing === 'user' ? 'Frontal' : 'Trasera';
      if (camLab.stream) { camLab.stop(); camLab.toggle(); }
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { if (state.running) perm.awake(true); renderFreshness(); autoUpdate(false); return; }
      if (!perm.asking) { micLab.stop(false); camLab.stop(); stage.close(); }
      if (state.running && !perm.asking) { triggerAbort(); toast('Prueba detenida al salir de la página: el resultado no sería fiable.'); }
    });
    let rt = 0;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resizeCanvases(); if (state.view === 'pieces') renderPieces(); if (state.view === 'compare') renderCompare(); }, 120); });
    // 4 Modos: Rápido · Medio · Completo · Estrés
    document.querySelectorAll('.mode-btn').forEach(b => {
      b.addEventListener('click', () => {
        if (state.running) return;
        state.mode = b.getAttribute('data-mode');
        renderModeButtons();
        setProg(0); setArc(0); renderScore(); renderBenchMatrix(state.lastRun ? state.lastRun.results : {}, null);
        state.wave = []; state.waveTemp = []; state.waveRefLine = null; drawWave();
        $('wave-label').textContent = 'Estabilidad'; $('wave-metric').textContent = '';
        $('hud-left').textContent = ''; $('hud-right').textContent = '';
        $('stress-chart-wrap').classList.add('hidden');
        const stress = state.mode === 'endless';
        setStage(true, 'sensors', stress ? 'Prueba de estrés' : '12 pruebas de hardware', stress ? 'Elige qué cargar y durante cuánto tiempo.' : 'Procesador, memoria, gráficos, IA, pantalla, red y sensores.');
      });
    });

    // Toggles independientes de Estrés (CPU / GPU / RAM / UFS)
    document.querySelectorAll('[data-stress-part]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.running) return;
        const k = btn.getAttribute('data-stress-part');
        const nextVal = !state.stressCfg.parts[k];
        const activeCount = ['cpu', 'gpu', 'ram', 'ufs'].filter(p => state.stressCfg.parts[p]).length;
        if (!nextVal && activeCount <= 1) {
          toast('Deja al menos un componente activo.');
          return;
        }
        state.stressCfg.parts[k] = nextVal;
        saveStore(KEYS.STRESS_CFG, state.stressCfg);
        renderModeButtons();
      });
    });

    // Presets de duración de Estrés (30s, 60s, 3m, ∞)
    document.querySelectorAll('.ssec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.running) return;
        const val = parseInt(btn.getAttribute('data-stress-sec'), 10);
        if (val === 0) {
          state.stressCfg.endless = true;
        } else {
          state.stressCfg.endless = false;
          state.stressCfg.seconds = val;
        }
        saveStore(KEYS.STRESS_CFG, state.stressCfg);
        renderModeButtons();
      });
    });

    // Input personalizado de segundos para Estrés (10s - 3600s)
    const secInp = document.getElementById('stress-sec-input');
    if (secInp) {
      secInp.addEventListener('focus', () => {
        if (state.stressCfg.endless) {
          secInp.value = String(state.stressCfg.seconds || 60);
          secInp.select();
        }
      });
      secInp.addEventListener('input', () => {
        const v = parseInt(secInp.value, 10);
        if (!Number.isNaN(v) && v >= 1) {
          state.stressCfg.endless = false;
          state.stressCfg.seconds = Math.min(3600, v);
          renderStressControls();
        }
      });
      secInp.addEventListener('change', () => {
        const raw = parseInt(secInp.value, 10);
        if (Number.isNaN(raw)) {
          state.stressCfg.endless = true;
        } else {
          state.stressCfg.endless = false;
          state.stressCfg.seconds = Math.max(10, Math.min(3600, raw));
        }
        saveStore(KEYS.STRESS_CFG, state.stressCfg);
        renderModeButtons();
      });
    }

    // Alternar en vivo entre Gráfico de Estrés y escena 3D WebGL
    document.getElementById('btn-stage-mode').addEventListener('click', () => {
      state.stressViewChart = !state.stressViewChart;
      updateStressStageView();
    });

    document.getElementById('btn-start').addEventListener('click', startRun);
    document.getElementById('btn-stop').addEventListener('click', triggerAbort);
  }

  /* ---------- Arranque ---------- */
  {
    const root = document.documentElement, saved = loadStore(KEYS.THEME, null);
    const host = () => root.getAttribute('data-theme');
    setTheme(saved === 'light' || saved === 'dark' ? saved : host() || 'dark', false);
    new MutationObserver(() => { if (!loadStore(KEYS.THEME, null) && host()) setTheme(host(), false); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    const last = loadStore('ob7_last', null);
    if (last && last.rev === REV && last.results && typeof last.results === 'object') state.lastRun = last;
    $('touch-cap').textContent = navigator.maxTouchPoints ? `Admite ${plural(navigator.maxTouchPoints, 'dedo')}` : 'Sin panel táctil';
    bindEvents();
    setView('bench');
    renderSwitches(); renderModeButtons(); renderAll();
    setStage(true, 'sensors', '¿Cómo de rápido es tu móvil?', 'Pulsa Empezar y lo sabrás en menos de un minuto.');
    if (measured()) { showDone('Última prueba'); }
    requestAnimationFrame(resizeCanvases);
    detectHardware().then(async () => { await perm.read(); await probeDisk(); if (!loadStore('ob8_perm', 0) && $('modal-backdrop').classList.contains('hidden')) openWelcome(); });
    setTimeout(() => autoUpdate(false), 1200);
    // Publicado en una web propia se puede instalar y abrir sin conexión; como archivo suelto no necesita nada de esto
    if (location.protocol === 'https:' && !env.kind && !(window.claude && window.claude.use)) {
      [['manifest', 'manifest.webmanifest'], ['apple-touch-icon', 'icons/icon-192.png']].forEach(([rel, href]) => { const l = document.createElement('link'); l.rel = rel; l.href = href; document.head.appendChild(l); });
      if (navigator.serviceWorker) navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }
})();
  
