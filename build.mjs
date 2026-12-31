// Une src/, data/ y fonts/ en un único index.html sin dependencias externas. Uso: npm install && npm run build
import { readFileSync as read, writeFileSync as write } from 'node:fs';
import postcss from 'postcss';
import tailwind from 'tailwindcss';

const text = p => read(new URL(p, import.meta.url), 'utf8');
const put = (s, mark, value) => {
  if (s.split(mark).length !== 2) throw new Error(`La marca ${mark} debe aparecer una vez`);
  return s.replace(mark, () => value);
};
const font = (name, file) => `@font-face{font-family:'${name}';font-style:normal;font-display:swap;font-weight:100 800;src:url(data:font/woff2;base64,${read(new URL(`fonts/${file}`, import.meta.url)).toString('base64')}) format('woff2')}`;

const app = put(text('src/app.js'), '/*MODEL*/', text('src/model.js').trimEnd().replace(/^(?=.)/gm, '  '));
new Function(app); // error de sintaxis = no se genera nada
const html = text('src/index.html');
const config = {
  darkMode: 'class',
  content: [{ raw: html, extension: 'html' }, { raw: app, extension: 'js' }],
  theme: { extend: {
    fontFamily: { sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'], mono: ['JetBrains Mono', 'ui-monospace', 'monospace'] },
    colors: { surface: { 950: '#09090b', 900: '#111114', 850: '#17171b', 800: '#1f1f24' } }
  } }
};
const { css } = await postcss([tailwind(config)]).process('@tailwind base;@tailwind components;@tailwind utilities;', { from: undefined });
const small = css.replace(/\/\*(?!!)[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};])\s*/g, '$1');
const seed = JSON.stringify(JSON.parse(text('data/catalog.json'))).replace(/</g, '\\u003c').replace(/\{"id"/g, '\n{"id"');

let out = put(html, '/*TW*/', font('Inter', 'inter-latin-wght-normal.woff2') + font('JetBrains Mono', 'jetbrains-mono-latin-wght-normal.woff2') + small);
out = put(out, '/*CSS*/', '\n' + text('src/styles.css'));
out = put(out, '/*SEED*/', seed);
out = put(out, '/*APP*/', app.trimEnd());
write(new URL('index.html', import.meta.url), out);
console.log(`index.html · ${Math.round(Buffer.byteLength(out) / 1024)} KB`);
