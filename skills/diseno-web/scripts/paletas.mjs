// Comprueba el contraste de plantillas/paletas.json, escribe la tabla de references/paletas.md y dibuja una lámina.
// Uso:
//   node <skill>/scripts/paletas.mjs                     comprueba y sale con 1 si alguna no llega
//   node <skill>/scripts/paletas.mjs --tabla             además reescribe la tabla en references/paletas.md
//   node <skill>/scripts/paletas.mjs --lamina salida.png [grupo]   dibuja la lámina (necesita Chrome)
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const datos = JSON.parse(readFileSync(join(raiz, 'plantillas/paletas.json'), 'utf8'));
const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const razon = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const fallos = [];
for (const g of datos.grupos) for (const p of g.paletas) {
  const [fondo, panel, texto, apoyo, acento, sobre] = p.c;
  p.r = { texto: razon(texto, fondo), textoPanel: razon(texto, panel), apoyo: razon(apoyo, fondo), apoyoPanel: razon(apoyo, panel), acento: razon(acento, fondo), sobre: razon(sobre, acento) };
  for (const [k, min] of [['texto', 7], ['textoPanel', 7], ['apoyo', 4.5], ['apoyoPanel', 4.5], ['acento', 4.5], ['sobre', 4.5]]) if (p.r[k] < min) fallos.push(`${p.nombre}: ${k} ${p.r[k].toFixed(2)} (pide ${min})`);
}
const todas = datos.grupos.flatMap((g) => g.paletas);
for (const f of fallos) console.log(`FALLA ${f}`);
console.log(`${todas.length} paletas, ${fallos.length} fallos`);

if (process.argv.includes('--tabla')) {
  const ruta = join(raiz, 'references/paletas.md');
  const f1 = (n) => n.toFixed(1).replace('.', ',');
  const tabla = datos.grupos.map((g) => `### ${g.titulo}: ${g.transmite.toLowerCase()}\n${g.para}.\n\n| Nombre | En palabras | Fondo · panel | Texto · apoyo | Acento · texto encima | Contraste: texto · apoyo · acento · botón |\n|---|---|---|---|---|---|\n${g.paletas.map((p) => `| **${p.nombre}** | ${p.palabras} | \`${p.c[0]}\` \`${p.c[1]}\` | \`${p.c[2]}\` \`${p.c[3]}\` | \`${p.c[4]}\` \`${p.c[5]}\` | ${f1(p.r.texto)} · ${f1(p.r.apoyo)} · ${f1(p.r.acento)} · ${f1(p.r.sobre)} |`).join('\n')}`).join('\n\n');
  const t = readFileSync(ruta, 'utf8');
  writeFileSync(ruta, t.replace(/<!-- tabla -->[\s\S]*<!-- \/tabla -->/, `<!-- tabla -->\n${tabla}\n<!-- /tabla -->`));
  console.log('tabla escrita');
}

const i = process.argv.indexOf('--lamina');
if (i > 0) {
  const salida = process.argv[i + 1], solo = process.argv[i + 2];
  const { abrirChrome } = await import('./cdp.mjs');
  const tarjeta = (p) => `<article style="background:${p.c[0]};color:${p.c[2]}"><h3>${p.nombre}</h3><p style="color:${p.c[3]}">${p.palabras}</p><div class="panel" style="background:${p.c[1]}"><span>Así se lee un texto normal</span><b style="background:${p.c[4]};color:${p.c[5]}">Reservar</b></div><div class="tiras">${p.c.slice(0, 5).map((c) => `<i style="background:${c}"></i>`).join('')}</div></article>`;
  const html = `<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{width:1720px;padding:36px;background:#fff;color:#1c1c1c;font:16px/1.4 "Noto Sans","Open Sans",sans-serif}
  section{margin-bottom:30px}h2{font-size:24px;margin-bottom:12px}h2 small{font-weight:400;font-size:16px;color:#555;margin-left:10px}.f{display:grid;grid-template-columns:repeat(5,1fr);gap:16px}
  article{padding:20px;border-radius:12px;border:1px solid #d9d9d6;display:flex;flex-direction:column;gap:8px}h3{font-size:21px}article p{font-size:15px;min-height:42px}.panel{border-radius:8px;padding:14px;display:flex;justify-content:space-between;align-items:center;font-size:14px;gap:8px}
  .panel b{padding:9px 14px;border-radius:6px;font-size:14px}.tiras{display:flex;height:26px;border-radius:6px;overflow:hidden;border:1px solid #8883}.tiras i{flex:1}</style>
  ${datos.grupos.filter((g) => !solo || g.id === solo).map((g) => `<section><h2>${g.titulo}<small>${g.transmite}. ${g.para}.</small></h2><div class="f">${g.paletas.map(tarjeta).join('')}</div></section>`).join('')}`;
  const ch = await abrirChrome(); // antes de crear la carpeta temporal: sin navegador, termina aquí y no deja nada
  const dir = mkdtempSync(join(tmpdir(), 'paletas-')); writeFileSync(join(dir, 'p.html'), html);
  try {
    await ch.cmd('Emulation.setDeviceMetricsOverride', { width: 1720, height: 900, deviceScaleFactor: 1.3, mobile: false });
    await ch.cmd('Page.navigate', { url: pathToFileURL(join(dir, 'p.html')).href });
    await new Promise((r) => setTimeout(r, 900));
    const height = await ch.evalJs('Math.ceil(document.body.getBoundingClientRect().height)');
    const { data } = await ch.cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1720, height, scale: 1 } });
    writeFileSync(salida, Buffer.from(data, 'base64')); console.log(salida);
  } finally { await ch.cerrar(); rmSync(dir, { recursive: true, force: true }); }
}
process.exitCode = fallos.length ? 1 : 0;
